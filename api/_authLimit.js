import crypto from 'node:crypto';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';

// Anmelde-Sperre: höchstens 10 Fehlversuche je IP in 15 Minuten.
// Gespeichert in Firestore, damit sie über alle Serverless-Instanzen und Neustarts gilt.
// Ohne Firestore (lokal oder bei Störungen) greift ein Zähler im Arbeitsspeicher.
export const AUTH_WINDOW_MS = 15 * 60 * 1000;
export const AUTH_MAX_ATTEMPTS = 10;
const MAX_MEMORY_ENTRIES = 2000;
const COLLECTION_NAME = '_rate_limits';
const memory = new Map();

function getDb() {
    if (!process.env.FIREBASE_SERVICE_ACCOUNT) return null;
    if (!getApps().length) {
        initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
    }
    return getFirestore();
}

function docId(ip) {
    // Die IP-Adresse wird nie im Klartext gespeichert
    const hash = crypto
        .createHmac('sha256', `damiko:auth-limit:v1:${process.env.ADMIN_PASSWORD || ''}`)
        .update(ip)
        .digest('hex');
    return `auth_${hash}`;
}

// Liefert den neuen Zählerstand oder null, wenn die Grenze bereits erreicht ist
function nextState(entry, now) {
    if (!entry || now - entry.start > AUTH_WINDOW_MS) return { count: 1, start: now };
    if (entry.count >= AUTH_MAX_ATTEMPTS) return null;
    return { count: entry.count + 1, start: entry.start };
}

function consumeFromMemory(ip, now) {
    const state = nextState(memory.get(ip), now);
    if (!state) return false;
    if (memory.size >= MAX_MEMORY_ENTRIES && !memory.has(ip)) {
        memory.delete(memory.keys().next().value);
    }
    memory.set(ip, state);
    return true;
}

/**
 * Zählt einen Anmeldeversuch, bevor das Passwort geprüft wird. So können auch
 * parallele Anfragen die Grenze nicht umgehen. Rückgabe false = gesperrt.
 */
export async function consumeAuthAttempt(ip, db) {
    const now = Date.now();
    try {
        const store = db === undefined ? getDb() : db;
        if (store) {
            const ref = store.collection(COLLECTION_NAME).doc(docId(ip));
            return await store.runTransaction(async (tx) => {
                const snap = await tx.get(ref);
                const state = nextState(snap.exists ? snap.data() : null, now);
                if (!state) return false;
                tx.set(ref, { ...state, expiresAt: Timestamp.fromMillis(state.start + AUTH_WINDOW_MS) });
                return true;
            });
        }
    } catch (error) {
        console.error('Auth Limit Error:', { name: error?.name, code: error?.code });
    }
    return consumeFromMemory(ip, now);
}

/** Setzt den Zähler nach erfolgreicher Anmeldung zurück. */
export async function clearAuthAttempts(ip, db) {
    memory.delete(ip);
    try {
        const store = db === undefined ? getDb() : db;
        if (store) await store.collection(COLLECTION_NAME).doc(docId(ip)).delete();
    } catch (error) {
        console.error('Auth Limit Error:', { name: error?.name, code: error?.code });
    }
}
