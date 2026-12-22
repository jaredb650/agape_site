import { asset } from "@/lib/asset";

type EventItem = {
  title: string;
  date: string; // display string, e.g. "Jul 02, 2026"
  dateISO: string; // machine-readable, e.g. "2026-07-02" — drives auto-hiding
  hideAfterISO?: string; // final night of a multi-day event
  venue: string;
  image: string;
  ticketArt?: {objectPosition:string;transform?:string};
  ticketUrl: string;
  ctaLabel?: string;
};

const newYorkClock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", hourCycle: "h23",
});

// Before 4 a.m. in New York it's still the previous show's night. Use the
// local clock first, since subtracting four hours fails on DST weekends.
export function nyShowDate(now = Date.now()): string {
  const { year, month, day, hour } = Object.fromEntries(
    newYorkClock.formatToParts(now).map(({ type, value }) => [type, Number(value)])
  );
  const night = Date.UTC(year, month - 1, hour < 4 ? day - 1 : day);
  return new Date(night).toISOString().slice(0, 10);
}

export function isEventVisible(event: EventItem, showDate: string): boolean {
  return showDate <= (event.hideAfterISO ?? event.dateISO);
}

export const events: EventItem[] = [
  {
    title: "Refuge: 2HOT2PLAY, Cleopard2000, Andrés Garcil, Bella Hex, Elivvate",
    date: "Dec 18, 2026",
    dateISO: "2026-12-18",
    venue: "366 Ten Eyck, BKLYN NY",
    image: asset("/images/events/refuge-dec-18.jpg"),
    ticketArt: {objectPosition:"center 96%",transform:"translateX(-16%) scale(1.39)"},
    ticketUrl: "https://www.eventbrite.com/e/refuge-friday-agape-w-cleopard2000-2hot2play-andres-garcil-bella-hex-tickets-2004626393506",
  },
  {
    title: "DJ RUSH — DEAS, Henry Chow",
    date: "Jan 15, 2027",
    dateISO: "2027-01-15",
    venue: "Refuge — 366 Ten Eyck, BKLYN NY",
    image: asset("/images/events/refuge-jan-15.jpg"),
    ticketArt: {objectPosition:"center top",transform:"translateY(16%) scale(1.32)"},
    ticketUrl: "https://www.eventbrite.com/e/refuge-friday-agape-w-dj-rush-deas-henry-chow-tickets-2006362472164",
  },
  {
    title: "FUTURE.666 — All Night Long",
    date: "Jan 30, 2027",
    dateISO: "2027-01-30",
    venue: "Warehouse Location — Brooklyn, NY",
    image: asset("/images/events/future666.jpg"),
    ticketArt: {objectPosition:"center 13%"},
    ticketUrl: "https://posh.vip/e/gap-presents-future666-all-night-long",
  },
  {
    title: "AIDEN — All Night Long",
    date: "Apr 10, 2027",
    dateISO: "2027-04-10",
    venue: "99 Scott Ave, Brooklyn",
    image: asset("/images/events/aiden-apr-10.jpg"),
    ticketArt: {objectPosition:"center top"},
    ticketUrl: "https://posh.vip/e/gap-presents-aiden-all-night-long?u=andresdazs230&_t=mxtmcktf&os=ios&src=event_page",
  },
];

export const archive: EventItem[] = [
  {
    title: "Halloween Night: Vendex — Extended Set (4 Hours) + Support",
    date: "Oct 23, 2026",
    dateISO: "2026-10-23",
    venue: "255 Randolph St, Brooklyn",
    image: asset("/images/events/vendex.jpg"),
    ticketUrl: "https://posh.vip/e/halloween-night-vendex-extended-set",
  },
  {
    title: "Ueberrest + Shoki287 + Johnny O",
    date: "Nov 14, 2026",
    dateISO: "2026-11-14",
    venue: "255 Randolph St, Brooklyn",
    image: asset("/images/events/ueberrest-shoki287.jpg"),
    ticketUrl: "https://posh.vip/e/agap-presents-ueberrest-shoki287",
  },
  {
    title: "Mija Invites: MRD + Flash Gea + Slowdancexo",
    date: "Nov 27, 2026",
    dateISO: "2026-11-27",
    venue: "70 Scott Ave, Brooklyn",
    image: asset("/images/events/mija-invites.jpg"),
    ticketUrl: "https://posh.vip/e/agap-presents-mija-invites",
  },
  {
    title: "Art Basel — Domicile x ÄGAPĒ: Elli Acula + Marrøn ft. Elias Garcia, Junkfile",
    date: "Dec 03, 2026",
    dateISO: "2026-12-03",
    venue: "2900 NW 7th Ave, Miami",
    image: asset("/images/events/art-basel-domicile.jpg"),
    ticketUrl: "https://posh.vip/e/domicile-x-gap-present-basel-week-opening-party-marrn-elli-acula-elias-garcia-junkfile",
  },
  {
    title: "Serafina — All Night Long",
    date: "Dec 05, 2026",
    dateISO: "2026-12-05",
    venue: "TBA — Brooklyn, NY",
    image: asset("/images/events/serafina.webp"),
    ticketUrl: "https://posh.vip/e/agap-presents-serafina-all-night-long",
  },
];

