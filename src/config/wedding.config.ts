export type Localized = { ta: string; en: string }
export type WeddingEvent = {
  id: string
  title: Localized
  venue: Localized
  location: Localized
  start: string
  end: string
  mapsUrl: string
  image: string
  imageAlt: Localized
}
export const wedding = {
  groom: {
    name: { en: 'R. Gowshik', ta: 'ரெ. கௌசிக்' },
    qualification: 'M.Sc., Ph.D. (Pursuing)',
    photo: '',
    parents: { ta: '', en: '' },
  },
  bride: {
    name: { en: 'R. Kalai Selvi', ta: 'இரா. கலைச்செல்வி' },
    qualification: 'M.A., B.Ed.',
    photo: '',
    parents: { ta: '', en: '' },
  },
  opening: {
    heading: 'The Wedding Invitation',
    connector: 'Weds',
    inscription: {
      title: 'திருமண அழைப்பிதழ்',
      groom: 'திருவளர்ச்செல்வன் ரெ. கௌசிக்',
      bride: 'திருவளர்ச்செல்வி இரா. கலைச்செல்வி',
    },
    revealedInscription: {
      lines: ['செம்புலப் பெயல்நீர் போல', 'அன்புடை நெஞ்சம் தாம் கலந்தனவே.'],
      source: 'குறுந்தொகை',
    },
  },
  title: { ta: 'அன்புடை நெஞ்சம் தாம் கலந்தனவே', en: 'A Lifetime of Love Begins' },
  monogram: { groom: 'G', bride: 'K' },
  heroLocation: { ta: 'திருச்சிராப்பள்ளி, தமிழ்நாடு', en: 'TIRUCHIRAPPALLI, TAMIL NADU' },
  date: '2027-02-12',
  start: '2027-02-12T04:00:00+05:30',
  timezone: 'Asia/Kolkata',
  familyDetails: { ta: '', en: '' },
  contact: { whatsapp: '' },
  events: [
    {
      id: 'ceremony',
      title: { ta: 'திருமணம்', en: 'Wedding Ceremony' },
      venue: { ta: 'வயலூர் முருகன் கோவில்', en: 'Vayalur Murugan Temple' },
      location: { ta: 'திருச்சிராப்பள்ளி, தமிழ்நாடு', en: 'Tiruchirappalli, Tamil Nadu' },
      start: '2027-02-12T04:00:00+05:30',
      end: '2027-02-12T06:00:00+05:30',
      mapsUrl: 'https://maps.app.goo.gl/cAY6J3yMAuRn9cvz6',
      image: '',
      imageAlt: { ta: 'வயலூர் முருகன் கோவில்', en: 'Vayalur Murugan Temple' },
    },
    {
      id: 'reception',
      title: { ta: 'வரவேற்பு', en: 'Wedding Reception' },
      venue: { ta: 'அருணா மஹால்', en: 'Aruna Mahal' },
      location: { ta: 'ஏகிரிமங்கலம், திருச்சி, தமிழ்நாடு', en: 'Aagirimangalam, Trichy, Tamil Nadu' },
      start: '2027-02-12T10:00:00+05:30',
      end: '2027-02-12T13:00:00+05:30',
      mapsUrl: 'https://maps.app.goo.gl/ccYncVTjqq9KG3Lo8',
      image: '',
      imageAlt: { ta: 'அருணா மஹால்', en: 'Aruna Mahal' },
    },
  ] satisfies WeddingEvent[],
  artwork: {
    landscape: 'images/cinematic/landscape.webp',
    landscapeMobile: 'images/cinematic/landscape-mobile.webp',
    groom: 'images/cinematic/groom-brown.webp',
    bride: 'images/cinematic/bride.webp',
    couple: 'images/cinematic/couple-brown.webp',
    opening: 'images/cinematic/opening.webp',
    openingMobile: 'images/cinematic/opening-mobile.webp',
    manuscript: 'images/cinematic/olaichuvadi.webp',
    ceremony: 'images/cinematic/landscape.webp',
    reception: 'images/cinematic/opening.webp',
  },
  media: {
    video: '',
    videoPoster: '',
    music: 'audio/kettimelam-invitation.mp3',
    // The opening cue plays once; subsequent loops start at the instrumental.
    musicLoopStart: 2.3,
    musicVolume: 0.2,
    openingVolume: 0.4,
    gallery: [] as { src: string; alt: Localized }[],
    invitationCard: '',
  },
  sharing: {
    url: 'https://kowshik30.github.io/invitation/',
    title: 'R. Gowshik & R. Kalai Selvi',
    description:
      'Wedding Invitation · 12 February 2027 · Tiruchirappalli, Tamil Nadu. We warmly invite you to celebrate with us.',
    previewImage: 'images/wedding-invitation-preview.jpg',
    previewAlt:
      'Anime-style Tamil bride and groom, R. Gowshik and R. Kalai Selvi — Wedding Invitation, 12 February 2027.',
  },
  rsvp: { enabled: false, googleFormUrl: '', appsScriptUrl: '' },
  wishes: { enabled: false, appsScriptUrl: '', moderationEnabled: true },
  features: {
    opening: true,
    invitation: true,
    couple: false,
    events: true,
    countdown: true,
    film: true,
    gallery: true,
    sharing: true,
    location: true,
    music: true,
    wishes: true,
  },
}
