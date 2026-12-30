import { ArrowRight } from './Icons';
import { ENGINEERING_NOTES, REVIEW_HIGHLIGHTS } from '@/data/portfolio';

/**
 * Dual-row scrolling collaboration highlights (video 01:25-01:27)
 * + 4-card Engineering Notes section (video 01:31-01:32).
 */
export default function HighlightsAndNotes() {
  const row1 = [...REVIEW_HIGHLIGHTS, ...REVIEW_HIGHLIGHTS];
  const row2 = [...REVIEW_HIGHLIGHTS.slice().reverse(), ...REVIEW_HIGHLIGHTS.slice().reverse()];

  return (
    <>
      <section className="section reviews-section" data-prog>
        <div className="shell reviews-head stagger">
          <div>
            <p className="eyebrow">Track Record</p>
            <h2 className="h2">
              Project delivery <em>highlights</em>
            </h2>
          </div>
          <div className="reviews-badge">
            <span className="reviews-stars" aria-label="5 out of 5">★★★★★</span>
            <span>4+ years across 10+ shipped products</span>
          </div>
        </div>

        <div className="reviews-marquee">
          <div className="reviews-track">
            {row1.map((r, i) => (
              <article className="review-card" key={`${r.date}-1-${i}`}>
                <div className="review-top">
                  <div>
                    <strong>{r.author}</strong>
                    <small>{r.role} · {r.date}</small>
                  </div>
                  <span className="review-stars" aria-hidden="true">★★★★★</span>
                </div>
                <h4>{r.title}</h4>
                <p>{r.body}</p>
              </article>
            ))}
          </div>

          <div className="reviews-track reverse">
            {row2.map((r, i) => (
              <article className="review-card" key={`${r.date}-2-${i}`}>
                <div className="review-top">
                  <div>
                    <strong>{r.author}</strong>
                    <small>{r.role} · {r.date}</small>
                  </div>
                  <span className="review-stars" aria-hidden="true">★★★★★</span>
                </div>
                <h4>{r.title}</h4>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section notes-section" data-prog>
        <div className="shell">
          <div className="proj-head stagger">
            <div>
              <p className="eyebrow">Engineering Notes</p>
              <h2 className="h2">
                Architecture &amp; <em>insights</em>
              </h2>
            </div>
            <a
              className="btn btn-ghost btn-sm"
              href="https://github.com/shanPathiraja"
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <ArrowRight />
            </a>
          </div>

          <div className="notes-grid stagger">
            {ENGINEERING_NOTES.map((n) => (
              <a
                className={`note-card accent-${n.accent}`}
                key={n.title}
                href={n.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="note-thumb" aria-hidden="true">
                  <span className="note-tag">{n.tag}</span>
                  <span className="note-time">{n.readTime}</span>
                </div>
                <div className="note-body">
                  <h3>{n.title}</h3>
                  <p>{n.excerpt}</p>
                  <span className="note-read">
                    Read more <ArrowRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
