// All editable site content. Text is copied verbatim from the reference site.
// Placeholders such as [XX] and [number] are intentional: they exist in the
// reference and are meant to be replaced by the orphanage with real figures.

export const site = {
  name: 'Hibatullah Orphanage',
  tagline: 'Every child is a gift.',
  contactName: 'Shahnewaz Hossain',
  phoneDisplay: '(312) 622-0383',
  phoneHref: 'tel:+13126220383',
  phoneE164: '+13126220383',
  email: 'shahnewazh6@gmail.com',
  emailHref: 'mailto:shahnewazh6@gmail.com',
  location: 'Chicago, Illinois, USA',
  city: 'Chicago, Illinois',
  childrenInCare: '[number]',
  registration: 'Nonprofit details available on request',
  sponsorPrice: '[XX]',
};

// Main navigation (header + mobile menu)
export const nav = [
  { label: 'About', to: '/about' },
  { label: 'Sponsor an Orphan', to: '/sponsor-an-orphan' },
  { label: 'Ways to Give', to: '/', hash: 'give' },
  { label: 'Our Impact', to: '/', hash: 'impact' },
  { label: 'Volunteer', to: '/', hash: 'volunteer' },
  { label: 'Contact', to: '/', hash: 'contact' },
];

// Footer columns
export const footerGive = [
  { label: 'Donate', action: 'donate' },
  { label: 'Sponsor an Orphan', to: '/sponsor-an-orphan' },
  { label: 'Give Zakat', to: '/', hash: 'give' },
  { label: 'Sadaqah Jariyah', to: '/', hash: 'give' },
];
export const footerAbout = [
  { label: 'About us', to: '/about' },
  { label: 'Our Impact', to: '/', hash: 'impact' },
  { label: 'Life at Hibatullah', to: '/', hash: 'life' },
  { label: 'Volunteer', to: '/', hash: 'volunteer' },
];
export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' },
];

export const legal = {
  privacy: {
    title: 'Privacy',
    body: [
      'We only keep the details you give us when you donate, sponsor a child or send us a message. We use them to thank you, to reply to you and to send the occasional update about the children.',
      'We never sell or share your details with anyone else. Card details are never stored by us.',
      `Write to ${site.email} at any time and we will remove your details.`,
    ],
  },
  policy: {
    title: 'Donation Policy',
    body: [
      'Gifts are used for food and daily care, education, housing and building, healthcare, and the running costs of the home, in the shares shown in Where your gift goes.',
      'Zakat and Sadaqah gifts are kept in their own funds and used only for those purposes.',
      `Registration: ${site.registration}. We do not describe gifts as tax-deductible until our registration is confirmed.`,
    ],
  },
};

// Donation
export const funds = ['General Sadaqah', 'Zakat', 'Orphan Sponsorship', 'Food', 'Education', 'Building Fund'];
export const quickAmounts = [25, 50, 100, 250];
const amountImpact = {
  25: 'feeds a child for a week',
  50: 'provides daily meals and schooling',
  100: 'covers school supplies and clothing',
  250: 'covers a month of food, care and healthcare',
};
const amountShort = {
  25: 'Feeds a child for a week',
  50: 'Meals & schooling',
  100: 'Supplies & clothing',
  250: 'A month of care',
};
export const impactFor = (amount) => amountImpact[amount] || 'goes directly to the children in our care';
export const shortImpactFor = (amount) => amountShort[amount] || 'For the children';

export const blessing = 'May Allah accept from you and multiply your reward.';
export const trustBadges = ['100% Zakat Policy', 'Secure Payment', 'Receipts for Tax Purposes'];
export const monthlyNudge = "Even $10 a month changes a child's life.";

export const quotes = {
  sponsor: {
    text: 'I and the one who sponsors an orphan will be in Paradise like this.',
    note: 'The Prophet ﷺ held up his index and middle fingers, keeping them slightly apart.',
    source: 'Sahih al-Bukhari 5304',
  },
  feeding: {
    text: 'And they give food, in spite of love for it, to the needy, the orphan and the captive.',
    source: 'Quran 76:8',
  },
  care: {
    text: 'So as for the orphan, do not oppress him.',
    source: 'Quran 93:9',
  },
};

// Home — mission icons
export const missionPillars = [
  { icon: 'house', label: 'Home' },
  { icon: 'utensils', label: 'Meals' },
  { icon: 'graduation', label: 'School' },
  { icon: 'book', label: 'Faith' },
  { icon: 'heartPulse', label: 'Healthcare' },
];

