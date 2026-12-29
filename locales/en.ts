// English is the source. si.ts and ta.ts must have exactly the same shape (TypeScript checks it).
// Flavour names, Sunstar and Jannah Marketing stay in Latin letters everywhere, as printed on the label.
const en = {
  meta: {
    home: { title: 'Sunstar soda by Jannah Marketing | Sri Lankan soft drinks', desc: 'Sunstar is proper soda from Sainthamaruthu, Sri Lanka. Orange, Cola, Lemon Up, Cream Soda and Nesta in 250ml, 750ml and 1.5L, by Jannah Marketing (Pvt) Ltd.' },
    about: { title: 'Our story | Sunstar by Jannah Marketing', desc: 'Jannah Marketing (Pvt) Ltd started in Sainthamaruthu in 2023 with one goal: make a soda people actually love. Read how Sunstar spread across Sri Lanka.' },
    contact: { title: 'Contact Sunstar | Jannah Marketing, Sainthamaruthu', desc: 'Call 077 907 7134, send a WhatsApp or write to Jannah Marketing in Sainthamaruthu, Sri Lanka. Questions, feedback and big orders welcome.' },
    distributors: { title: 'Become a soft drink distributor in Sri Lanka | Sunstar', desc: 'Become a Sunstar soft drink distributor in your district. Five flavours, three bottle sizes. Send the short form or WhatsApp 077 907 7134.' },
  },
  nav: {
    home: 'Home', about: 'About', contact: 'Contact', distributor: 'Become a distributor',
    main: 'Main', open: 'Open menu', close: 'Close menu', language: 'Language',
  },
  tagline: ['Feel', 'the', 'fizz.'],
  hero: { text: 'Sunstar is proper soda from Sainthamaruthu, poured all over Sri Lanka.', cta: 'Meet the flavours' },
  flavours: {
    label: 'Sunstar flavours', choose: 'Choose a flavour', sizes: 'Pack sizes', jump: 'Jump to a flavour',
    orange: { line: 'Sweet up front. Tangy right after.', blurb: 'Bright, loud and best served so cold it hurts a little.', about: 'Sunstar Orange starts sweet and finishes tangy, with plenty of bubbles in between. Chill it well and open it when everyone is at the table. It is the easy choice for birthday parties, beach trips and long bus rides.', pick: 'Orange. Obviously.' },
    cola: { line: 'Dark, bold, fizzy to the last sip.', blurb: 'Goes with kottu, goes with cricket, goes with doing nothing at all.', about: 'Sunstar Cola is dark and bold, and it keeps its fizz to the last sip. Pour it over ice next to a plate of kottu, or keep a big bottle in the fridge for match day.', pick: 'Cola. No contest.' },
    'lemon-up': { line: 'Clear, sharp, wide awake.', blurb: 'A clean squeeze of lemon for the hottest part of the day.', about: 'Sunstar Lemon Up is clear, sharp and light. It is the one to reach for at midday, when the sun is high and nothing else will do. Serve it very cold, with a slice of lime if you have one.', pick: 'Lemon Up. Sharp choice.' },
    'cream-soda': { line: 'Creamy, golden, just how you remember it.', blurb: 'One sip and you are ten years old again, sitting on the front step.', about: 'Sunstar Cream Soda is smooth, golden and sweet, the taste many of us grew up with. Drink it cold from the bottle, or drop in a scoop of vanilla ice cream and watch it foam.', pick: 'Cream Soda. Always.' },
    nesta: { line: 'Blackcurrant. Ice cold. Gone too soon.', blurb: 'Deep and fruity. Pour it over ice, then try to make it last.', about: 'Sunstar Nesta is our blackcurrant soda: deep, fruity and full of colour. Pour it over a tall glass of ice, and get a second bottle, because the first one never lasts.', pick: 'Nesta. Good taste.' },
  },
  flavourPage: {
    title: (n: string) => `Sunstar ${n}: taste and sizes | Sri Lankan soda`,
    desc: (n: string, line: string) => `${line} Sunstar ${n} soda comes in 250ml, 750ml and 1.5L bottles.`,
    aboutTitle: (n: string) => `What is Sunstar ${n} like?`,
    sizesTitle: 'Pick your size.',
    uses: { '250ml': 'One for you', '750ml': 'One to share', '1.5L': 'One for the table' },
    othersTitle: 'Try another one.',
    see: (n: string) => `Meet ${n}`,
  },
  distPage: {
    title: 'Become a Sunstar distributor.',
    intro: 'We are looking for soft drink distributors across Sri Lanka. If you know the roads and the shops in your district, we want to hear from you.',
    asksTitle: 'Good to know',
    asks: [
      { q: 'Who can apply?', a: 'People who already distribute, people who own a shop, and people who are just starting. Tell us which one is you in the form.' },
      { q: 'What will I sell?', a: 'Five Sunstar flavours: Orange, Cola, Lemon Up, Cream Soda and Nesta. Each comes in 250ml, 750ml and 1.5L bottles.' },
      { q: 'Which areas can I apply for?', a: 'Any of the 25 districts in Sri Lanka. Tap yours on the map, or choose it from the list.' },
      { q: 'What happens after I apply?', a: 'We call you to talk about your area, your shops and your vehicle. Then we agree the flavours, the sizes and the first load together.' },
      { q: 'Can I ask something first?', a: 'Of course. Call us or send a WhatsApp to 077 907 7134.' },
    ],
  },
  notFound: { title: 'Nothing in this bottle.', text: 'This page does not exist, or it has moved. The cold ones are this way.' },
  fizz: { words: ['Crack.', 'Hiss.', 'Ahhh.'], note: 'The best three seconds of any hot afternoon.' },
  island: {
    steps: [
      { title: 'It starts in Sainthamaruthu.', text: 'Jannah Marketing opens its doors in a small town on the east coast, with one idea: make the perfect soda.' },
      { title: 'The east gets the first sip.', text: 'Sunstar launches, and the Eastern Province is first to taste it.' },
      { title: 'Then the whole island.', text: 'From Jaffna down to Matara, Sunstar hits the road and spreads across Sri Lanka.' },
    ],
    cta: 'Read our story',
    map: 'Map of Sri Lanka showing Sunstar spreading from Sainthamaruthu to the whole island',
  },
  lineup: { ask: 'Which one’s yours?' },
  dist: {
    title: 'Drive Sunstar in your district.',
    intro: 'Know your roads? Know your shops? Become a Sunstar distributor and bring all five flavours to your area.',
    steps: [
      { title: 'Send the form', text: 'Pick your district and tell us how to reach you.' },
      { title: 'We call you', text: 'We talk about your area, your shops and your vehicle.' },
      { title: 'Start your route', text: 'We agree the flavours, the sizes and the first load together.' },
    ],
    tap: 'Tap your district',
    picked: (d: string) => `${d}. Good choice.`,
    formTitle: 'Apply to distribute',
    name: 'Your name', phone: 'Phone number', business: 'Business name (optional)', district: 'District', choose: 'Choose a district',
    kind: 'Which one is you?',
    kinds: { distributor: 'I already distribute', shop: 'I own a shop', fresh: 'I’m starting new' },
    note: 'Anything else? (optional)', notePlaceholder: 'Your vehicle, the towns you cover, your questions',
    send: 'Send application', whatsapp: 'Send on WhatsApp instead',
    doneTitle: 'Got it. Thank you!', doneText: 'Your application is with us. We will call you on the number you gave.',
  },
  form: {
    sending: 'Sending…', error: 'That didn’t send. Check your connection and try again, or call 077 907 7134.', again: 'Send another',
  },
  contact: {
    title: 'Say hello.',
    intro: 'A question, some feedback or a big order: call us, send a WhatsApp, or write below.',
    call: 'Call', whatsapp: 'WhatsApp', email: 'Email', visit: 'Visit', hours: 'Open',
    chat: 'Start a chat', address: 'B293 Boliverian Village, Sainthamaruthu', directions: 'Get directions',
    weekdays: 'Monday to Friday, 9 am to 6 pm', saturday: 'Saturday, 9 am to 2 pm',
    formTitle: 'Write to us', name: 'Your name', emailField: 'Your email', topic: 'What is it about?',
    topics: { general: 'A question', order: 'An order', support: 'A problem', feedback: 'Feedback' },
    message: 'Your message', send: 'Send message',
    doneTitle: 'Message sent.', doneText: 'Thank you for writing. We will reply to your email.',
    map: 'Map of Sainthamaruthu',
  },
  about: {
    title: 'We’re here for the fizz.',
    intro: 'Jannah Marketing (Pvt) Ltd makes Sunstar in five flavours, from a small town on Sri Lanka’s east coast.',
    story: 'We started with one simple goal: make a soda people actually love. Our neighbours in Sainthamaruthu tasted it first. Then the east coast. Now it’s on its way to every corner of Sri Lanka.',
    years: [
      { year: '2023', title: 'We open our doors', text: 'Jannah Marketing starts in Sainthamaruthu, with a plan to create the perfect soda.' },
      { year: '2024', title: 'Sunstar arrives', text: 'Our first flavours go on sale in the Eastern Province.' },
      { year: '2025', title: 'Out on the road', text: 'Sunstar travels beyond the east and into provinces across the island.' },
      { year: '2026', title: 'In more fridges', text: 'More homes, more shops and more hot afternoons with something cold to open.' },
    ],
    valuesTitle: 'What we care about',
    values: [
      { title: 'Taste first', text: 'If we wouldn’t finish the bottle ourselves, it doesn’t go out.' },
      { title: 'Plenty of fizz', text: 'Highly carbonated, so the last sip still has a kick.' },
      { title: 'Our community', text: 'Soda is for sharing. We make it for weddings, matches and front steps.' },
      { title: 'New ideas', text: 'We keep trying flavours until one surprises us.' },
    ],
    endTitle: 'Now taste it.',
  },
  footer: {
    flavours: 'Flavours', explore: 'Explore', talk: 'Talk to us', language: 'Language', privacy: 'Privacy', terms: 'Terms', by: 'Built by', top: 'Back to top',
  },
  districts: {
    ampara: 'Ampara', anuradhapura: 'Anuradhapura', badulla: 'Badulla', batticaloa: 'Batticaloa', colombo: 'Colombo',
    galle: 'Galle', gampaha: 'Gampaha', hambantota: 'Hambantota', jaffna: 'Jaffna', kalutara: 'Kalutara',
    kandy: 'Kandy', kegalle: 'Kegalle', kilinochchi: 'Kilinochchi', kurunegala: 'Kurunegala', mannar: 'Mannar',
    matale: 'Matale', matara: 'Matara', moneragala: 'Moneragala', mullaitivu: 'Mullaitivu', 'nuwara-eliya': 'Nuwara Eliya',
    polonnaruwa: 'Polonnaruwa', puttalam: 'Puttalam', ratnapura: 'Ratnapura', trincomalee: 'Trincomalee', vavuniya: 'Vavuniya',
  },
};

export type Dict = typeof en;
export type DistrictId = keyof Dict['districts'];
export default en;
