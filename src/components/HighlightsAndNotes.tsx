import { ArrowRight } from './Icons';
import { ENGINEERING_NOTES } from '@/data/portfolio';

/**
 * 4-card Engineering Notes section (video 01:31-01:32).
 */
export default function HighlightsAndNotes() {
  return (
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
  );
}
