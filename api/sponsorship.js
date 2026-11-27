// POST /api/sponsorship — sponsorship requests (home page band + Sponsor page form).
import { createFormHandler } from './_lib/handler.js';
import { createValidator } from './_lib/validate.js';

const TIERS = ['One child', 'Two children', 'Custom'];

export default createFormHandler('sponsorship', (body) => {
  const d = createValidator(body)
    .name()
    .email()
    .phone()
    .oneOf('tier', TIERS)
    .integer('childrenCount', { min: 1, max: 5, required: false })
    .oneOf('frequency', ['monthly', 'yearly'], { required: false, fallback: 'monthly' })
    .integer('monthlyAmount', { min: 1, max: 1_000_000, required: false })
    .line('source', 60)
    .check(
      (o) => !(o.tier === 'Custom' && o.source === 'Home page' && !o.monthlyAmount),
      'monthlyAmount',
      'Enter a monthly amount.',
    )
    .result();

  return {
    subject: `New sponsorship request: ${d.tier} (${d.name})`,
    title: 'New sponsorship request',
    replyTo: d.email,
    rows: [
      ['Name', d.name],
      ['Email', d.email],
      ['Phone', d.phone || '(not given)'],
      ['Sponsorship', d.tier],
      ['Number of children', d.childrenCount ?? '(not asked)'],
      ['Frequency', d.frequency],
      ['Custom monthly amount', d.monthlyAmount ? `$${d.monthlyAmount.toLocaleString('en-US')}` : '(none)'],
      ['Submitted from', d.source || 'Website'],
    ],
  };
});
