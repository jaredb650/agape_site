export const festival = {
  end: Date.parse("2027-02-21T12:00:00-05:00"),
  flyer: "/images/events/winter-festival-2027.webp",
  tickets: "https://dice.fm/partner/tickets/event/6dyng3-gap-winter-festival-19th-feb-industry-city-new-york-city-tickets",
  info: "https://agape-festival.com/",
};
export const records = "https://soundcloud.com/agape-513401947";

export const sections = {
  events: "Upcoming events", about: "About", residents: "Residents",
  videos: "Recorded sets", gallery: "Gallery", manifesto: "Manifesto",
  contact: "Contact", music: "Music", news: "News", privacy: "Privacy Policy", terms: "Terms of Service",
};
export type Section = keyof typeof sections;
export const navigation = ["events", "about", "residents", "videos", "gallery", "manifesto", "contact"] as const;
export const listings = "https://posh.vip/g/agape";
export const instagram = "https://instagram.com/agapemusic.us";
