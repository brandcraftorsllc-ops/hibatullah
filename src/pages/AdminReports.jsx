import { useCallback, useEffect, useState } from 'react';
import Seo from '../components/Seo.jsx';
import { MONTHS, QUARTERS, fetchReports, periodLabel, prepareImage, removeReport, uploadReport } from '../utils/reports.js';
import '../styles/student-progress.css';

const now = new Date();
const YEARS = [now.getFullYear() + 1, now.getFullYear(), now.getFullYear() - 1, now.getFullYear() - 2];

/** Password-protected page where the client adds and removes report images. */
export default function AdminReports() {
  const [password, setPassword] = useState('');
  const [type, setType] = useState('monthly');
  const [month, setMonth] = useState(now.getMonth());
  const [quarter, setQuarter] = useState(Math.floor(now.getMonth() / 3));
  const [year, setYear] = useState(now.getFullYear());
  const [image, setImage] = useState('');
  const [fileKey, setFileKey] = useState(0);
  const [reports, setReports] = useState([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);

  const refresh = useCallback(() => fetchReports(true).then(setReports), []);
  useEffect(() => {
    refresh().catch(() => setStatus({ error: true, text: 'The list of reports could not be loaded.' }));
  }, [refresh]);

  const period = type === 'monthly' ? `${year}-${String(month + 1).padStart(2, '0')}` : `${year}-Q${quarter + 1}`;

  async function run(action, doneText) {
    setBusy(true);
    setStatus(null);
    try {
      await action();
      setStatus({ text: doneText });
      await refresh();
    } catch (err) {
      setStatus({ error: true, text: err.message });
    } finally {
      setBusy(false);
    }
  }

  async function chooseFile(event) {
    const file = event.target.files[0];
    setImage('');
    setStatus(null);
    if (!file) return;
    try {
      setImage(await prepareImage(file));
    } catch (err) {
      setStatus({ error: true, text: err.message });
    }
  }

  function submit(event) {
    event.preventDefault();
    run(async () => {
      await uploadReport(password, { type, period, image });
      setImage('');
      setFileKey((key) => key + 1);
    }, `${periodLabel(period)} report added to the website.`);
  }

  function remove(report) {
    if (!password) {
      setStatus({ error: true, text: 'Enter the password first.' });
      return;
    }
    if (!window.confirm(`Remove the ${periodLabel(report.period)} report from the website?`)) return;
    run(() => removeReport(password, report.id), 'Report removed.');
  }

  return (
    <section className="sec sec--white">
      <Seo path="/admin/reports" />
      <div className="wrap wrap--4xl">
        <h1 className="report-admin__title">Student progress reports</h1>
        <p>Add a photo or screenshot of a report, choose its month, and it appears on the website.</p>
        <p className="report-admin__note">
          Reports are public. Please cover children’s full names and other private details before uploading.
        </p>

        <form className="report-admin" onSubmit={submit}>
          <label>
            Password
            <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <label>
            Report type
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
            </select>
          </label>
          {type === 'monthly' ? (
            <label>
              Month
              <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                {MONTHS.map((name, index) => <option key={name} value={index}>{name}</option>)}
              </select>
            </label>
          ) : (
            <label>
              Quarter
              <select value={quarter} onChange={(e) => setQuarter(Number(e.target.value))}>
                {QUARTERS.map((name, index) => <option key={name} value={index}>{name}</option>)}
              </select>
            </label>
          )}
          <label>
            Year
            <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
              {YEARS.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label className="report-admin__wide">
            Report image
            <input key={fileKey} type="file" accept="image/*" required onChange={chooseFile} />
          </label>
          {image && <img src={image} alt="Preview of the chosen report" className="report-admin__preview" />}
          <button type="submit" className="btn btn--primary report-admin__wide" disabled={busy || !image}>
            {busy ? 'Please wait…' : 'Add report'}
          </button>
        </form>
        <p role="status" className={`report-admin__status${status?.error ? ' is-error' : ''}`}>{status?.text}</p>

        <h2 className="reports__title">Reports on the website</h2>
        {!reports.length && <p>No reports yet.</p>}
        <ul className="report-admin__list">
          {reports.map((report) => (
            <li key={report.id}>
              <img src={report.url} alt="" loading="lazy" />
              <span>
                <strong>{periodLabel(report.period)}</strong>
                {report.type === 'monthly' ? 'Monthly' : 'Quarterly'}
              </span>
              <button type="button" className="text-link" disabled={busy} onClick={() => remove(report)} aria-label={`Remove ${periodLabel(report.period)} report`}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
