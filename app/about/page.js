"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ANIMATION HOOK — Intersection Observer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, ...options }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

/*
  NOTE: FadeUp / FadeDir / ScaleIn / AnimatedLine mein dynamic `delay` aur
  `inView` JS values hain isliye unka `transition` aur `opacity/transform`
  style prop mein rehna zaroori hai — Tailwind arbitrary values runtime
  JS variables support nahi karta.
*/

function FadeUp({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function FadeDir({ children, dir = "left", delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  const x = dir === "left" ? "-50px" : "50px";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : `translateX(${x})`,
        transition: `opacity 0.9s ease ${delay}s, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function ScaleIn({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "scale(1)" : "scale(0.88)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s cubic-bezier(0.34,1.56,0.64,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function AnimatedLine() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  return (
    <div
      ref={ref}
      className="absolute top-[8px] bottom-[8px] left-[106px] md:left-[187px] w-[2px] border-l-2 border-dashed border-gray-300 origin-top"
      style={{
        transform: inView ? "scaleY(1)" : "scaleY(0)",
        transition: "transform 1000ms cubic-bezier(0.22,1,0.36,1) 300ms",
      }}
    />
  );
}

/* HoverCard: transform aur boxShadow JS state se driven — style prop zaroori */
function HoverCard({ children, className = "" }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 40px rgba(39,130,40,0.18)" : "none",
        transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease",
      }}
    >
      {children}
    </div>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   TIMELINE DOT — hover JS se driven
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function TimelineDot() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="flex-shrink-0 w-4 h-4 rounded-full border-2 border-green-500 bg-white mt-1.5 z-10"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? "scale(1.5)" : "scale(1)",
        boxShadow: hovered ? "0 0 0 6px rgba(39,130,40,0.15)" : "none",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
    />
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PHARMACY IMAGE — hover zIndex + shadow JS se
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function PharmacyImg({ src, alt, className, defaultZIndex }) {
  const [hovered, setHovered] = useState(false);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? "scale(1.04)" : "scale(1)",
        zIndex: hovered ? 20 : defaultZIndex,
        boxShadow: hovered ? "0 20px 50px rgba(0,0,0,0.25)" : "none",
        transition: "transform 0.5s ease, box-shadow 0.5s ease",
      }}
    />
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   TEAM CARD — Aruna / Mahesh style
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const TeamCardOverflow = ({ name, surname, role, image, bio1, bio2, quotes = [] }) => {
  const [ref, inView] = useInView();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* ── MOBILE LAYOUT ── */
  if (isMobile) {
    return (
      <div className="mb-12">
        <div
          ref={ref}
          className="rounded-xl bg-[#D5F5E3] overflow-hidden"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.22,1,0.36,1) 0.1s",
          }}
        >
          {/* Photo */}
          <div className="relative w-full h-80 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={`${name} ${surname}`}
              className="w-full h-full object-cover object-[center_top] block"
            />
            {/* Name badge */}
            <div className="absolute bottom-4 left-4 bg-white px-4 py-2.5 rounded">
              <p className="text-xl text-black m-0 leading-tight">
                <strong>{name}</strong>{" "}
                <span className="font-light">{surname}</span>
              </p>
              <p className="text-xs text-[#278228] font-bold tracking-[0.15em] mt-0.5 mb-0">
                {role}
              </p>
            </div>
          </div>

          {/* Bio */}
          <div className="p-6">
            {bio1 && <p className="text-[15px] text-black leading-[1.7] m-0">{bio1}</p>}
            {bio2 && <p className="text-[15px] text-black leading-[1.7] mt-4">{bio2}</p>}
          </div>
        </div>

        {/* Quote cards */}
        {quotes.length > 0 && (
          <div className="flex flex-col gap-4 mt-5">
            {quotes.map((q, i) => (
              <FadeUp key={i} delay={0.1 + i * 0.15}>
                <HoverCard className="bg-gray-900 text-white rounded-xl p-6">
                  <p className="text-sm leading-relaxed">{q}</p>
                </HoverCard>
              </FadeUp>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* ── DESKTOP LAYOUT ── */
  return (
    <div className="mb-12">
      <div
        ref={ref}
        className="relative pt-20"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(40px)",
          transition: "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.22,1,0.36,1) 0.1s",
        }}
      >
        {/* 1. PHOTO */}
        <div
          className="absolute top-0 bottom-0 left-8 w-[280px] z-10 rounded-lg overflow-hidden"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(-40px)",
            transition: "opacity 0.9s ease 0.25s, transform 0.9s cubic-bezier(0.22,1,0.36,1) 0.25s",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={`${name} ${surname}`}
            className="w-full h-full object-cover object-top block transition-transform duration-500 ease-in hover:scale-[1.04]"
          />
        </div>

        {/* 2. GREEN CARD */}
        <div className="relative z-[5] rounded-xl bg-[#D5F5E3] overflow-visible">
          <div className="grid grid-cols-2">
            <div className="p-8 flex flex-col justify-end min-h-[430px]" />
            <div className="py-12 pr-8 pl-0 flex flex-col justify-center gap-4">
              <p className="text-[15px] text-black leading-[1.7] m-0">{bio1}</p>
              {bio2 && <p className="text-[15px] text-black leading-[1.7] m-0">{bio2}</p>}
            </div>
          </div>
        </div>

        {/* 3. WHITE NAME BOX */}
        <div className="absolute bottom-8 left-8 w-[215px] h-[85px] bg-white flex flex-col justify-center px-5 z-20">
          <p className="text-[26px] text-black m-0 leading-[1.2]">
            <strong>{name}</strong>{" "}
            <span className="font-light">{surname}</span>
          </p>
          <p className="text-[13px] text-[#278228] font-bold tracking-[0.15em] mt-1 mb-0">
            {role}
          </p>
        </div>
      </div>

      {/* Quote cards */}
      {quotes.length > 0 && (
        <div className="grid grid-cols-2 gap-4 mt-5">
          {quotes.map((q, i) => (
            <FadeUp key={i} delay={0.1 + i * 0.15}>
              <HoverCard className="bg-gray-900 text-white rounded-xl p-6 h-full">
                <p className="text-sm leading-relaxed">{q}</p>
              </HoverCard>
            </FadeUp>
          ))}
        </div>
      )}
    </div>
  );
};

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   TEAM CARD — Jaymil style
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
const TeamCardSide = ({ name, surname, role, image, bio1, bio2, infoCards = [] }) => (
  <div className="mb-16 last:mb-0">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
      <FadeDir dir="left" delay={0}>
        <div className="w-full">
          <div className="w-full aspect-square rounded-sm overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={`${name} ${surname}`}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-in-out hover:scale-[1.06]"
            />
          </div>
        </div>
      </FadeDir>

      <FadeDir dir="right" delay={0.1}>
        <div>
          <p className="text-2xl md:text-[28px] text-black mb-0.5">
            <span className="font-bold">{name}</span>{" "}
            <span className="font-light">{surname}</span>
          </p>
          <p className="text-[15px] text-[#278228] font-bold tracking-wide mb-5">{role}</p>
          {bio1 && <p className="text-[15px] text-black leading-relaxed mb-4">{bio1}</p>}
          {bio2 && <p className="text-[15px] text-black leading-relaxed mb-6">{bio2}</p>}
          {infoCards.length > 0 && (
            <div className="flex flex-col gap-3">
              {infoCards.map((card, i) => (
                <FadeUp key={i} delay={0.2 + i * 0.12}>
                  <HoverCard className="border border-[#278228] rounded-xl p-6 bg-white">
                    <p className="text-[15px] text-black leading-relaxed">{card}</p>
                  </HoverCard>
                </FadeUp>
              ))}
            </div>
          )}
        </div>
      </FadeDir>
    </div>
  </div>
);

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PARALLAX BANNER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
function ParallaxBanner({ src, alt, children, height = "md:h-[470px]" }) {
  const ref = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current || !imgRef.current) return;
      const rect = ref.current.getBoundingClientRect();
      const ratio = rect.top / window.innerHeight;
      imgRef.current.style.transform = `translateY(${ratio * 40}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={ref} className={`bg-[#3a3a3a] h-[200px] ${height} overflow-hidden relative`}>
      <div ref={imgRef} className="absolute inset-0 will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="w-full h-full object-cover opacity-20" />
      </div>
      {children}
    </div>
  );
}

function HeroTitle() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);
  return (
    <div className="h-[60px] md:h-[470px] flex items-center w-full px-6 md:px-12 absolute top-[120px] md:top-0 md:bg-black/70">
      <h1
        className="text-4xl md:text-[65px] text-white font-extralight"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 1s ease 0.3s, transform 1s cubic-bezier(0.22,1,0.36,1) 0.3s",
        }}
      >
        <span className="font-bold">About</span> Us
      </h1>
    </div>
  );
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MAIN PAGE COMPONENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
export default function AboutUsPage() {
  return (
    <div className="bg-white font-sans text-black">

      {/* ━━ PAGE TITLE ━━ */}
      <ParallaxBanner src="/images/about-main-banner.jpg" alt="About Us">
        <HeroTitle />
      </ParallaxBanner>

      {/* ━━ BUILT ON FAMILY VALUES ━━ */}
      <section className="bg-white px-6 md:px-16 lg:px-32 py-14 md:py-20">
        <div className="md:w-[780px] mx-auto">
          <FadeUp delay={0}>
            <h2 className="text-3xl md:text-5xl text-black mb-14 leading-snug font-light">
              Built On Family Values.<br />
              <span className="font-bold">Growing With Purpose.</span>
            </h2>
          </FadeUp>

          <div className="relative">
            <AnimatedLine />

            {[
              {
                year: "1987",
                sub: "The Beginning",
                paras: [
                  "Anna Pharmacy Group was founded in 1987, when Michael and Anna established a single community pharmacy with a simple belief: healthcare should be personal, accessible and rooted in trust.",
                  "From those early days, the pharmacy grew with the support of the local community - built not just on prescriptions dispensed, but on relationships formed across generations.",
                ],
              },
              {
                year: "2013",
                sub: "New Generation",
                paras: [
                  "In 2013, the next generation joined the business, bringing renewed clinical ambition and a structured vision for growth. What began as a single family pharmacy has evolved into a carefully built group of community pharmacies, united by shared standards, governance and long-term stewardship.",
                ],
              },
              { year: "Today", sub: null, today: true },
            ].map(({ year, sub, paras, today }, i) => (
              <FadeUp key={year} delay={i * 0.18}>
                <div className={`flex items-start ${i < 2 ? "mb-12" : ""}`}>
                  <div className="flex-shrink-0 text-left pr-2 md:w-[180px]">
                    <p className="text-2xl md:text-5xl text-black font-extralight w-[90px] md:w-full">
                      {year}
                    </p>
                    {sub && (
                      <p className="text-sm md:text-lg font-bold text-black tracking-wide mt-0.5 w-[90px] md:w-full">
                        {sub}
                      </p>
                    )}
                  </div>

                  <TimelineDot />

                  <div className="flex-1 pl-4 pt-0.5">
                    {paras && paras.map((p, j) => (
                      <p key={j} className={`text-sm text-black leading-relaxed ${j > 0 ? "mt-3" : ""}`}>
                        {p}
                      </p>
                    ))}
                    {today && (
                      <p className="text-sm text-black leading-relaxed">
                        We Remain <strong>Proudly Independent</strong><br />
                        And Intentionally Ambitious.
                      </p>
                    )}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ━━ OUR PHILOSOPHY ━━ */}
      <section className="px-6 md:px-16 lg:px-32 pb-0">
        <div className="md:w-[780px] mx-auto">
          <ScaleIn delay={0}>
            <div className="relative rounded-[15px] overflow-hidden h-56 md:h-[345px] bg-gray-700 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/philosophy-bg.jpg"
                alt="Our Philosophy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 bg-[#278228]/50" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 md:p-12">
                <FadeUp delay={0.3}>
                  <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">Our Philosophy</h2>
                </FadeUp>
                <FadeUp delay={0.5}>
                  <p className="text-white text-sm md:text-base max-w-xs md:max-w-lg mx-auto leading-relaxed text-center">
                    We believe community pharmacy is one of the most powerful yet underutilised assets within the NHS.
                  </p>
                </FadeUp>
              </div>
            </div>
          </ScaleIn>
        </div>
      </section>

      <section className="bg-white px-6 md:px-16 lg:px-32 py-14">
        <div className="md:w-[780px] mx-auto">
          <FadeUp delay={0}>
            <p className="text-center text-xl md:text-[22px] text-black font-bold mb-10">
              Our Approach Combines
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { img: "/images/users-icon.svg", label: "Strong family values and local accountability" },
              { img: "/images/ai-governance-lifecycle.svg", label: "Robust governance and regulatory excellence" },
              { img: "/images/clinic-medical.svg", label: "Breakthrough in social services and workforce development" },
            ].map((c, i) => (
              <FadeUp key={c.label} delay={i * 0.14}>
                <HoverCard className="flex flex-col items-center text-center gap-3 border border-[#E9E9E9] rounded-xl p-4 md:p-7 h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.label} className="w-12 h-12 object-contain" />
                  <p className="text-sm text-black leading-relaxed max-w-[200px]">{c.label}</p>
                </HoverCard>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.1}>
            <div className="bg-gray-900 text-white text-center py-7 px-6 rounded-lg">
              <p className="text-xl md:leading-9">
                We are not short-term operators. We build<br />
                <span className="text-[#278228] font-medium uppercase">SUSTAINABLE </span>
                <span className="font-bold">HEALTHCARE INFRASTRUCTURE.</span>
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ━━ ROOTED IN COMMUNITY ━━ */}
      <section className="bg-[#D5F5E3] px-6 md:px-16 lg:px-32 py-14 md:py-20">
        <div className="md:w-[780px] mx-auto">
          <FadeUp delay={0}>
            <h2 className="text-3xl md:text-5xl font-normal text-black leading-[40px] md:leading-[56px] mb-6">
              <span className="font-bold">Rooted</span> in Community,<br />
              Focused on the <span className="text-green-600 font-bold">Future</span>
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-10">
            <FadeDir dir="left" delay={0.1}>
              <p className="text-sm text-black leading-relaxed">
                Every branch remains locally grounded serving its own community with care, familiarity and professionalism.
              </p>
            </FadeDir>
            <FadeDir dir="right" delay={0.15}>
              <p className="text-sm text-black leading-relaxed">
                At the same time, we are building a modern pharmacy group designed to thrive in a changing healthcare landscape. We actively invest in:
              </p>
            </FadeDir>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {[
              {
                content: (
                  <>
                    <p className="text-3xl font-bold italic">NHS</p>
                    <p className="text-sm leading-relaxed">Expanded NHS<br />clinical services</p>
                  </>
                ),
              },
              {
                content: (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/Fi-Br-Doctor.svg" alt="" />
                    <p className="text-base leading-relaxed">Responsible private<br />service development</p>
                  </>
                ),
              },
              {
                content: (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/Leaderboard-Star.svg" alt="" />
                    <p className="text-base leading-relaxed">Workforce capability<br />and leadership</p>
                  </>
                ),
              },
            ].map((c, i) => (
              <FadeUp key={i} delay={i * 0.13}>
                <HoverCard className="bg-[#278228] text-white rounded-xl py-5 px-4 md:py-10 md:px-6 flex flex-col items-center text-center gap-3 h-full">
                  {c.content}
                </HoverCard>
              </FadeUp>
            ))}
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <FadeUp delay={0.1}>
              <HoverCard className="bg-[#278228] text-white rounded-xl py-5 px-4 md:py-10 md:px-6 flex flex-col items-center text-center gap-3 h-full lg:w-[340px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/Healthcare.svg" alt="" />
                <p className="text-base leading-relaxed">
                  Preventative healthcare and<br />long-term condition support
                </p>
              </HoverCard>
            </FadeUp>
            <FadeUp delay={0.2}>
              <div className="bg-gray-900 text-white rounded-xl py-5 px-4 md:py-10 md:px-6 flex flex-col items-center justify-center text-center h-full lg:w-[420px]">
                <p className="text-lg font-semibold leading-relaxed">
                  Community pharmacy is evolving.<br />
                  We intend to lead that evolution,<br />
                  not react to it.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ━━ RESPONSIBLE GROWTH ━━ */}
      <section className="bg-white px-6 md:px-16 lg:px-32 py-14 md:py-20">
        <div className="md:w-[780px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-start">
            <FadeDir dir="left" delay={0}>
              <div>
                <h2 className="text-3xl md:text-5xl font-normal text-black">Responsible</h2>
                <h2 className="text-3xl md:text-5xl font-bold text-[#278228] mb-4 md:mb-6">Growth</h2>
                <p className="text-sm md:text-[22px] font-semibold text-black mb-4 md:mb-8 leading-8">
                  Our growth has been <br className="hidden md:block" />deliberate and disciplined
                </p>
                <p className="text-sm md:text-xl text-black leading-relaxed mb-5">
                  We acquire and integrate pharmacies <br className="hidden md:block" />where we get:
                </p>
                <ul className="space-y-3.5 mb-8">
                  {[
                    "Strengthen clinical deliverables",
                    "Improve operational structure",
                    "Protect community access to healthcare",
                    "Provide continuity for patients and staff",
                  ].map((item, i) => (
                    <FadeUp key={item} delay={0.1 + i * 0.1}>
                      <li className="flex items-start gap-3 text-[15px] font-medium text-black">
                        <span className="flex items-center justify-center flex-shrink-0 w-[18px] h-[18px] mt-0.5 text-[12px] text-white bg-[#278228] rounded-full">
                          ✓
                        </span>
                        {item}
                      </li>
                    </FadeUp>
                  ))}
                </ul>
              </div>
            </FadeDir>

            <FadeDir dir="right" delay={0.15}>
              <div className="w-full md:h-[470px] overflow-hidden">
                <div className="relative w-full h-[470px]">
                  <PharmacyImg
                    src="/images/pharmacy1.webp"
                    alt="Pharmacy 1"
                    className="absolute top-0 left-0 w-full md:w-[55%] h-[48%] object-cover rounded-xl"
                    defaultZIndex={0}
                  />
                  <PharmacyImg
                    src="/images/pharmacy2.webp"
                    alt="Pharmacy 2"
                    className="absolute top-[20%] left-[25%] w-full md:w-[55%] h-[55%] object-cover rounded-xl shadow-lg"
                    defaultZIndex={10}
                  />
                  <PharmacyImg
                    src="/images/pharmacy3.webp"
                    alt="Pharmacy 3"
                    className="absolute bottom-0 left-0 w-full md:w-[55%] h-[48%] object-cover rounded-xl"
                    defaultZIndex={0}
                  />
                </div>
              </div>
            </FadeDir>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-start mt-8">
            <p className="text-[15px] text-black leading-relaxed">
              We embrace conversations with independent pharmacy owners considering succession, and will always proceed with a caring, forward-thinking process.
            </p>
            <p className="text-[15px] text-black leading-relaxed">
              Growth for us is not about scale alone. It&apos;s about building a reputation, and building that as a group.
            </p>
          </div>
        </div>
      </section>

      {/* ━━ OUR COMMITMENT ━━ */}
      <section className="px-6 md:px-16 lg:px-32 pb-0">
        <div className="md:w-[780px] mx-auto">
          <ScaleIn delay={0}>
            <div className="relative rounded-[15px] overflow-hidden h-56 md:h-[345px] text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/philosophy-bg.jpg"
                alt="Our Commitment"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 bg-[#278228]/50" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 md:p-12">
                <FadeUp delay={0.3}>
                  <h2 className="text-white text-3xl md:text-5xl font-bold mb-4">Our Commitment</h2>
                </FadeUp>
                <FadeUp delay={0.5}>
                  <p className="text-white text-sm md:text-base max-w-xs md:max-w-lg mx-auto leading-relaxed text-center">
                    Anna Pharmacy Group provides patient-centred pharmacy services going beyond dispensing to deliver genuine care.
                  </p>
                </FadeUp>
              </div>
            </div>
          </ScaleIn>
        </div>
      </section>

      <section className="bg-white px-6 md:px-16 lg:px-32 py-14">
        <div className="md:w-[780px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { img: "/images/Integrity.svg", label: "Integrity" },
              { img: "/images/Accountability.svg", label: "Accountability" },
              { img: "/images/Long-term-thinking.svg", label: "Long-term thinking" },
            ].map((c, i) => (
              <FadeUp key={c.label} delay={i * 0.14}>
                <HoverCard className="flex flex-col items-center text-center gap-3 border border-[#E9E9E9] rounded-xl p-4 md:p-7 h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.label} className="w-12 h-12 object-contain" />
                  <p className="text-sm text-black leading-relaxed max-w-[200px]">{c.label}</p>
                </HoverCard>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={0.1}>
            <div className="bg-black text-white text-center py-7 px-6 rounded-lg">
              <p className="text-[15px] tracking-wide leading-8">
                Anna Pharmacy Group exists to deliver high-quality community healthcare today - while{" "}
                <br className="hidden md:block" />
                building a stable, generational healthcare business for tomorrow.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ━━ LEADING THE WAY ━━ */}
      <section className="bg-white px-6 md:px-16 lg:px-32 py-5 md:py-10">
        <div className="md:w-[780px] mx-auto">
          <FadeUp delay={0}>
            <h2 className="text-3xl md:text-5xl font-light text-black mb-8 md:mb-14">
              <span className="font-bold">Leading</span>{" "}
              <span className="font-light">The Way</span>
            </h2>
          </FadeUp>

          <TeamCardSide
            name="Jaymil" surname="Patel" role="Director"
            image="/images/jaymil.webp"
            bio1="Jaymil Patel joined the family business in 2013 and now leads the strategic direction of Anna Pharmacy Group. Building on the foundations established in 1987, he has overseen its evolution into a structured, multi-site pharmacy group defined by strong governance, clinical ambition and long-term sustainability."
            bio2="Beyond the organisation, Jaymil plays an active role in shaping the future of community pharmacy."
            infoCards={[
              "He serves as Vice Chair of the South West London LPC and sits on the Surrey LPC, contributing to regional strategic discussions and representing the interests of frontline pharmacy contractors.",
              "His leadership is centred on responsible expansion, disciplined asset stewardship and strengthening the position of community pharmacy within modern primary care.",
              "He remains committed to preserving the values on which the business was built, while shaping a resilient healthcare group designed to endure for generations.",
            ]}
          />

          <TeamCardOverflow
            name="Aruna" surname="Patel" role="Founder"
            image="/images/aruna.webp"
            bio1="In 1987, Aruna Patel (Anna), alongside her husband Michael (Mahesh), founded the first Anna Pharmacy with a simple guiding principle: the patient always comes first. For Aruna, community pharmacy was never just about dispensing medicines it was about service, dignity and treating every individual with respect and care."
            bio2="Predominantly based at the counter, she became the familiar face of the pharmacy, welcoming patients by name, listening attentively and ensuring that no one left without feeling heard."
            quotes={[
              "Her philosophy was clear: exceptional customer service is not an add-on, it is the foundation of healthcare.",
              "That unwavering commitment to personal service and community trust remains embedded within Anna Pharmacy Group today, forming the cultural backbone of the organisation as it continues to grow.",
            ]}
          />

          <TeamCardOverflow
            name="Mahesh" surname="Patel" role="Founder"
            image="/images/mahesh.webp"
            bio1="Mahesh Patel (Michael), husband of Aruna and father of Jaymil, is a qualified pharmacist who trained at the University of Sunderland. Before establishing the business in the United Kingdom, he practised pharmacy in Tanzania, developing a strong foundation in community-based healthcare and professional discipline."
            bio2="In 1987, Mahesh and Aruna founded their first pharmacy together, starting entirely from scratch. Through hard work, clinical integrity and a deep respect for the communities, they gradually built a trusted local healthcare presence."
            quotes={[
              "The growth of the business was shaped not only by professional commitment, but also by the loyalty and support of local families.",
              "The principles Mahesh brought to the profession, clinical standards, responsibility and long-term thinking, remain embedded within Anna Pharmacy Group today.",
            ]}
          />
        </div>
      </section>

      {/* ━━ SERVING COMMUNITIES ━━ */}
      <section className="md:w-[780px] mx-auto mb-12">
        <FadeUp delay={0}>
          <div className="bg-[#278228] px-6 md:px-16 lg:px-20 py-16 mx-6 md:mx-0 text-left rounded-xl">
            <h2 className="text-white text-2xl md:text-[28px] font-light mb-5">
              <span className="font-bold">Serving Communities</span> Across The UK
            </h2>
            <p className="text-green-100 text-[15px] max-w-2xl mx-auto leading-relaxed mb-8">
              Connect with Anna Pharmacy to learn more about our organization, values, and approach to responsible pharmaceutical operations. We welcome meaningful partnerships built on integrity, professionalism, and shared commitment to healthcare excellence.
            </p>

            {/*
              btn-branches pseudo-elements (::before, ::after, .b-left, .b-right)
              Tailwind se handle nahi hote — CSS class retain karna zaroori hai.
            */}
            <Link
              href="/branches"
              scroll={true}
              className="btn-branches relative inline-block py-[14px] px-8 bg-black text-white text-[15px] uppercase no-underline font-normal"
            >
              <style>{`
                .btn-branches { transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1); }
                .btn-branches:active { transform: scale(0.97); }
                .btn-branches::before {
                  content: ""; position: absolute; top: 0; left: 0;
                  width: 100%; height: 1px; background: white;
                  transform: scaleX(0); transform-origin: left;
                  transition: transform 0.35s cubic-bezier(0.22,1,0.36,1);
                }
                .btn-branches::after {
                  content: ""; position: absolute; bottom: 0; right: 0;
                  width: 100%; height: 1px; background: white;
                  transform: scaleX(0); transform-origin: right;
                  transition: transform 0.35s cubic-bezier(0.22,1,0.36,1);
                }
                .btn-branches:hover::before,
                .btn-branches:hover::after { transform: scaleX(1); }
                .btn-branches .b-left {
                  position: absolute; left: 0; top: 0;
                  width: 1px; height: 100%; background: white;
                  transform: scaleY(0); transform-origin: top;
                  transition: transform 0.3s cubic-bezier(0.22,1,0.36,1) 0.18s;
                }
                .btn-branches .b-right {
                  position: absolute; right: 0; bottom: 0;
                  width: 1px; height: 100%; background: white;
                  transform: scaleY(0); transform-origin: bottom;
                  transition: transform 0.3s cubic-bezier(0.22,1,0.36,1) 0.18s;
                }
                .btn-branches:hover .b-left,
                .btn-branches:hover .b-right { transform: scaleY(1); }
                .btn-branches .btn-text { position: relative; z-index: 1; }
              `}</style>
              <span className="b-left" />
              <span className="b-right" />
              <span className="btn-text">VIEW ALL BRANCHES</span>
            </Link>
          </div>
        </FadeUp>
      </section>

    </div>
  );
}
