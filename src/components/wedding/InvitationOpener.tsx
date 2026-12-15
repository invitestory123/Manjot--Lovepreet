import { useEffect, useState } from "react";
import { couple, triggerWeddingMusic } from "@/lib/wedding";
import lantern from "@/assets/watercolor-lantern.png";
import lanterns from "@/assets/lantern-constellation.png";

const SESSION_KEY = "manjot-lovepreet-vows-opened";

export function InvitationOpener() {
  const [visible, setVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const alreadyOpened = sessionStorage.getItem(SESSION_KEY) === "true";
    if (alreadyOpened) return;

    setVisible(true);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function openInvitation() {
    if (started) return;
    setStarted(true);
    triggerWeddingMusic();
    sessionStorage.setItem(SESSION_KEY, "true");
    window.setTimeout(() => setClosing(true), 520);
    window.setTimeout(() => {
      document.body.style.overflow = "";
      setVisible(false);
    }, 1850);
  }

  if (!visible) return null;

  return (
    <div
      className={`invitation-opener fixed inset-0 z-[100] overflow-hidden bg-[radial-gradient(circle_at_50%_38%,_#3d3326_0%,_#1e212b_58%,_#14161d_100%)] ${
        closing ? "is-closing" : ""
      }`}
      role="dialog"
      aria-label={`Open ${couple.groom} and ${couple.bride}'s wedding invitation`}
    >
      <img
        src={lanterns}
        alt=""
        aria-hidden="true"
        width={1024}
        height={1536}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-screen"
      />

      <button
        type="button"
        onClick={openInvitation}
        className="relative flex h-full w-full flex-col items-center justify-between px-6 py-16 text-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.34em] text-[#f4d8a1]/80">
          Wedding Invitation
        </span>

        <div className="relative flex flex-col items-center">
          <div
            className={`transition-all duration-1000 ease-out ${
              started ? "-translate-y-20 scale-110 opacity-0" : "translate-y-0 opacity-100"
            }`}
          >
            <img
              src={lantern}
              alt="Glowing paper lantern"
              width={1024}
              height={1536}
              className="lantern-breathe mx-auto w-44 sm:w-52 object-contain"
            />
          </div>
          <p className="mt-4 script text-2xl sm:text-3xl text-[#f4d8a1]">
            {couple.groomShort} &amp; {couple.brideShort}
          </p>
          <p className="mt-2 text-[0.66rem] uppercase tracking-[0.28em] text-white/75">
            5 March 2027 · Ludhiana
          </p>
        </div>

        <span className="border-b border-[#f4d8a1]/60 pb-1 text-[0.68rem] uppercase tracking-[0.26em] text-white/90">
          {started ? "Opening..." : "♪ Tap to open"}
        </span>
      </button>
    </div>
  );
}
