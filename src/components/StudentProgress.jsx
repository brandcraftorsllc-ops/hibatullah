import { useCallback, useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import Modal from './Modal.jsx';
import { SectionHead } from './ContentSections.jsx';
import { fetchReports, periodLabel } from '../utils/reports.js';
import '../styles/student-progress.css';

const GROUPS = [
  { type: 'monthly', title: 'Monthly results', placeholders: ['January', 'February', 'March'] },
  { type: 'quarterly', title: 'Quarterly results', placeholders: ['January – March', 'April – June', 'July – September'] },
];
const INITIAL_COUNT = 6;

function ReportGroup({ group, reports, onOpen }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? reports : reports.slice(0, INITIAL_COUNT);
  return (
    <div className="reports">
      <h3 className="reports__title">{group.title}</h3>
      <ul className="reports__grid">
        {visible.map((report) => (
          <li key={report.id}>
            <button type="button" className="report" onClick={() => onOpen(report)}>
              <img src={report.url} alt="" loading="lazy" className="report__thumb" />
              <span className="report__label">{periodLabel(report.period)}</span>
            </button>
          </li>
        ))}
        {!reports.length &&
          group.placeholders.map((label) => (
            <li key={label} className="report">
              <span className="report__thumb report__thumb--empty">
                <Icon name="fileText" strokeWidth={1.4} />
                Report coming soon
              </span>
              <span className="report__label">{label}</span>
            </li>
          ))}
      </ul>
      {reports.length > INITIAL_COUNT && (
        <button type="button" className="text-link reports__more" onClick={() => setShowAll((open) => !open)}>
          {showAll ? 'Show fewer' : `Show all ${reports.length}`}
        </button>
      )}
    </div>
  );
}

/** Monthly and quarterly report images. Reports are added at /admin/reports. */
export default function StudentProgress({ className = 'sec--white' }) {
  const [reports, setReports] = useState([]);
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    let live = true;
    // If the list cannot load, the "coming soon" cards stay in place.
    fetchReports().then((list) => live && setReports(list), () => {});
    return () => {
      live = false;
    };
  }, []);

  const label = active ? periodLabel(active.period) : '';
  return (
    <>
      <section id="student-progress" className={`sec sec--compact section--anchor ${className}`}>
        <div className="wrap">
          <SectionHead
            eyebrow="Learning and growth"
            title={
              <>
                Student <em>progress</em>
              </>
            }
            intro="Monthly and quarterly exam results. Choose a report to see it larger."
          />
          <div className="reports-row">
            {GROUPS.map((group) => (
              <ReportGroup
                key={group.type}
                group={group}
                reports={reports.filter((report) => report.type === group.type)}
                onOpen={(report) => {
                  setActive(report);
                  setOpen(true);
                }}
              />
            ))}
          </div>
        </div>
      </section>
      {/* Outside the section, whose own stacking context would put it under the sticky nav. */}
      <Modal open={open} onClose={close} label={`Student progress report, ${label}`} className="report-view" backdropClass="modal__backdrop--lightbox">
        {active && (
          <>
            <p className="report-view__title">{label}</p>
            <div className="report-view__scroll">
              <img src={active.url} alt={`Student progress report for ${label}`} />
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
