// All editable site content. Sourced from the client brief (HIBATULLAH ORPHANAGE-v2).
// Keep copy short; do not invent unconfirmed claims.

export const site = {
  name: 'Hibatullah Orphanage',
  fullName: 'Hibatullah Orphanage & Markajul Ulum Islamia Madrasa',
  tagline: 'Serving Orphans. Preserving Faith. Building Futures.',
  contactName: 'Shahnewaz Hossain',
  phoneDisplay: '(312) 622-0383',
  phoneHref: 'tel:+13126220383',
  phoneE164: '+13126220383',
  email: 'shahnewazh6@gmail.com',
  emailHref: 'mailto:shahnewazh6@gmail.com',
  location: 'Fenua, Barura, Cumilla, Bangladesh',
  locationShort: 'Cumilla, Bangladesh',
  /** Map pin for Hibatullah Markazul Ulum Islamia Madrasa, Barura, Cumilla. */
  map: {
    lat: 23.34955,
    lng: 91.057066,
    zoom: 16,
  },
  usBase: 'Evanston, Illinois',
  ein: '41-3708137',
  status: '501(c)(3) public charity',
  incorporated: 'December 12, 2025',
  incorporatedIso: '2025-12-12',
  irsDetermination: 'February 3, 2026',
};

export const facts = {
  children: 70,
  ages: '5 to 16',
  staff: 10,
  mealsPerDay: 3,
  sponsorMonthly: 35,
  mealsMonthly: 22,
  mealPrice: 4,
};

// Slim scrolling bar at the very top of every page.
export const tickerItems = [
  { text: 'And they give food, despite their love for it, to the needy, the orphan, and the captive.', source: 'Quran 76:8' },
];

// Full site menu. Desktop shows the first 5; the rest open under the ⋯ menu.
export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Children', to: '/our-children' },
  { label: 'Madrasa & Education', to: '/education' },
  { label: 'Sponsor a Child', to: '/sponsor-an-orphan' },
  { label: "Founder's Message", to: '/founders-message' },
  { label: 'Trust & Accountability', to: '/trust' },
  { label: 'Donate', to: '/donate' },
  { label: 'Contact', to: '/contact' },
];
export const navPrimary = nav.slice(0, 5);
export const navMore = nav.slice(5);

export const footerGive = [
  { label: 'Donate', to: '/donate' },
  { label: 'Sponsor a Child', to: '/sponsor-an-orphan' },
  { label: 'Ways to Give', to: '/donate' },
  { label: 'Contact', to: '/contact' },
];
export const footerAbout = [
  { label: 'About Us', to: '/about' },
  { label: 'Our Children', to: '/our-children' },
  { label: 'Madrasa & Education', to: '/education' },
  { label: "Founder's Message", to: '/founders-message' },
  { label: 'Trust & Accountability', to: '/trust' },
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
      'We only keep the details you give us when you send us a message. We use them to reply to you and, if you ask, to send news about the children.',
      'Donations are processed securely by Stripe. Your card details go directly to Stripe and are never seen or stored by us.',
      `Write to ${site.email} at any time and we will remove your details.`,
    ],
  },
  policy: {
    title: 'Donation Policy',
    body: [
      `${site.name} is a U.S. ${site.status} (EIN ${site.ein}). Donations are tax-deductible to the extent allowed by law.`,
      'Gifts are processed securely by Stripe. Stripe emails a receipt for successful payments.',
      'Monthly gifts can be paused or cancelled at any time.',
      `Your gifts care for the ${facts.children} children who live at our home in ${site.location}: their boarding, meals and education.`,
    ],
  },
};

// ---------- Quick Give ----------
export const quickGiveAmounts = [5, 10, 25, 50];
/** Message shown for the selected amount. Only statements derived from confirmed prices. */
export function quickGiveMessage(amount, monthly) {
  switch (amount) {
    case 5: return monthly ? '$5 a month gift selected.' : '$5 gift selected.';
    case 10: return monthly ? '$10 a month gift selected.' : '$10 gift selected.';
    case 25: return monthly ? '$25 a month gift selected.' : '$25 gift selected.';
    case 50: return monthly ? '$50 a month gift selected.' : '$50 gift selected.';
    default:
      return amount > 0
        ? `$${amount}${monthly ? ' a month' : ''} gift selected.`
        : 'Any amount helps and is pooled across sponsors.';
  }
}
export const quickGiveTrust = ['Tax-deductible', 'Secure payment', 'Receipt by email'];