// Home — monthly sponsorship band
export const sponsorCovers = [
  { label: 'Meals', icon: 'utensils' },
  { label: 'School fees & supplies', icon: 'graduation' },
  { label: 'Islamic studies', icon: 'book' },
  { label: 'Clothing', icon: 'shirt' },
  { label: 'Healthcare', icon: 'heartPulse' },
];
export const sponsorTiersQuick = [
  { id: 'one', label: 'One child' },
  { id: 'two', label: 'Two children' },
  { id: 'custom', label: 'Custom' },
];

// Home — ways to give
export const giveCards = [
  {
    id: 'zakat',
    fund: 'Zakat',
    title: 'Zakat',
    line: 'Fulfill your obligation and support orphans in need.',
    image: 'quran',
    alt: "A child's hands resting on an open Quran at a wooden stand, in soft light",
    size: 'large',
    price: null,
  },
  {
    id: 'building',
    fund: 'Building Fund',
    title: 'Sadaqah Jariyah',
    subtitle: 'Building Fund',
    line: 'Ongoing reward through rooms, classrooms and a safe home.',
    image: 'dorm',
    alt: 'A simple, clean dormitory with neatly made beds',
    size: 'medium',
    price: null,
  },
  {
    id: 'food',
    fund: 'Food',
    title: 'Food for a Month',
    line: 'feeds a child for a month.',
    image: 'meal',
    alt: 'Children sharing a meal on a woven mat, seen from behind',
    size: 'medium',
    price: '[XX]',
  },
  {
    id: 'education',
    fund: 'Education',
    title: 'Education',
    line: 'School fees, books and supplies.',
    image: 'writing',
    alt: "A child's hands writing in a notebook at a wooden desk",
    size: 'small',
    price: null,
  },
  {
    id: 'eid',
    fund: 'General Sadaqah',
    title: 'Eid Gifts',
    line: 'New clothes and joy for every child on Eid.',
    image: 'shoes',
    alt: 'Rows of school bags and shoes lined up neatly at a doorway',
    size: 'small',
    price: null,
  },
];

// Home — transparency
export const allocation = [
  { label: 'Food & Daily Care', value: 40, color: '#0F5E4B' },
  { label: 'Education', value: 25, color: '#E8A33D' },
  { label: 'Housing & Building', value: 15, color: '#B5653F' },
  { label: 'Healthcare', value: 12, color: '#8FA98F' },
  { label: 'Operations', value: 8, color: '#C9BBA6' },
];
export const stats = [
  { value: site.childrenInCare, label: 'Children in our care' },
  { value: '[number]', label: 'Meals served each month' },
  { value: '[number]', label: 'Children in school' },
];

// Home — testimonials
export const testimonials = [
  {
    quote: 'Knowing a child is fed, taught and cared for every month is the most peaceful part of my giving.',
    name: 'Sample supporter',
    role: 'Monthly sponsor',
  },
  {
    quote: 'The updates are simple and honest. I can see exactly what my gift is doing, and that matters to me.',
    name: 'Sample supporter',
    role: 'Zakat donor',
  },
  {
    quote: 'We give as a family, and our children now look forward to the sponsorship news each month.',
    name: 'Sample supporter',
    role: 'Community supporter',
  },
];

// Home — life at Hibatullah gallery (aspect ratios cycle in this order)
export const gallery = [
  { image: 'writing', alt: "A child's hands writing in a notebook", caption: 'Morning lessons', aspect: '4 / 5' },
  { image: 'quran', alt: 'Hands resting on an open Quran', caption: 'Quran class', aspect: '4 / 3' },
  { image: 'meal', alt: 'Children sharing a meal on a woven mat', caption: 'Lunch time', aspect: '1 / 1' },
  { image: 'shoes', alt: 'School bags and shoes lined up at a doorway', caption: 'Bags away, shoes off', aspect: '4 / 5' },
  { image: 'dorm', alt: 'A tidy dormitory with neatly made beds', caption: 'Our dormitory', aspect: '4 / 3' },
  { image: 'hands', alt: "A caretaker's hand holding a child's hand", caption: 'Never alone', aspect: '3 / 4' },
];

// Home — volunteer
export const volunteerOptions = ['Fundraise', 'Share on social media', 'Visit or volunteer', 'Professional skills'];
export const shareText = 'Help orphaned children in Chicago: food, school, faith and love.';

