export const couple = {
  bride: "Lovepreet Kaur",
  groom: "Manjot Singh",
  brideShort: "Lovepreet",
  groomShort: "Manjot",
  tagline: "Two hearts, one lifelong journey",
  dateLabel: "Friday, 5 March 2027",
  cityLabel: "Gurudwara Sahib & Taj Resort · Ludhiana",
  weddingISO: "2027-03-05T11:00:00+05:30",
};

export type WeddingEvent = {
  id: string;
  name: string;
  glyph: string;
  dayLabel: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  note: string;
  isoStart: string;
  durationHours: number;
};

export const residenceVenue = {
  name: "Family Residence",
  address: "Village Phullanwal, PO Basant Avenue, Ludhiana",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Village+Phullanwal+Basant+Avenue+Ludhiana",
};

export const gurudwaraVenue = {
  name: "Gurudwara Sahib",
  address: "Anand Karaj · 5 March 2027 · 11:00 AM",
};

export const weddingVenue = {
  name: "Taj Resort",
  address: "Wedding Palace · Ludhiana",
  mapsUrl: "https://maps.app.goo.gl/k1SEsXmHy4597nBK6?g_st=iw",
};

export const weddingSong = {
  title: "Wedding Song",
  youtubeId: "nBBWEV40PGs",
  url: "https://youtu.be/nBBWEV40PGs?si=0i2e_wpz6WMM6U1p",
};

export const WEDDING_MUSIC_START_EVENT = "wedding-music-start";

export function triggerWeddingMusic() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(WEDDING_MUSIC_START_EVENT));
  }
}

export const events: WeddingEvent[] = [
  {
    id: "path-bhog",
    name: "Path Bhog",
    glyph: "ੴ",
    dayLabel: "Monday",
    date: "1 March 2027",
    time: "11:00 AM",
    venue: "At Residence",
    address: "Village Phullanwal, PO Basant Avenue, Ludhiana",
    note: "Seeking Waheguru's blessings as the wedding week begins.",
    isoStart: "2027-03-01T11:00:00+05:30",
    durationHours: 2,
  },
  {
    id: "mehandi",
    name: "Mehandi",
    glyph: "❁",
    dayLabel: "Wednesday",
    date: "3 March 2027",
    time: "9:00 AM",
    venue: "At Residence",
    address: "Village Phullanwal, PO Basant Avenue, Ludhiana",
    note: "Henna, folk songs and morning festivities at home.",
    isoStart: "2027-03-03T09:00:00+05:30",
    durationHours: 4,
  },
  {
    id: "haldi",
    name: "Haldi",
    glyph: "❋",
    dayLabel: "Wednesday",
    date: "3 March 2027",
    time: "5:00 PM",
    venue: "At Residence",
    address: "Village Phullanwal, PO Basant Avenue, Ludhiana",
    note: "Golden turmeric, marigold petals and warm family laughter.",
    isoStart: "2027-03-03T17:00:00+05:30",
    durationHours: 2,
  },
  {
    id: "jaago",
    name: "Jaago",
    glyph: "✧",
    dayLabel: "Wednesday",
    date: "3 March 2027",
    time: "7:00 PM",
    venue: "At Residence",
    address: "Village Phullanwal, PO Basant Avenue, Ludhiana",
    note: "Dhol, gidha and glowing lights late into the night.",
    isoStart: "2027-03-03T19:00:00+05:30",
    durationHours: 4,
  },
  {
    id: "anand-karaj",
    name: "Anand Karaj",
    glyph: "ੴ",
    dayLabel: "Friday",
    date: "5 March 2027",
    time: "11:00 AM",
    venue: "Gurudwara Sahib",
    address: "Sacred Lavan Ceremony",
    note: "Sacred Sikh wedding ceremony as two families unite in prayer.",
    isoStart: "2027-03-05T11:00:00+05:30",
    durationHours: 2,
  },
  {
    id: "wedding-day",
    name: "Wedding Celebration",
    glyph: "❖",
    dayLabel: "Friday",
    date: "5 March 2027",
    time: "Following Anand Karaj",
    venue: "Taj Resort",
    address: "Taj Resort · Ludhiana",
    note: "Join us at Taj Resort for wedding festivities, feast and blessings.",
    isoStart: "2027-03-05T13:00:00+05:30",
    durationHours: 4,
  },
];

function icsStamp(d: Date) {
  return `${d.toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`;
}

export function buildICS() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Manjot Singh & Lovepreet Kaur//Wedding//EN",
  ];
  for (const ev of events) {
    const start = new Date(ev.isoStart);
    const end = new Date(start.getTime() + ev.durationHours * 60 * 60 * 1000);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${ev.id}-manjot-lovepreet@wedding`,
      `DTSTAMP:${icsStamp(new Date())}`,
      `DTSTART:${icsStamp(start)}`,
      `DTEND:${icsStamp(end)}`,
      `SUMMARY:${ev.name} | ${couple.groom} & ${couple.bride}`,
      `LOCATION:${ev.venue}, ${ev.address}`,
      `DESCRIPTION:${ev.note}`,
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function downloadICS() {
  const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "manjot-lovepreet-wedding.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
