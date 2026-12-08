// All editable site content. Use only facts confirmed by the client.
// Do not add statistics, quotes or claims that have not been confirmed.

export const site = {
  name: 'Hibatullah Orphanage',
  tagline: 'Every child is a gift.',
  contactName: 'Shahnewaz Hossain',
  phoneDisplay: '(312) 622-0383',
  phoneHref: 'tel:+13126220383',
  phoneE164: '+13126220383',
  email: 'shahnewazh6@gmail.com',
  emailHref: 'mailto:shahnewazh6@gmail.com',
  location: 'Cumilla, Bangladesh',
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
  sponsorMonthly: 30,
  mealsMonthly: 22,
  mealPrice: 4,
};

// Slim scrolling bar at the very top of every page.
export const tickerItems = [
  { text: 'I and the one who looks after an orphan will be in Paradise like this.', source: 'The Prophet ﷺ, Sahih al-Bukhari 6005' },
  { text: 'And they give food, despite their love for it, to the needy, the orphan, and the captive.', source: 'Quran 76:8' },
  { text: 'Seeking knowledge is an obligation upon every Muslim.', source: 'Sunan Ibn Majah 224' },
  { text: 'So as for the orphan, do not oppress him.', source: 'Quran 93:9' },
];

export const nav = [
  { label: 'About', to: '/about' },
  { label: 'Sponsor an Orphan', to: '/sponsor-an-orphan' },
  { label: 'Our Children', to: '/our-children' },
  { label: 'Ways to Give', to: '/', hash: 'give' },
  { label: 'Our Impact', to: '/', hash: 'impact' },
  { label: 'Contact', to: '/', hash: 'contact' },
];

export const footerGive = [
  { label: 'Donate', zeffy: true },
  { label: 'Sponsor an Orphan', to: '/sponsor-an-orphan' },
  { label: 'Feed a child', zeffy: true },
  { label: 'Ways to Give', to: '/', hash: 'give' },
];
export const footerAbout = [
  { label: 'About us', to: '/about' },
  { label: 'Our Children', to: '/our-children' },
  { label: 'Our Impact', to: '/', hash: 'impact' },
  { label: 'Life at Hibatullah', to: '/', hash: 'life' },
  { label: 'Volunteer', to: '/', hash: 'contact' },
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
      'Donations are processed by Zeffy. Your card and bank details go directly to Zeffy and are never seen or stored by us.',
      `Write to ${site.email} at any time and we will remove your details.`,
    ],
  },
  policy: {
    title: 'Donation Policy',
    body: [
      `Hibatullah Orphanage is a U.S. ${site.status} (EIN ${site.ein}). Donations are tax-deductible to the extent allowed by law.`,
      'Gifts are processed securely on Zeffy, which emails you a receipt. Zeffy charges nonprofits no platform fees.',
      'Monthly gifts can be paused or cancelled at any time.',
      `Your gifts care for the ${facts.children} children who live at our home in ${site.location}: their boarding, meals and education.`,
    ],
  },
};

// ---------- Quick Give ----------
export const quickGiveAmounts = [4, 22, 30, 60, 120];
/** Message shown for the selected amount. Only statements derived from confirmed prices. */
export function quickGiveMessage(amount, monthly) {
  switch (amount) {
    case 4: return '$4 is one meal.';
    case 22:
      return monthly ? "$22 a month covers one child's meals." : "$22 gift selected.";
    case 30: return monthly ? '$30 a month fully sponsors one child.' : '$30 gift selected.';
    default:
      return amount > 0
        ? `$${amount}${monthly ? ' a month' : ''} gift selected.`
        : 'Any amount helps and is pooled across sponsors.';
  }
}
export const quickGiveTrust = ['Tax-deductible', 'Secure payment', 'Receipt by email'];

// ---------- Home ----------
export const numbers = [
  { value: '70', label: 'Resident children', note: 'ages 5 to 16' },
  { value: '10', label: 'Teachers and caregivers' },
  { value: '3', label: 'Meals a day' },
  { value: '$30', label: 'A month sponsors one child' },
];

