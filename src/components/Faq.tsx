'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/portfolio';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="section faq-section" id="faq" data-prog>
      <div className="shell faq-shell">
        <div className="section-head-center stagger">
          <p className="eyebrow">FAQ</p>
          <h2 className="h2">
            Answers to common <em>questions</em>
          </h2>
        </div>

        <div className="faq-list stagger">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.question}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span className="faq-plus" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <div className="faq-panel">
                  <div className="faq-panel-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