const RESIDENTS = [
  {
    name: "@nimal",
    role: "Resident DJ",
    image: asset("/images/residents/animal-placeholder.webp"),
    bio: "@nimal, (pronounced 'animal'), is an American trance music producer making noise in New York's underground techno scene. Inspired by industrial EBM and 80's new wave as well as drawing influence from his background in the genre of gothic synthwave, his retro production style puts a unique spin on the trance genre and gives his work an instantly recognizable blend of nostalgia, aggression, and emotional introspection. As a resident artist for the techno event platform, ÄGAPĒ, @nimal has performed numerous supporting sets for DJs such as Somewhen, Rouge, VCL, and Afem Syko. He continues to captivate ravers with his candid and engaging presence behind the decks.",
  },
  {
    name: "Diossa",
    role: "Resident DJ",
    image: asset("/images/residents/diossa.webp"),
    bioPosition: "38% 40%",
    bio: "DIOSSA is a Colombian-born, New York City\u2013based techno DJ and producer operating at the intersection of groove, hypnosis, and velocity. As a new resident of ÄGAPĒ, she represents the next wave of artists shaping the city's underground with discipline, clarity of vision, and uncompromising energy. Her sound is fast, driving, and immersive, built on hypnotic loops, layered percussion, and textured atmospheres that balance physical impact with mental focus. DIOSSA constructs her sets as continuous journeys, locking dance floors into a trance state while maintaining relentless forward motion. With roots in Colombia's underground and a growing international presence, she has performed at Baum Festival, H\u00F6r Berlin, ADE, Elements Music & Arts Festival, and clubs across the US, Europe, and South America. She has shared lineups with Vladimir Dubyshkin, Chl\u00E4r, Anetha, and Lacchesi, while her H\u00F6r Berlin set has surpassed 93,000 streams. As a producer, DIOSSA is building a distinct sonic identity. Her debut EP Oberon on Infrablack Records reached the Top 20 on Beatport's Hypnotic Techno chart, followed by releases on Therefore Records. She now launches Obsidia Records, a platform dedicated to bold, rhythm-driven techno rooted in introspection and impact.",
  },
  {
    name: "Johannes Schuster",
    role: "Resident DJ",
    image: asset("/images/residents/johannes-schuster.webp"),
    bio: "Johannes Schuster is a standout force in electronic music, a pioneer in the current hard dance wave, and a key part of ÄGAPĒ as an ÄGAPĒ resident. Also a resident at respected German brand Unreal, Johannes has built a reputation through high-impact sets that blend dark grooves, acid, and driving energy.\n\nWith releases on labels including Green Fetish, Soma, NineTimesNine, Varnox, RND Records, and Märked, he continues to push his sound while bringing his signature intensity to dancefloors worldwide.",
  },
  {
    name: "Flash Gea",
    role: "Resident DJ",
    image: asset("/images/residents/flash-gea.jpg"),
    bio: "Flash Gea (pronounced jēa) is NYC's favorite up-and-coming DJ and techno producer.\n\nBorn and raised in the Bronx, Flash is a fresh face who can be found spinning at raves all around America, or on TikTok and Instagram as @flash.gea, where his videos and music have received 100+ million views and been recognized and co-signed by the likes of Sara Landry, 240 KMH, MIJA, MCR-T, and many more.\n\nAs a music producer, Flash is known for his bouncy techno sound that combines elements of techno, acid, Latin percussion, and his staple “sassy” vocals.\n\nHis breakout year came in 2025, with two songs passing a million streams, a collaboration with renowned techno artist JSTJR, and his first international raves (ADE, F2F, and more). Now in 2026 he has a 2 million+ stream release on the major label Tomorrowland and is on his first domestic US tour, playing legendary venues like the Hollywood Palladium in Los Angeles, Ramova Theatre in Chicago, and The Ave Live in Philadelphia, plus direct support for the 240 KMH group at their NYC Face2Face show with ÄGAPĒ. Flash has his eyes set on taking the techno scene even more by storm through the rest of this year.",
  },
  {
    name: "Junkfile",
    role: "Founder / DJ",
    image: asset("/images/residents/junkfile.webp"),
    bioPosition: "center 10%",
    bio: "Junkfile moved to NYC five years ago, where he launched his career as a DJ, producer, and promoter. He is the founder of ÄGAPĒ and ÄGAPĒ Records, playing a key role in shaping the city's current techno landscape. He has performed at some of NYC's most respected venues, including H0L0, Elsewhere, Bossa Nova Civic Club, and 99 Scott, building a reputation for driving, groove-focused sets. Sharing stages with artists like Grace Dahl, SHDW, Vladimir Dubyshkin, Hadone, and others, Junkfile continues to establish himself as a consistent presence in the scene. In early 2026, he released on BCCO, marking a strong step forward in his production career. Alongside previous releases on So-Tight Records and ongoing output through his own Brooklyn-based label, his sound continues to evolve with a clear focus on high-energy, forward-leaning techno.",
  },
];

export const artists = [RESIDENTS[1], RESIDENTS[2], RESIDENTS[3], RESIDENTS[0], RESIDENTS[4]];