// FAQs
export const homeFaqs = [
  {
    q: 'Is my donation Zakat eligible?',
    a: "Zakat can be given through our Zakat fund, which is kept for the children's food, schooling and care. Choose “Zakat” in the donation form, or call us and we will guide you.",
  },
  {
    q: 'Is my donation tax deductible?',
    a: 'We issue a receipt for every gift. Whether it can be claimed as a tax deduction depends on our registration status, which we are confirming. Please contact us before you file.',
  },
  {
    q: 'How do I know where my money goes?',
    a: 'Every gift is recorded against a fund, and the “Where your gift goes” section shows how funds are split. Ask us at any time for the latest figures.',
  },
  {
    q: 'Can I sponsor more than one child?',
    a: 'Yes. Choose two children on the sponsorship form, or set a custom monthly amount and we will match it to as many children as it covers.',
  },
];
export const sponsorFaqs = [
  {
    q: 'When does my sponsorship start?',
    a: 'As soon as we receive your details we will confirm by email or phone and agree the monthly arrangement with you.',
  },
  {
    q: 'Can I cancel my sponsorship?',
    a: 'Yes, at any time. There is no notice period and no penalty. A short email or call is enough.',
  },
  {
    q: 'Will I hear about the child I sponsor?',
    a: 'You will receive regular updates on their progress, school results and wellbeing, with photographs that protect their privacy.',
  },
  {
    q: 'Is my sponsorship Zakat eligible?',
    a: 'Sponsorship can be given from your Zakat. Tell us when you sign up and we will record it as Zakat.',
  },
  {
    q: 'Can I sponsor more than one child?',
    a: 'Yes. Choose two children, or a custom amount, and we will match your gift to the children who need it.',
  },
];

// About page
export const aboutMissionVision = [
  {
    title: 'Our Mission',
    body: 'To give every orphaned child in our care a safe home, a full education and a living faith, so that they grow up knowing they are loved, capable and never alone.',
  },
  {
    title: 'Our Vision',
    body: 'A community where no orphan is left without care, where Zakat and Sadaqah reach the children who need them, and where every child grows into an adult who gives back.',
  },
];
export const values = [
  { name: 'Amanah', meaning: 'Trust', line: 'Every gift and every child is held in trust, and we answer for both.', icon: 'shieldCheck' },
  { name: 'Rahmah', meaning: 'Mercy', line: 'We care for each child the way a family would, with patience and tenderness.', icon: 'heartHandshake' },
  { name: 'Ilm', meaning: 'Knowledge', line: 'School and Islamic learning open the future for every child in our home.', icon: 'book' },
  { name: 'Ihsan', meaning: 'Excellence', line: 'Clean rooms, warm meals and careful teaching, done to the best of our ability.', icon: 'sparkles' },
  { name: 'Sadaqah', meaning: 'Charity', line: 'We give freely, and we invite others to share in that giving.', icon: 'handCoins' },
];
export const dailyLife = [
  { title: 'Meals', line: 'Three warm meals a day, eaten together as a family.' },
  { title: 'Islamic studies', line: 'Quran, Arabic and daily practice with a patient teacher.' },
  { title: 'School support', line: 'Lessons, homework help, books and everything a school day needs.' },
  { title: 'Healthcare', line: 'Check-ups, medicine and care whenever a child falls ill.' },
  { title: 'A safe home', line: 'Clean rooms, a quiet place to sleep and adults who are always near.' },
];

// Sponsor page
export const sponsorProvides = [
  { title: 'Meals', line: 'Three nutritious meals a day, every day of the year.' },
  { title: 'Islamic education', line: 'Quran, Arabic and daily practice with a patient teacher.' },
  { title: 'School fees & supplies', line: 'Tuition, uniform, books and everything a school day needs.' },
  { title: 'Clothing', line: 'Clean, modest clothing for school, Eid and everyday.' },
  { title: 'Healthcare', line: 'Check-ups, medicine and care when a child falls ill.' },
];
export const sponsorPlans = [
  { id: 'one', label: 'One child', price: '$[XX]', per: '/ month', line: 'Food, school, clothing and care for one child.', entity: 'One child', children: 1 },
  { id: 'two', label: 'Two children', price: '$[XX] × 2', per: '/ month', line: 'Two children supported side by side.', entity: 'Two children', children: 2 },
  { id: 'custom', label: 'Custom', price: 'Any amount', per: '/ month', line: 'Give what you can; we will match it to the children who need it.', entity: 'Custom', children: 1 },
];
export const sponsorSteps = [
  { title: 'Choose your sponsorship', line: 'Pick one child, two children, or an amount that suits you.' },
  { title: 'Receive updates', line: 'We share news of their progress, school and health with you.' },
  { title: 'Watch them grow', line: 'Follow their year, from first term to the next milestone.' },
];
export const sponsorAssurances = [
  { title: 'Cancel anytime', line: 'No notice period and no penalty. Just tell us.', icon: 'circleX' },
  { title: 'Secure payment', line: 'Gifts are handled through a secure checkout.', icon: 'shieldCheck' },
  { title: 'Regular updates and reports', line: 'News of your child and a clear account of how gifts are used.', icon: 'fileText' },
];
