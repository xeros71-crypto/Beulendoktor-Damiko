import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import styles from './Gallery.module.css';

const Lightbox = ({ image, onClose }) => {
    const closeRef = useRef(null);

    useEffect(() => {
        const opener = document.activeElement;
        closeRef.current?.focus();
        return () => opener?.focus?.();
    }, []);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
            // Der Schließen-Knopf ist das einzige bedienbare Element im Dialog
            if (e.key === 'Tab') {
                e.preventDefault();
                closeRef.current?.focus();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose]);

    return (
        <div
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={image.title}
            onClick={onClose}
        >
            <button
                ref={closeRef}
                type="button"
                className={styles.closeButton}
                onClick={onClose}
                aria-label="Ansicht schließen"
            >
                &times;
            </button>
            <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
                <img src={image.src} alt={image.alt} decoding="async" />
                <p className={styles.lightboxCaption}>{image.title}</p>
            </div>
        </div>
    );
};

Lightbox.propTypes = {
    image: PropTypes.shape({
        src: PropTypes.string.isRequired,
        alt: PropTypes.string,
        title: PropTypes.string.isRequired,
    }).isRequired,
    onClose: PropTypes.func.isRequired,
};

export default Lightbox;