// ---------- Home ----------
export const numbers = [
  { value: '70+', label: `resident children, ages ${facts.ages}` },
  { value: '10', label: 'teachers and caregivers' },
  { value: '3', label: 'meals a day' },
  { value: `$${facts.sponsorMonthly}`, label: 'a month sponsors one child' },
];

export const meals = [
  { name: 'Breakfast', line: 'The first of three daily meals.', icon: 'sunrise' },
  { name: 'Lunch', line: 'The second of three daily meals.', icon: 'sun' },
  { name: 'Dinner', line: 'The third of three daily meals.', icon: 'moon' },
];

export const securityItems = [
  { icon: 'camera', title: '24-hour CCTV', line: 'Cameras cover the establishment inside and outside, day and night.' },
  { icon: 'eye', title: 'Camera signs', line: 'Signs at the entrance and in every class make it clear the home is watched.' },
  { icon: 'users', title: 'Trained staff', line: 'Monitoring and supervision by trained teachers and caregivers, day and night.' },
  { icon: 'bookOpenCheck', title: 'Supervised evening study', line: 'Evening study time is always supervised.' },
];

// Ways to Give. `zakatOnly` cards render only when the optional-claims flag is enabled.
export const giveOptions = [
  {
    id: 'sponsor',
    title: 'Sponsor a child',
    price: `$${facts.sponsorMonthly}`,
    per: 'a month',
    line: 'Accommodation, food, education, healthcare, Islamic upbringing and hope for one child.',
    image: 'writing',
    alt: 'Boys practicing writing on slates during class at Hibatullah',
    cta: 'Sponsor a child',
    gift: { amount: facts.sponsorMonthly, monthly: true },
  },
  {
    id: 'feed',
    title: 'Feed a child',
    price: '$22',
    per: 'a month',
    line: "Covers one child's three meals a day. A single meal is $4.",
    icon: 'utensils',
    image: null, // placeholder until a mealtime photo is supplied
    cta: 'Feed a child',
    gift: { amount: facts.mealsMonthly, monthly: true },
  },
  {
    id: 'once',
    title: 'Give once',
    price: '$4 to $105',
    per: 'or any amount',
    line: 'Choose $5, $10, $25, $50 or your own amount.',
    image: 'quran',
    alt: 'Children reading the Quran on wooden book stands',
    cta: 'Give once',
  },
  {
    id: 'zakat',
    zakatOnly: true,
    title: 'Zakat',
    price: '',
    per: '',
    line: 'Zakat-eligible support for the orphans in our care.',
    image: 'hands',
    alt: 'A teacher at the blackboard with students in class',
    cta: 'Give Zakat',
  },
  {
    id: 'jariyah',
    zakatOnly: true,
    title: 'Sadaqah Jariyah',
    price: '',
    per: '',
    line: 'Ongoing charity that keeps caring for the children.',
    image: 'dorm',
    alt: 'Students seated in rows during a classroom lesson',
    cta: 'Give Sadaqah',
  },
];

export const givingSteps = [
  { title: 'Pick an amount', line: `$${facts.sponsorMonthly} a month sponsors a child, $22 feeds one, or give any amount once.` },
  { title: 'Give securely with Stripe', line: 'Pay by card on Stripe’s secure checkout. A receipt arrives by email.' },
  { title: 'Your gift reaches the children', line: `It cares for the ${facts.children} children living at our home in ${site.locationShort}.` },
];

/**
 * Featured madrasa project spotlight. Set `active: false` to hide the section site-wide.
 * Keep claims lean — no invented dollar goals or percentages.
 */
export const specialProject = {
  active: true,
  badge: 'Active project',
  eyebrow: 'Building for more children',
  title: "With Your Help, We're Building",
  titleAccent: 'Our Third Floor',
  lead:
    'Our family of children has grown. The third floor is under construction now — adding safe rooms so every boy has space to sleep, study and grow with dignity.',
  body:
    'This is a special building project at our madrasa in Cumilla, separate from monthly child sponsorship. Gifts marked for the third floor go directly toward finishing the structure: walls, rooms and the shelter our children need.',
  needs: [
    { icon: 'house', title: 'Safe rooms & beds', line: 'Finished space where growing numbers of children can rest.' },
    { icon: 'book', title: 'Room to learn', line: 'Quiet places for Qur’an class and daily lessons.' },
    { icon: 'users', title: 'Space to welcome', line: 'Capacity for orphaned children still waiting for a home.' },
  ],
  ticker: [
    'Purchasing 20 computers.',
    'Providing breakfast for students.',
    'Improving student facilities and accommodation.',
  ],
  note: 'Choose “Donate to this project” and we will direct your gift to the third-floor build.',
  cta: 'Donate to this project',
  image: 'construction',
  imageAlt: 'Hibatullah Madrasa and Orphanage building with the third floor under construction',
  donationNote: 'Third-floor extension',
};

