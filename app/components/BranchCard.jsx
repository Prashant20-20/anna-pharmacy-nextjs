"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const BranchCard = ({ branch, index }) => {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("card-in-view"), index * 90);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="card-animate relative cursor-pointer overflow-hidden rounded-2xl transition-shadow duration-300 ease-in-out"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        boxShadow: hovered
          ? "0 20px 40px rgba(0,0,0,0.15)"
          : "0 2px 10px rgba(0,0,0,0.08)",
      }}
    >
      {/* Static layer */}
      <div>
        <div className="relative h-[250px] md:h-[350px] bg-[#707070]">
          <Image
            src={branch.image}
            alt={branch.name}
            fill
            className="absolute inset-0 top-[15px] object-cover z-[2]"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
        <div className="p-8 bg-white">
          <h3 className="text-xl md:text-[28px] font-bold md:leading-8 text-black mb-4">
            {branch.name}
          </h3>
          {branch.address.map((line, i) => (
            <p className="text-[15px] text-black font-normal" key={i}>
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* Green overlay: bottom → top via translateY */}
      <div
        className={`
          absolute left-0 right-0 bottom-0 top-0 md:top-[130px]
          bg-[#2e7d32] flex flex-col justify-start
          overflow-y-auto h-[460px]
          px-[30px] py-[22px]
          transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${hovered ? "translate-y-0" : "translate-y-full"}
        `}
      >
        <h3 className="text-xl md:text-[28px] font-bold md:leading-8 text-white mb-4">
          {branch.name}
        </h3>
        {branch.address.map((line, i) => (
          <p key={i} style={{ color: "#c8e6c9", fontSize: 15, lineHeight: 1.5 }}>
            {line}
          </p>
        ))}

        <div style={{ marginTop: 10 }}>
          <p style={{ color: "#c8e6c9", fontSize: 15 }}>
            <strong style={{ color: "#fff" }}>E. </strong>
            {branch.email}
          </p>
          <p style={{ color: "#c8e6c9", fontSize: 15 }}>
            <strong style={{ color: "#fff" }}>T. </strong>
            {branch.phone}
          </p>
        </div>

        <div style={{ marginTop: 10 }}>
          <p style={{ color: "#fff", fontSize: 15, fontWeight: 700, marginBottom: 4 }}>
            Business Hours
          </p>
          {branch.hours.map((line, i) => (
            <p key={i} style={{ color: "#c8e6c9", fontSize: 15, lineHeight: 1.5 }}>
              {line}
            </p>
          ))}
        </div>

        <Link
          href={branch.website}
          onClick={(e) => e.stopPropagation()}
          className="btn-visit relative inline-block mt-[14px]
            bg-black text-white text-[15px] font-normal
            tracking-[0.04em] uppercase
            px-[18px] py-[10px]
            rounded no-underline self-start"
        >
          <span className="b-left" />
          <span className="b-right" />
          <span className="btn-text">VISIT WEBSITE</span>
        </Link>
      </div>
    </div>
  );
};

export default BranchCard;
