'use client';

import { useState } from 'react';
import {
  MATRIX_COLUMNS_BY_TAB,
  MATRIX_ROW_KEYS,
  MATRIX_TABS,
} from '@/data/portfolio';

/**
 * Multi-column comparison matrix with segmented tier tabs, vertical emerald
 * column hover spotlight, and expandable "See more details" drawer (video 00:30-00:35).
 */
export default function ComparisonMatrix() {
  const [activeTab, setActiveTab] = useState<(typeof MATRIX_TABS)[number]>('Web & UI');
  const [hoveredCol, setHoveredCol] = useState<number>(3);
  const [expanded, setExpanded] = useState(false);

  const cols = MATRIX_COLUMNS_BY_TAB[activeTab];
  const visibleRows = expanded ? MATRIX_ROW_KEYS : MATRIX_ROW_KEYS.slice(0, 3);

  return (
    <section className="section comp-section" data-prog>
      <div className="shell">
        <div className="section-head-center stagger">
          <p className="eyebrow">Engineering Matrix</p>
          <h2 className="h2">
            Built for every <em>product scope</em>
          </h2>
          <p className="lead">
            Compare architecture, delivery scope, and production tooling across domains.
          </p>

          <div className="comp-tabs" role="tablist" aria-label="Engineering domains">
            {MATRIX_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`comp-tab${activeTab === tab ? ' active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className={`comp-table-wrap reveal${expanded ? ' expanded' : ''}`}>
          <div className="comp-table" role="table" aria-label={`${activeTab} capabilities comparison`}>
            {/* Header row */}
            <div className="comp-row comp-head" role="row">
              <div className="comp-label-cell" role="columnheader">
                Capability
              </div>
              {cols.map((col, idx) => (
                <div
                  key={col.title}
                  className={`comp-col-cell${hoveredCol === idx ? ' is-active' : ''}`}
                  role="columnheader"
                  onMouseEnter={() => setHoveredCol(idx)}
                >
                  <small>{col.tier}</small>
                  <strong>{col.title}</strong>
                  <a className="comp-col-btn" href="#contact">
                    {col.cta}
                  </a>
                </div>
              ))}
            </div>

            {/* Spec rows */}
            {visibleRows.map((r) => (
              <div className="comp-row" role="row" key={r.key}>
                <div className="comp-label-cell" role="rowheader">
                  {r.label}
                </div>
                {cols.map((col, idx) => (
                  <div
                    key={`${col.title}-${r.key}`}
                    className={`comp-val-cell${hoveredCol === idx ? ' is-active' : ''}`}
                    role="cell"
                    onMouseEnter={() => setHoveredCol(idx)}
                  >
                    {col.rows[r.key]}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="comp-more-wrap">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? 'Hide details ↑' : 'See more details ↓'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