export const charityFacts = [
  { label: 'Legal status', value: `U.S. ${site.status}` },
  { label: 'EIN', value: site.ein },
  { label: 'Incorporated', value: `Illinois on ${site.incorporated}` },
  { label: 'IRS determination', value: site.irsDetermination },
  { label: 'Home', value: site.location },
  { label: 'In our care', value: `${facts.children}+ orphaned and vulnerable children, ages ${facts.ages}` },
];

export const gallery = [
  {
    image: 'independence',
    alt: 'Students and teachers celebrating Bangladesh Independence Day with flags at Hibatullah',
    caption: 'Independence Day',
    focus: '50% 35%',
  },
  { image: 'writing', alt: 'Boys writing on slates at low wooden desks', caption: 'Morning lessons', focus: '50% 45%' },
  { image: 'quran', alt: 'Children reading the Quran on wooden book stands', caption: 'Qur’an class', focus: '50% 45%' },
  { image: 'construction', alt: 'Hibatullah building with the third floor under construction', caption: 'Building our third floor', focus: '50% 40%' },
  { image: 'class1', alt: 'Students in white attire seated across the classroom', caption: 'Our classroom', focus: '50% 40%' },
  { image: 'class3', alt: 'Boys studying with a teacher at the front of the room', caption: 'Hifz circle', focus: '50% 45%' },
  { image: 'class2', alt: 'Students focused on books while a teacher watches', caption: 'Focused study', focus: '50% 40%' },
  { image: 'hands', alt: 'A teacher at the blackboard with students listening', caption: 'With their teachers', focus: '45% 40%' },
  { image: 'meal', alt: 'A teacher guiding two students through a lesson', caption: 'One-to-one care', focus: '50% 40%' },
  { image: 'class4', alt: 'Boys reading at long desks in the main hall', caption: 'Daily learning', focus: '50% 45%' },
  { image: 'dorm', alt: 'A full classroom of students during lesson time', caption: 'Learning together', focus: '50% 40%' },
  { image: 'class5', alt: 'Rows of students studying with books open', caption: 'Never alone', focus: '50% 45%' },
];

export const heroBackground = { image: 'hero' };

export const studentVoices = [];
export const neighborVoices = [];

export const volunteerOptions = ['Fundraise', 'Share on social media', 'Visit or volunteer', 'Professional skills'];
export const shareText = `Help orphaned children in ${site.locationShort}: a home, three meals a day and the Qur’an.`;

export const faqs = [
  {
    q: `What does $${facts.sponsorMonthly} a month cover?`,
    a: `Safe accommodation, nutritious meals, Qur’an memorization, Islamic Tarbiyah, modern education, healthcare support, and books. One sponsor at $${facts.sponsorMonthly} a month fully covers one child.`,
  },
  {
    q: `What if I can give less than $${facts.sponsorMonthly}?`,
    a: 'A half sponsorship is $20 a month. Any amount helps and is pooled across sponsors. $22 a month feeds one child three meals a day.',
  },
  {
    q: 'Can I give just once?',
    a: 'Yes. One-time presets are $5, $10, $25, $50, or custom.',
  },
  {
    q: 'Is my donation tax-deductible?',
    a: `Yes. ${site.name} is a 501(c)(3) public charity (EIN ${site.ein}). Donations are deductible to the extent allowed by law, and Stripe emails a receipt.`,
  },
  {
    q: 'How do I pay, and can I stop a monthly gift?',
    a: 'Pay securely by card through Stripe Checkout. You can pause or cancel a monthly gift at any time from the receipt email or by contacting us.',
  },
  {
    q: 'Is my card information safe?',
    a: 'Yes. Payments are processed by Stripe. Your card details are entered on Stripe’s secure page and never touch our servers.',
  },
];

