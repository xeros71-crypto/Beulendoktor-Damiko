import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import useGalleryItems from '../hooks/useGalleryItems';
import { getResponsiveWebpSrcSet } from '../utils/responsiveImage';
import styles from './Gallery.module.css';
import Lightbox from './Lightbox';

const GalleryPreview = () => {
    const galleryItems = useGalleryItems('referenzen');
    const [selectedImage, setSelectedImage] = useState(null);
    const closeLightbox = useCallback(() => setSelectedImage(null), []);

    return (
        <section id="arbeiten" className={styles.gallery}>
            <div className={styles.inner}>
                <div className="reveal">
                    <span className={styles.kicker}>Referenzen · Vorher &amp; Nachher</span>
                    <h2 className={styles.heading}>Einige unserer Arbeiten</h2>
                    <p className={styles.subtitle}>
                        Echte Ergebnisse aus unserer täglichen Praxis – von der lackschadenfreien Dellenentfernung
                        über Smart Repair bis zur präzisen Lackinstandsetzung. Zum Vergrößern einfach anklicken.
                    </p>
                </div>

                <div className={`${styles.grid} reveal-stagger`}>
                    {galleryItems.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            className={styles.item}
                            onClick={() => setSelectedImage(item)}
                            aria-label={`${item.title} vergrößert ansehen`}
                        >
                            <picture>
                                {getResponsiveWebpSrcSet(item.src) && (
                                    <source
                                        type="image/webp"
                                        srcSet={getResponsiveWebpSrcSet(item.src)}
                                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                                    />
                                )}
                                <img src={item.src} alt={item.alt} width={640} height={640} loading="lazy" decoding="async" />
                            </picture>
                            <div className={styles.captionBar}>
                                <span className={styles.category}>{item.category}</span>
                                <span className={styles.itemTitle}>{item.title}</span>
                            </div>
                        </button>
                    ))}
                </div>

                <div className={styles.moreWrap}>
                    <Link to="/galerie" className={styles.moreButton}>
                        Alle Referenzen &amp; Einblicke ansehen &rarr;
                    </Link>
                </div>
            </div>

            {selectedImage && <Lightbox image={selectedImage} onClose={closeLightbox} />}
        </section>
    );
};

export default GalleryPreview;
