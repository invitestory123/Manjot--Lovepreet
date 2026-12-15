import floral from "@/assets/floral-spray.png";
import coupleIllustration from "@/assets/couple-arch-backview.jpg";
import { PetalTap } from "./PetalTap";
import { couple } from "@/lib/wedding";

export function Hero() {
  return (
    <PetalTap>
      <header className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden paper px-6 pb-12 pt-10 text-center">
        <img
          src={floral}
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          className="pointer-events-none absolute -left-12 top-4 w-36 opacity-75 animate-float-soft"
        />
        <img
          src={floral}
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          className="pointer-events-none absolute -right-12 top-16 w-36 -scale-x-100 opacity-65 animate-float-soft"
          style={{ animationDelay: "1.4s" }}
        />

        <div className="relative z-10 w-full max-w-sm">
          <p className="text-[0.62rem] uppercase tracking-airy text-muted-foreground animate-ink">
            ੴ · Waheguru Ji Ka Khalsa
          </p>

          <div className="relative mx-auto mt-6 w-[80%] max-w-[290px] animate-bloom">
            <div className="overflow-hidden rounded-t-[999px] rounded-b-md border border-primary/35 bg-card p-2 shadow-[0_22px_44px_-22px_rgba(92,80,68,0.32)]">
              <div className="overflow-hidden rounded-t-[999px] rounded-b-sm">
                <img
                  src={coupleIllustration}
                  alt={`Watercolor back-view illustration of ${couple.groom} and ${couple.bride} under a floral wedding arch`}
                  width={1080}
                  height={1440}
                  className="aspect-[3/4] w-full object-cover object-center"
                />
              </div>
            </div>
            <img
              src={floral}
              alt=""
              aria-hidden="true"
              width={1024}
              height={1024}
              className="pointer-events-none -bottom-8 -right-8 absolute w-24 opacity-85"
            />
          </div>
        </div>

        <div className="relative z-10 mt-8 flex flex-col items-center">
          <p
            className="script text-lg text-primary animate-ink"
            style={{ animationDelay: "0.35s" }}
          >
            With the blessings of our families
          </p>
          <h1
            className="mt-3 font-display text-[2.75rem] leading-[1.04] text-foreground sm:text-[3.1rem] animate-ink"
            style={{ animationDelay: "0.65s" }}
          >
            {couple.groom}
            <span className="script mx-2 block text-2xl text-primary">&amp;</span>
            {couple.bride}
          </h1>
          <p
            className="mt-5 text-[0.68rem] uppercase tracking-airy text-muted-foreground animate-ink"
            style={{ animationDelay: "0.95s" }}
          >
            {couple.dateLabel}
          </p>
          <p
            className="mt-2 text-[0.66rem] uppercase tracking-airy text-muted-foreground animate-ink"
            style={{ animationDelay: "1.1s" }}
          >
            {couple.cityLabel}
          </p>
        </div>
      </header>
    </PetalTap>
  );
}
