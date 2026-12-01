import { useState } from "react";
import { craftsmanship, processSteps } from "../data/content";
import Photo from "./Photo";
import CoCreationSection from "./CoCreationSection";
import GalleryLightbox from "./GalleryLightbox";
import { FabricLabel } from "./decor/Textiles";

/**
 * "A timeless personal style": alternating rows of text and photo.
 * A row with a `gallery` opens its photos in a slider when the photo is clicked.
 */
export default function ProcessSection() {
  const [openGallery, setOpenGallery] = useState(null);

  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="journey">
        <div className="container-x">
          <header className="section-intro" data-reveal>
            <FabricLabel>{craftsmanship.label}</FabricLabel>
            <h2 id="process-title" className="display-heading">
              {craftsmanship.title.join(" ")}
            </h2>
          </header>

          <ul className="journey-list">
            {processSteps.map((step) => {
              const style = step.ratio ? { "--ratio": step.ratio } : undefined;
              const photo = (
                <Photo image={step.image} className="journey-card__photo" compact sizes="(min-width: 900px) 40vw, 92vw" />
              );
              return (
                <li key={step.number} className="journey-card" data-reveal>
                  <div className="journey-card__body">
                    <p className="journey-card__label">{step.caption}</p>
                    <h3>{step.title}</h3>
                    {step.paragraphs.map((p) => (
                      <p key={p} className="journey-card__text">
                        {p}
                      </p>
                    ))}
                  </div>
                  {step.gallery ? (
                    <button
                      type="button"
                      className="journey-card__media journey-card__media--gallery"
                      style={style}
                      onClick={() => setOpenGallery(step.gallery)}
                      aria-haspopup="dialog"
                      aria-label={`Open gallery, ${step.gallery.length} photos: ${step.image.alt}`}
                    >
                      {photo}
                      {step.image.note && <span className="journey-card__note">{step.image.note}</span>}
                      <span className="cocreation-photo__hint" aria-hidden="true">
                        View gallery <span>{step.gallery.length}</span>
                      </span>
                    </button>
                  ) : (
                    <div className="journey-card__media" style={style}>
                      {photo}
                      {step.image.note && <span className="journey-card__note">{step.image.note}</span>}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <GalleryLightbox images={openGallery || []} open={openGallery !== null} onClose={() => setOpenGallery(null)} />

      <CoCreationSection />
    </section>
  );
}
