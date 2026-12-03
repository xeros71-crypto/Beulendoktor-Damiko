import crypto from 'node:crypto';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';

// Täglicher Cronjob (siehe vercel.json): löscht alle Dokumente, deren expiresAt abgelaufen ist.
// Dokumente ohne das Feld expiresAt bleiben unberührt.
export const COLLECTIONS = ['inquiries', '_rate_limits', '_contact_nonces'];
const BATCH_SIZE = 400;
const MAX_BATCHES = 10; // Rest folgt beim nächsten Lauf

function getDb() {
    if (!process.env.FIREBASE_SERVICE_ACCOUNT) return null;
    if (!getApps().length) {
        initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
    }
    return getFirestore();
}

// Vercel sendet bei Cronjobs "Authorization: Bearer <CRON_SECRET>"
function isAuthorized(req) {
    const secret = process.env.CRON_SECRET;
    if (!secret || secret.length < 16) return false;
    const actual = Buffer.from(String(req.headers.authorization || ''));
    const expected = Buffer.from(`Bearer ${secret}`);
    return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

export async function deleteExpired(db, nowMs = Date.now()) {
    const now = Timestamp.fromMillis(nowMs);
    const deleted = {};
    for (const name of COLLECTIONS) {
        deleted[name] = 0;
        for (let i = 0; i < MAX_BATCHES; i += 1) {
            const snap = await db.collection(name).where('expiresAt', '<=', now).limit(BATCH_SIZE).get();
            if (snap.empty) break;
            const batch = db.batch();
            snap.docs.forEach((doc) => batch.delete(doc.ref));
            await batch.commit();
            deleted[name] += snap.docs.length;
            if (snap.docs.length < BATCH_SIZE) break;
        }
    }
    return deleted;
}

export default async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');

    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return res.status(405).json({ error: 'Method not allowed' });
    }
    if (!process.env.CRON_SECRET) {
        console.error('Cleanup: CRON_SECRET missing, nothing deleted');
    }
    if (!isAuthorized(req)) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        const db = getDb();
        if (!db) {
            console.error('Cleanup: FIREBASE_SERVICE_ACCOUNT missing');
            return res.status(503).json({ error: 'Database not configured' });
        }
        const deleted = await deleteExpired(db);
        console.log('Cleanup deleted:', deleted);
        return res.status(200).json({ success: true, deleted });
    } catch (error) {
        console.error('Cleanup Error:', { name: error?.name, code: error?.code });
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}
