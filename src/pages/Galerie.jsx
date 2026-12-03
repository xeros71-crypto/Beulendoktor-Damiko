import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import BackButton from '../components/BackButton';
import useGalleryItems from '../hooks/useGalleryItems';
import { GALERIE_SEO, buildGallerySchema } from '../data/businessSchema';
import { getResponsiveWebpSrcSet } from '../utils/responsiveImage';
import pageStyles from '../styles/PageLayout.module.css';
import galleryStyles from '../components/Gallery.module.css';
import Lightbox from '../components/Lightbox';

const gallerySchema = buildGallerySchema();

const Galerie = () => {
    const allImages = useGalleryItems();
    const [selectedImage, setSelectedImage] = useState(null);
    const closeLightbox = useCallback(() => setSelectedImage(null), []);

    return (
        <>
            <SEO
                title={GALERIE_SEO.title}
                description={GALERIE_SEO.description}
                canonicalPath="/galerie"
                image={GALERIE_SEO.image}
                imageAlt={GALERIE_SEO.imageAlt}
                schema={gallerySchema}
            />

            <div className={pageStyles.pageContent}>
                <nav className={pageStyles.breadcrumb} aria-label="Breadcrumb">
                    <Link to="/">Startseite</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Galerie</span>
                </nav>

                <span className={pageStyles.kicker}>Referenzen &amp; Einblicke</span>
                <h1 className={pageStyles.mainTitle}>Galerie – Einige unserer Arbeiten</h1>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '720px', marginBottom: '3rem', fontSize: '1.08rem', lineHeight: 1.7 }}>
                    Überzeugen Sie sich selbst von der Qualität unserer Arbeit – von der lackschadenfreien
                    Dellenentfernung bis zur präzisen Teillackierung und Lackpolitur. Zum Vergrößern einfach anklicken.
                </p>

                <div className={galleryStyles.grid}>
                    {allImages.map((item, index) => (
                        <button
                            key={item.id}
                            type="button"
                            className={galleryStyles.item}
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
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    width={640}
                                    height={640}
                                    loading={index < 3 ? 'eager' : 'lazy'}
                                    fetchPriority={index < 3 ? 'high' : 'auto'}
                                    decoding="async"
                                />
                            </picture>
                            <div className={galleryStyles.captionBar}>
                                <span className={galleryStyles.category}>{item.category}</span>
                                <span className={galleryStyles.itemTitle}>{item.title}</span>
                            </div>
                        </button>
                    ))}
                </div>

                {selectedImage && <Lightbox image={selectedImage} onClose={closeLightbox} />}

                <BackButton to="/" label="Zurück zur Startseite" />
            </div>
        </>
    );
};

export default Galerie;
