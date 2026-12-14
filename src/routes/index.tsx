import { createFileRoute } from "@tanstack/react-router";
import { MapPin, PlayCircle, CalendarPlus } from "lucide-react";
import { Hero } from "@/components/wedding/Hero";
import { Countdown } from "@/components/wedding/Countdown";
import { Reveal } from "@/components/wedding/Section";
import { SectionTitle } from "@/components/wedding/Ornaments";
import { WishLantern } from "@/components/wedding/WishLantern";
import { WeddingFooter } from "@/components/wedding/WeddingFooter";
import { InvitationOpener } from "@/components/wedding/InvitationOpener";
import { couple, events, residenceVenue, weddingVenue, downloadICS } from "@/lib/wedding";
import { useParallax } from "@/hooks/use-reveal";
import floral from "@/assets/floral-spray.png";
import floralDivider from "@/assets/bougainvillea-divider.png";
import coupleMountain from "@/assets/couple-mountain.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Manjot Singh & Lovepreet Kaur | Wedding Invitation, 5 March 2027" },
      {
        name: "description",
        content:
          "Join Manjot Singh & Lovepreet Kaur in Ludhiana for Path Bhog, Mehandi, Haldi, Jaago & Anand Karaj (1–5 March 2027) at Family Residence & Taj Resort.",
      },
      { property: "og:title", content: "Manjot Singh & Lovepreet Kaur | Wedding Invitation" },
      {
        property: "og:description",
        content:
          "Celebrations from 1–5 March 2027 in Ludhiana. View ceremony schedule, Taj Resort venue tour, maps and calendar invite.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

function Invitation() {
  const drift = useParallax(0.18);

  return (
    <main className="paper overflow-x-hidden">
      <InvitationOpener />
      <Hero />

      {/* Countdown */}
      <section className="mx-auto max-w-lg px-6 py-14">
        <Reveal>
          <p className="text-center text-[0.62rem] uppercase tracking-airy text-muted-foreground">
            Counting down to Anand Karaj
          </p>
          <div className="mt-6">
            <Countdown iso={couple.weddingISO} />
          </div>
        </Reveal>
      </section>

      {/* Invitation & Couple Moment */}
      <section className="relative mx-auto max-w-lg px-7 pb-16">
        <img
          src={floral}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1024}
          height={1024}
          className="pointer-events-none absolute -right-16 -top-6 w-40 opacity-40"
          style={{ transform: `translate3d(0, ${-drift * 0.4}px, 0)` }}
        />
        <Reveal>
          <SectionTitle overline="Our invitation" title="Together with blessings" />
          <p className="text-center font-display text-[1.18rem] leading-[1.85] text-foreground/90">
            With gratitude to Waheguru and the love of our families, we joyfully invite you to share
            in the prayers, laughter, music and sacred vows as we begin our life together.
          </p>
          <p className="mt-5 script text-center text-lg text-primary">{couple.tagline}</p>

          <figure className="card-soft mx-auto mt-8 max-w-xs overflow-hidden p-2.5">
            <img
              src={coupleMountain}
              alt={`${couple.groom} and ${couple.bride} smiling together in the mountains`}
              loading="lazy"
              width={1080}
              height={1440}
              className="aspect-[3/4] w-full rounded-[1px] object-cover object-center"
            />
            <figcaption className="pt-2.5 pb-1 text-center script text-sm text-primary">
              {couple.groomShort} &amp; {couple.brideShort}
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* Events */}
      <section className="relative mx-auto max-w-lg px-6 pb-16">
        <img
          src={floralDivider}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={2172}
          height={724}
          className="pointer-events-none mx-auto mb-8 w-full max-w-md opacity-80"
        />
        <Reveal>
          <SectionTitle overline="1 – 5 March 2027" title="Celebrations" />
        </Reveal>
        <ul className="space-y-4">
          {events.map((ev, i) => {
            const isWeddingDay = ev.id === "anand-karaj";
            return (
              <li key={ev.id}>
                <Reveal delay={i * 60}>
                  <article
                    className={`card-soft press p-5 ${
                      isWeddingDay ? "border-primary/55 ring-1 ring-primary/20" : ""
                    }`}
                  >
                    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3.5">
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border text-base ${
                          isWeddingDay
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-primary/30 text-primary"
                        }`}
                      >
                        {ev.glyph}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-2xl">{ev.name}</h3>
                          {isWeddingDay && (
                            <span className="text-[0.55rem] uppercase tracking-[0.22em] text-primary">
                              Wedding Day
                            </span>
                          )}
                        </div>
                        <p className="text-[0.62rem] uppercase tracking-airy text-muted-foreground">
                          {ev.dayLabel}, {ev.date} · {ev.time}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm font-medium text-foreground/85">{ev.venue}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{ev.address}</p>
                    <p className="mt-2 text-xs italic text-muted-foreground">{ev.note}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <Reveal>
        <WishLantern />
      </Reveal>

      {/* Venues */}
      <section className="mx-auto max-w-lg px-6 pb-16 pt-4">
        <Reveal>
          <SectionTitle overline="Find your way" title="The Venues" />

          <div className="space-y-5">
            {/* Wedding Day Venue: Taj Resort */}
            <div className="card-soft overflow-hidden">
              <div className="relative aspect-video w-full bg-secondary/60">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${weddingVenue.youtubeEmbedId}`}
                  title={`${weddingVenue.name} venue video`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="p-5">
                <p className="text-[0.6rem] uppercase tracking-airy text-primary">
                  Anand Karaj · 5 March 2027 · 11:00 AM
                </p>
                <h3 className="mt-1 font-display text-2xl">{weddingVenue.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{weddingVenue.address}</p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={weddingVenue.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="press flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-primary px-4 text-[0.65rem] uppercase tracking-[0.2em] text-primary-foreground"
                  >
                    <MapPin className="h-4 w-4 shrink-0" />
                    Google Maps
                  </a>
                  <a
                    href={weddingVenue.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="press flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-primary/45 bg-secondary px-4 text-[0.65rem] uppercase tracking-[0.2em] text-foreground"
                  >
                    <PlayCircle className="h-4 w-4 shrink-0" />
                    Watch Venue Video
                  </a>
                </div>
              </div>
            </div>

            {/* Pre-Wedding Celebrations Venue: Residence */}
            <div className="card-soft p-5">
              <p className="text-[0.6rem] uppercase tracking-airy text-primary">
                Path Bhog · Mehandi · Haldi · Jaago
              </p>
              <h3 className="mt-1 font-display text-2xl">{residenceVenue.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{residenceVenue.address}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Hosting Path Bhog (1 March) and Mehandi, Haldi &amp; Jaago (3 March).
              </p>
              <a
                href={residenceVenue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="press mt-5 flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-primary/45 bg-secondary px-5 text-[0.65rem] uppercase tracking-[0.2em] text-foreground"
              >
                <MapPin className="h-4 w-4 shrink-0" />
                Open Residence on Maps
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Calendar CTA in the thumb zone */}
      <section className="mx-auto max-w-lg px-6 pb-20">
        <Reveal>
          <div className="card-soft p-6 text-center">
            <p className="script text-lg text-primary">Save our date</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Add Path Bhog, Mehandi, Haldi, Jaago and Anand Karaj to your calendar in one tap.
            </p>
            <button
              type="button"
              onClick={downloadICS}
              className="press mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-sm border border-primary/45 bg-secondary text-[0.68rem] uppercase tracking-airy text-foreground"
            >
              <CalendarPlus className="h-4 w-4 shrink-0" />
              Add to Calendar
            </button>
          </div>
        </Reveal>
      </section>

      <WeddingFooter />
    </main>
  );
}