export const residentialPoints = [
  {
    icon: 'shieldCheck',
    title: 'Safe, day and night',
    line: 'Cameras inside and outside, and adults nearby around the clock.',
  },
  {
    icon: 'book',
    title: 'Islamic learning',
    line: 'Hifz, Nazera and Noorani classes alongside general school subjects.',
  },
  {
    icon: 'utensils',
    title: 'Three meals a day',
    line: 'Every child eats three meals a day, every day.',
  },
  {
    icon: 'heartHandshake',
    title: 'Growing up together',
    line: '70 children aged 5 to 16 live and learn together with 10 teachers and caregivers.',
  },
];

export const educationDivisions = [
  { name: 'Hifz', line: 'Memorizing the Quran.', icon: 'quranStand' },
  { name: 'Nazera', line: 'Reading the Quran.', icon: 'bookOpenText' },
  { name: 'Noorani', line: 'The first steps in reading.', icon: 'bookLetter' },
  { name: 'General subjects', line: 'Bangla, English and mathematics.', icon: 'mathGrid' },
  { name: 'Computer', line: 'Computer classes.', icon: 'laptop' },
];

export const meals = [
  { name: 'Breakfast', line: 'The first of three daily meals.', icon: 'sunrise' },
  { name: 'Lunch', line: 'The second of three daily meals.', icon: 'sun' },
  { name: 'Dinner', line: 'The third of three daily meals.', icon: 'moon' },
];

export const securityItems = [
  { icon: 'camera', title: 'Cameras inside and outside', line: 'The building and grounds are covered by cameras.' },
  { icon: 'eye', title: 'Camera signs', line: 'Signs at the entrance and in every class make it clear the home is watched.' },
  { icon: 'users', title: 'Adults nearby', line: 'Teachers and caregivers are close by, day and night.' },
  { icon: 'bookOpenCheck', title: 'Supervised evening study', line: 'Evening study time is always supervised.' },
];

