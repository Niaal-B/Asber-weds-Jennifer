// All invitation content lives here. Edit this file to reuse the design.

export type Contact = { display: string; tel: string; whatsapp: string };

const venueName = 'Parappan Square International Convention Centre';
const venueAddress = 'Parapan Square Road, NH 66, Venniyur, Malappuram, Kerala 676508';

export const wedding = {
  siteUrl: 'https://asber-jennifer.vercel.app/',
  title: 'Asber & Jennifer — Wedding Invitation',
  description:
    'You are cordially invited to the wedding of Asber & Jennifer on Saturday, 2 January 2027 at 11:30 AM, Parappan Square International Convention Centre, Venniyur, Malappuram.',
  ogDescription:
    'Saturday, 2 January 2027 · 11:30 AM · Parappan Square International Convention Centre, Venniyur, Malappuram',

  groom: 'Asber',
  bride: 'Jennifer',

  // 2 January 2027, 11:30 AM India Standard Time (UTC+05:30)
  eventISO: '2027-01-02T11:30:00+05:30',
  dateISO: '2027-01-02',
  dateLong: 'Saturday, 2 January 2027',
  dateShort: '2 January 2027',
  weekday: 'Saturday',
  time: '11:30 AM',

  music: '/assets/wedding-music.mp3',

  invitation: {
    bismillah: 'In the name of Allah, the Most Gracious, the Most Merciful.',
    hostParents: ['Dr. Mohammed Saleem K.', 'Dr. Fathimathul Zohara K.'] as const,
    wording:
      'Together with our family, we cordially invite you to celebrate the wedding of our beloved son.',
    brideParents: ['Mr. Abdul Majeed Kanhirandy', 'Mrs. Saira Aboobacker'] as const,
    ceremony: 'Nikah Ceremony',
    venueLine1: `${venueName},`,
    venueLine2: 'Parapan Square Road, NH 66, Venniyur, Malappuram, Kerala – 676508.',
  },

  venue: {
    name: venueName,
    addressLines: ['Parapan Square Road, NH 66, Venniyur,', 'Malappuram, Kerala – 676508'],
    // Leave empty to use a search link built from the venue name + address.
    mapsUrl: '',
    mapsQuery: `${venueName}, ${venueAddress}`,
  },

  blessing: {
    quote: 'May Allah bless you, and bless your union, and bring you together in goodness.',
    lead: 'With Duas, Love & Blessings',
    names: 'Safa, Adam, Moideen and the Entire Family',
  },

  contacts: [
    { display: '+91 98461 00134', tel: '+919846100134', whatsapp: '919846100134' },
  ] satisfies Contact[],

  // RSVP is disabled on the reference site. Set a URL to show the RSVP button.
  rsvpUrl: '',

  credit: { name: 'niaal._', url: 'https://www.instagram.com/niaal._/' },
};

export const mapsHref =
  wedding.venue.mapsUrl ||
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(wedding.venue.mapsQuery);
