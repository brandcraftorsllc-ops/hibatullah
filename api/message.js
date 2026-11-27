// POST /api/message — Volunteer / Contact form on the home page.
import { createFormHandler } from './_lib/handler.js';
import { createValidator } from './_lib/validate.js';
import { volunteerOptions } from '../src/data/site.js';

export default createFormHandler('message', (body) => {
  const d = createValidator(body)
    .oneOf('type', ['volunteer', 'contact'])
    .name()
    .email()
    .phone()
    .oneOf('helpType', volunteerOptions, { required: false })
    .text('message', { min: 2, max: 5000 })
    .result();

  const kind = d.type === 'volunteer' ? 'Volunteer enquiry' : 'Contact message';
  const rows = [
    ['Type', kind],
    ['Name', d.name],
    ['Email', d.email],
    ['Phone', d.phone || '(not given)'],
  ];
  if (d.type === 'volunteer') rows.push(['How they would like to help', d.helpType || '(not given)']);
  rows.push(['Message', d.message]);

  return {
    subject: `${kind} from ${d.name}`,
    title: `New ${kind.toLowerCase()}`,
    replyTo: d.email,
    rows,
  };
});