// Ways to Give. `zakatOnly` cards render only when the optional-claims flag is enabled.
export const giveOptions = [
  {
    id: 'sponsor',
    title: 'Sponsor a child',
    price: '$30',
    per: 'a month',
    line: 'Fully covers one child: education, full boarding and three meals a day.',
    image: 'writing',
    alt: 'Boys practicing writing on slates during class at Hibatullah',
    cta: 'Sponsor a child',
  },
  {
    id: 'feed',
    title: 'Feed a child',
    price: '$22',
    per: 'a month',
    line: "Covers one child's three meals a day. A single meal is $4.",
    image: 'meal',
    alt: 'A teacher guiding students through a lesson at Hibatullah',
    cta: 'Feed a child',
  },
  {
    id: 'once',
    title: 'Give once',
    price: '$4 to $120',
    per: 'or any amount',
    line: 'Choose $4, $30, $60, $120 or your own amount.',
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
    line: 'Give your Zakat to the orphans in our care.',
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
  { title: 'Pick an amount', line: '$30 a month sponsors a child, $22 feeds one, or give any amount once.' },
  { title: 'Give securely on Zeffy', line: 'Pay by card, ACH, Apple Pay or Google Pay. Zeffy emails your receipt.' },
  { title: 'Your gift reaches the children', line: `It cares for the ${facts.children} children living at our home in ${site.location}.` },
];

export const charityFacts = [
  { label: 'Legal status', value: `U.S. ${site.status}` },
  { label: 'EIN', value: site.ein },
  { label: 'Incorporated', value: `Illinois on ${site.incorporated}` },
  { label: 'IRS determination', value: site.irsDetermination },
  { label: 'Home', value: site.location },
  { label: 'In our care', value: `${facts.children} resident children, ${facts.staff} staff` },
];

export const gallery = [
  // `focus` = CSS object-position used when the photo is cropped to the gallery's 16:10 tiles.
  { image: 'writing', alt: 'Boys writing on slates at low wooden desks', caption: 'Morning lessons', focus: '50% 45%' },
  { image: 'quran', alt: 'Children reading the Quran on wooden book stands', caption: 'Quran class', focus: '50% 45%' },
  { image: 'class1', alt: 'Students in white attire seated across the classroom', caption: 'Our classroom', focus: '50% 40%' },
  { image: 'class3', alt: 'Boys studying with a teacher at the front of the room', caption: 'Hifz circle', focus: '50% 45%' },
  { image: 'class2', alt: 'Students focused on books while a teacher watches', caption: 'Focused study', focus: '50% 40%' },
  { image: 'hands', alt: 'A teacher at the blackboard with students listening', caption: 'With their teachers', focus: '45% 40%' },
  { image: 'meal', alt: 'A teacher guiding two students through a lesson', caption: 'One-to-one care', focus: '50% 40%' },
  { image: 'class4', alt: 'Boys reading at long desks in the main hall', caption: 'Daily learning', focus: '50% 45%' },
  { image: 'dorm', alt: 'A full classroom of students during lesson time', caption: 'Learning together', focus: '50% 40%' },
  { image: 'class5', alt: 'Rows of students studying with books open', caption: 'Never alone', focus: '50% 45%' },
  { image: 'shoes', alt: 'Students and teachers gathered in the classroom', caption: 'Everyday life', focus: '50% 40%' },
  { image: 'class6', alt: 'Children and teachers sharing the classroom space', caption: 'Our home', focus: '50% 40%' },
];

// Home hero background (full-width, center-cropped, decorative).
export const heroBackground = { image: 'hero' };

// Voices. The section stays hidden while both lists are empty.
// Add only real words, with permission, e.g. { quote: '...', name: 'Student, age 12' }.
export const studentVoices = [];
export const neighborVoices = [];

// Get involved
export const volunteerOptions = ['Fundraise', 'Share on social media', 'Visit or volunteer', 'Professional skills'];
export const shareText = 'Help orphaned children in Cumilla, Bangladesh: a home, three meals a day and the Quran.';

// FAQ (Home and Sponsor pages)
export const faqs = [
  {
    q: 'What does $30 a month cover?',
    a: 'Full boarding, three healthy meals a day, and education (Hifz and general school), with books and supplies. One sponsor at $30 a month fully covers one child.',
  },
  {
    q: 'What if I can give less than $30?',
    a: 'Any amount helps and is pooled across sponsors. $22 a month feeds one child three meals a day.',
  },
  {
    q: 'Can I give just once?',
    a: 'Yes. One-time presets are $4, $30, $60, $120, or custom.',
  },
  {
    q: 'Is my donation tax-deductible?',
    a: 'Yes. Hibatullah Orphanage is a 501(c)(3) public charity (EIN 41-3708137). Donations are deductible to the extent allowed by law, and Zeffy emails a receipt.',
  },
  {
    q: 'How do I pay, and can I stop a monthly gift?',
    a: 'Card, ACH, Apple Pay, Google Pay. You can pause or cancel a monthly gift at any time.',
  },
  {
    q: 'Does Zeffy take a cut?',
    a: 'No. Zeffy charges nonprofits no platform fees and is funded by optional donor tips, which can be set to $0.',
  },
];

// ---------- About ----------
// Our Story: warm placeholder paragraphs the client can edit.
export const story = [
  `Hibatullah Orphanage is a fully residential madrasa in ${site.location}. Orphaned children have a place to live, learn, share meals and grow up together.`,
  `Today ${facts.children} children aged ${facts.ages} share this home with ${facts.staff} teachers and caregivers. They eat three meals a day, study the Quran and general subjects, and are never far from an adult who cares for them.`,
];
export const missionVision = [
  {
    title: 'Our Mission',
    body: 'To give every orphaned child in our care a safe home, a full education and a living faith, so that they grow up knowing they are loved, capable and never alone.',
  },
  {
    title: 'Our Vision',
    body: 'A community where no orphan is left without care, where charity reaches the children who need it, and where every child grows into an adult who gives back.',
  },
];
export const values = [
  { name: 'Amanah', meaning: 'Trust', line: 'Every gift and every child is held in trust, and we answer for both.', icon: 'shieldCheck' },
  { name: 'Rahmah', meaning: 'Mercy', line: 'We care for each child the way a family would, with patience and tenderness.', icon: 'heartHandshake' },
  { name: 'Ilm', meaning: 'Knowledge', line: 'Islamic learning and school subjects open the future for every child.', icon: 'book' },
  { name: 'Ihsan', meaning: 'Excellence', line: 'Clean rooms, regular meals and careful teaching, done to the best of our ability.', icon: 'sparkles' },
  { name: 'Sadaqah', meaning: 'Charity', line: 'We give freely, and we invite others to share in that giving.', icon: 'handCoins' },
];
export const residentialLife = [
  { title: 'Three meals a day', line: 'Breakfast, lunch and dinner.' },
  { title: 'Islamic studies', line: 'Hifz, Nazera and Noorani classes for every level.' },
  { title: 'General school', line: 'Bangla, English, mathematics and computer classes.' },
  { title: 'Supervised evening study', line: 'Homework and revision with an adult in the room.' },
  { title: 'A safe home', line: 'Cameras inside and outside, and adults nearby day and night.' },
];

// ---------- Sponsor an Orphan ----------
export const sponsorHadith = {
  text: 'I and the one who looks after an orphan will be in Paradise like this.',
  source: 'The Prophet ﷺ, Sahih al-Bukhari 6005',
};
export const sponsorCovers = [
  { icon: 'house', title: 'Full boarding', line: 'A bed, a roof and a safe home, day and night.' },
  { icon: 'utensils', title: 'Three meals a day', line: 'Breakfast, lunch and dinner, every day.' },
  { icon: 'book', title: 'Hifz and general education', line: 'Quran classes plus Bangla, English, mathematics and computer.' },
  { icon: 'pencil', title: 'Books and supplies', line: 'Everything a child needs for class.' },
];
export const sponsorPlans = [
  { id: 'one', label: 'One child', price: '$30', per: 'a month', line: 'Fully covers one child: education, full boarding and three meals a day.', featured: true },
  { id: 'meals', label: 'Meals only', price: '$22', per: 'a month', line: "Covers one child's three meals a day." },
  { id: 'once', label: 'One-time gift', price: 'Any amount', per: 'once', line: 'Give $4, $30, $60, $120 or your own amount.' },
];
export const sponsorSteps = [
  { title: 'Choose your gift', line: '$30 a month sponsors one child. $22 a month covers meals.' },
  { title: 'Give securely on Zeffy', line: 'Card, ACH, Apple Pay or Google Pay. A receipt arrives by email.' },
  { title: 'A child is cared for', line: `Your gift supports a child at our home in ${site.location}.` },
];
export const sponsorTrust = [
  { icon: 'receipt', title: 'Tax-deductible', line: `501(c)(3) public charity, EIN ${site.ein}.` },
  { icon: 'shieldCheck', title: 'Secure payment', line: 'Processed on Zeffy: card, ACH, Apple Pay, Google Pay.' },
  { icon: 'circleX', title: 'Cancel anytime', line: 'Pause or cancel a monthly gift at any time.' },
];
export const updatesTrustItem = { icon: 'fileText', title: 'Regular updates', line: 'News of the children and how gifts are used.' };

// ---------- Our Children ----------
export const childrenRoutine = [
  { title: 'Quran classes', line: 'Each child studies in Hifz, Nazera or Noorani, according to their level.' },
  { title: 'General school', line: 'Bangla, English, mathematics and computer classes.' },
  { title: 'Three meals', line: 'Breakfast, lunch and dinner together, every day.' },
  { title: 'Evening study', line: 'Supervised study and revision in the evening.' },
  { title: 'Rest, safe at home', line: 'Adults stay nearby through the night.' },
];
// Client: replace with the latest monthly / quarterly exam news.
export const studentProgress = {
  title: 'Student progress',
  intro: 'Monthly and quarterly exam results will be shared here as they come in.',
  updates: [],
};
// Client: change this each week (one ayah or Hadith with its source).
export const reminderOfTheWeek = {
  text: 'Seeking knowledge is an obligation upon every Muslim.',
  source: 'Sunan Ibn Majah 224',
};