// ---------- About ----------
export const story = [
  `For ${facts.children} orphaned and vulnerable children in Bangladesh, Hibatullah is more than an orphanage. It is the family they lost, the home they deserve, and the foundation for a brighter future.`,
  'In a safe and nurturing environment, children are raised with the values of Islam, guided by the teachings of the Qur’an, provided with modern academic education, and cared for with the love and dignity every child deserves. Here, they develop strong Imaan, beneficial knowledge, noble character, and the skills to thrive in both Deen and Dunya.',
];

export const founderNote = {
  quote: 'Every child deserves the opportunity to learn, believe, and thrive.',
  name: 'Shahnewaz Hossain',
  role: 'Founder & President',
};

export const founderMessage = {
  headline: 'Every child deserves the opportunity to learn, believe, and thrive.',
  paragraphs: [
    'Having lived, studied, and worked internationally, I have witnessed both opportunity and hardship. Yet whenever I returned to my homeland, one reality continued to weigh heavily on my heart: children growing up without the love, protection, and opportunities every child deserves.',
    'This conviction led to the establishment of Hibatullah Orphanage & Markajul Ulum Islamia Madrasa. Today, by the mercy of Allah, we provide care, education, and guidance to more than 70 orphaned and vulnerable children between the ages of 5 and 16.',
    'The name “Hibatullah” means “Gift from Allah.” We view every child entrusted to our care as exactly that — a precious gift and an Amanah. I invite you to join us in this mission.',
  ],
  closing: 'Jazakum Allahu Khairan.',
  name: 'Shahnewaz Hossain',
  role: 'Founder & President',
};

export const trustPoints = [
  { icon: 'badgeCheck', title: 'Registered U.S. nonprofit', line: `501(c)(3) public charity in Illinois, EIN ${site.ein}.` },
  { icon: 'receipt', title: 'Tax-deductible donations', line: 'Contributions are deductible to the extent allowed by law.' },
  { icon: 'shieldCheck', title: 'Transparent stewardship', line: 'Gifts are used for the children in our care with accountability.' },
  { icon: 'heartHandshake', title: 'Direct impact', line: 'Boarding, meals, Qur’an and modern education in Cumilla.' },
];

export const missionVision = [
  {
    title: 'Our Mission',
    body: 'To give orphaned and vulnerable children a safe home, Qur’an and Islamic learning, and modern education — so they grow with faith, dignity and hope.',
  },
  {
    title: 'Our Vision',
    body: 'A generation of Huffaz, scholars, professionals and leaders who serve Allah, benefit humanity and strengthen society.',
  },
];

export const values = [
  { name: 'Amanah', meaning: 'Trust', line: 'Every gift and every child is held in trust, and we answer for both.', icon: 'shieldCheck' },
  { name: 'Rahmah', meaning: 'Mercy', line: 'We care for each child the way a family would, with patience and tenderness.', icon: 'heartHandshake' },
  { name: 'Ilm', meaning: 'Knowledge', line: 'Qur’an, Tarbiyah and school subjects open the future for every child.', icon: 'book' },
  { name: 'Ihsan', meaning: 'Excellence', line: 'Clean rooms, regular meals and careful teaching, done to the best of our ability.', icon: 'sparkles' },
  { name: 'Sadaqah', meaning: 'Charity', line: 'We give freely, and we invite others to share in that giving.', icon: 'handCoins' },
];

// ---------- Sponsor an Orphan ----------
export const sponsorHadith = {
  text: 'I and the one who looks after an orphan will be in Paradise like this.',
  source: 'The Prophet ﷺ, Sahih al-Bukhari 6005',
};
/**
 * The seven sponsorship benefits, shown on Home, About and Sponsor a Child.
 * `image: null` shows a "Photo coming soon" placeholder; put an image name there to replace it.
 */
