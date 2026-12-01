import { story } from "../data/content";
import Photo from "./Photo";

/**
 * Our Story: centred heading and sub-heading, then the chapters as
 * alternating rows (photo | text, then text | photo), then the quote.
 */
export default function StorySection() {
  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <div className="story-label" aria-hidden="true">
        {story.label}
      </div>

      <div className="container-x">
        <header className="story-head" data-reveal>
          <h2 id="story-title" className="display-heading story-head__title">
            {story.title.join(" ")}
          </h2>
          <p className="story-lead">{story.lead}</p>
        </header>

        <div className="story-rows">
          {story.chapters.map((chapter) => (
            <article key={chapter.numeral} className="story-row" data-reveal>
              <figure className="story-row__figure">
                {chapter.imageCaption && <figcaption className="story-row__caption">{chapter.imageCaption}</figcaption>}
                <div className="story-row__media">
                  <Photo image={chapter.image} className="story-row__photo" sizes="(min-width: 900px) 40vw, 92vw" />
                </div>
              </figure>
              <div className="story-row__body">
                <span className="story-row__marker" aria-hidden="true">
                  {chapter.numeral}
                </span>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Oversized quotation and signature */}
        <figure className="story-quote" data-reveal>
          <span className="story-quote__mark" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote>
            <p>{story.quote}</p>
          </blockquote>
          <figcaption>
            <span className="signature">{story.signature}</span>
            <span className="signature-role">{story.signatureRole}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
