// POST /api/donation — donation pledge from the checkout dialog.
// Card details are deliberately never sent to or accepted by the server.
import { createFormHandler } from './_lib/handler.js';
import { createValidator } from './_lib/validate.js';
import { funds } from '../src/data/site.js';

export default createFormHandler('donation', (body) => {
  const d = createValidator(body)
    .name()
    .email()
    .integer('amount', { min: 1, max: 1_000_000 })
    .oneOf('fund', funds)
    .oneOf('frequency', ['one-time', 'monthly'])
    .bool('anonymous')
    .result();

  const amount = `$${d.amount.toLocaleString('en-US')}${d.frequency === 'monthly' ? ' / month' : ''}`;
  return {
    subject: `New donation pledge: ${amount} to ${d.fund}`,
    title: 'New donation pledge (demo checkout, no payment taken)',
    replyTo: d.email,
    rows: [
      ['Name', d.anonymous ? 'Anonymous' : d.name],
      ['Email', d.email],
      ['Amount', amount],
      ['Fund', d.fund],
      ['Frequency', d.frequency],
      ['Give anonymously', d.anonymous ? 'Yes' : 'No'],
    ],
  };
});