export const benefits = [
  { title: 'Safe Home', line: 'A bed and a roof, with 24-hour CCTV and trained staff.', icon: 'house', image: null, to: '/', hash: 'safe-home' },
  { title: 'Nutritious Food', line: 'Breakfast, lunch and dinner, every day.', icon: 'utensils', image: null, to: '/', hash: 'meals' },
  { title: 'Quran Learning', line: 'Hifz and daily Qur’an learning.', icon: 'book', image: 'living', alt: 'Children reading the Qur’an with their teacher', to: '/education/quran-learning' },
  { title: 'Islamic Education', line: 'Islamic studies and Tarbiyah, lived every day.', icon: 'heartHandshake', image: 'football', alt: 'Students seated together facing their teacher', to: '/education/islamic-studies' },
  { title: 'Modern Education', line: 'English, math, science and technology.', icon: 'graduation', image: 'class5', alt: 'Rows of students at their desks', to: '/education/modern-education' },
  { title: 'Healthcare', line: 'Care for each child’s health, including eye checks.', icon: 'heartPulse', image: 'eyecheck', alt: 'A student having his eyes examined', to: '/', hash: 'support-care' },
  { title: 'Books & Supplies', line: 'What each child needs for class.', icon: 'pencil', image: 'writing', alt: 'Boys writing on slates in class', to: '/education/general-education' },
];
/**
 * "Support in Action" cards. Add an object to show another photo or video:
 * `image` is a name from src/assets/images/index.js (null = placeholder) and the
 * optional `video` is an index into src/assets/videos/index.js.
 */
export const supportStories = [
  { id: 'meals', category: 'Meals', title: 'Three meals a day', line: 'Breakfast, lunch and dinner for every child.', icon: 'utensils', image: null },
  { id: 'education', category: 'Education', title: 'Lessons in the classroom', line: 'Teachers, desks and books for daily classes.', image: 'class1', alt: 'Students at their desks in the classroom' },
  { id: 'accommodation', category: 'Accommodation', title: 'A safe place to sleep', line: 'Every child lives at the home, with adults close by at night.', icon: 'house', image: null },
  { id: 'care', category: 'Care', title: 'Eye checks for students', line: 'Clear sight for reading and reciting.', image: 'eyecheck', alt: 'A student having his eyes examined', video: 5 },
  { id: 'quran', category: 'Education', title: 'Reciting the Qur’an', line: 'Children read together each day with their teachers.', image: 'quranClass', alt: 'Children seated in rows reading the Qur’an', video: 2 },
  { id: 'community', category: 'Daily life', title: 'Celebrating together', line: 'Independence Day at Hibatullah.', image: 'independence', alt: 'Students and teachers waving flags on Bangladesh Independence Day' },
];
/** Monthly packages. `amount` (dollars) is what Stripe charges each month. */
export const sponsorPlans = [
  { id: 'half', label: 'Half Sponsorship', students: 'One Student', amount: 20, line: 'Share the cost of one student’s home, meals and education.' },
  { id: 'full', label: 'Full Sponsorship', students: 'One Student', amount: facts.sponsorMonthly, line: 'Accommodation, food, education, healthcare and Islamic upbringing for one student.', featured: true },
  { id: 'two', label: 'Full Sponsorship', students: 'Two Students', amount: facts.sponsorMonthly * 2, line: 'The same complete care, for two students.' },
];
export const sponsorSteps = [
  { title: 'Choose your gift', line: `$${facts.sponsorMonthly} a month fully sponsors one child. $70 sponsors two, and $20 is a half sponsorship.` },
  { title: 'Give securely with Stripe', line: 'Pay by card on Stripe’s secure checkout. A receipt arrives by email.' },
  { title: 'A child is cared for', line: `Your gift supports a child at our home in ${site.locationShort}.` },
];
export const sponsorTrust = [
  { icon: 'receipt', title: 'Tax-deductible', line: `501(c)(3) public charity, EIN ${site.ein}.` },
  { icon: 'shieldCheck', title: 'Secure payment', line: 'Processed by Stripe — your card details never touch our site.' },
  { icon: 'circleX', title: 'Cancel anytime', line: 'Pause or cancel a monthly gift at any time.' },
];
export const updatesTrustItem = { icon: 'fileText', title: 'Transparent stewardship', line: 'Your gift reaches children with care and accountability.' };

// ---------- Our Children ----------
export const childrenRoutine = [
  { title: 'Qur’an classes', line: 'Hifz and Islamic learning according to each child’s level.' },
  { title: 'Modern school', line: 'English, mathematics, science and technology.' },
  { title: 'Three meals', line: 'Breakfast, lunch and dinner together, every day.' },
  { title: 'Evening study', line: 'Supervised study and revision in the evening.' },
  { title: 'Rest, safe at home', line: 'Adults stay nearby through the night.' },
];
export const reminderOfTheWeek = {
  text: 'Seeking knowledge is an obligation upon every Muslim.',
  source: 'Sunan Ibn Majah 224',
};
