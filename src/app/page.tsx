"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Home() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    page.classList.add("reveal-ready");

    const elements = Array.from(
      page.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Socia",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://socia.ink",
    description:
      "Socia is a creator alert platform and link-in-bio tool for sharing links and connecting with an audience.",
    image: "https://socia.ink/logo-64.png",
    creator: {
      "@type": "Organization",
      name: "Socia",
      url: "https://socia.ink",
    },
  };

  return (
    <main className="page-shell" ref={pageRef}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav
        className="nav"
        aria-label="Main navigation"
        data-reveal="fade-down"
      >
        <a className="brand" href="https://socia.ink" aria-label="Socia home">
          <Image
            className="brand-mark"
            src="/logo-64.png"
            width={34}
            height={34}
            alt=""
            priority
          />
          <span>socia.ink</span>
        </a>
        <div className="nav-actions">
          <a className="nav-link" href="https://socia.ink/demo">
            Demo
          </a>
          <a className="nav-link" href="https://socia.ink/pricing">
            Pricing
          </a>
          <span className="status-pill">
            <span className="status-dot" />
            Now live
          </span>
        </div>
      </nav>

      <section className="hero">
        <div className="eyebrow" data-reveal="scale" data-delay="1">
          <span>New</span>
          <p>The creator era starts here</p>
        </div>

        <h1 data-reveal="fade-up" data-delay="2">
          Your ideas deserve
          <br />
          <span>a place to grow.</span>
        </h1>

        <p className="hero-copy" data-reveal="fade-up" data-delay="3">
          Socia is a modern alert platform and link-in-bio tool for creators.
          Share all your links, launch audience alerts, and keep your community
          connected from one page.
        </p>

        <a
          className="cta"
          href="https://socia.ink/dashboard"
          aria-label="Open your Socia dashboard"
          data-reveal="fade-up"
          data-delay="4"
        >
          <span>Open your dashboard</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>

        <div className="launch-note" data-reveal="fade-up" data-delay="5">
          <span className="note-line" />
          <p>
            <strong>Our new product is now launched at socia.ink.</strong>
            <span>Start creating today.</span>
          </p>
        </div>
      </section>

      <div
        className="decorative-card card-left"
        aria-hidden="true"
        data-reveal="fade"
        data-delay="3"
      >
        <span className="mini-avatar">S</span>
        <span className="mini-line line-one" />
        <span className="mini-line line-two" />
      </div>
      <div
        className="decorative-card card-right"
        aria-hidden="true"
        data-reveal="fade"
        data-delay="4"
      >
        <span className="spark">✦</span>
        <span className="mini-line line-three" />
        <span className="mini-line line-four" />
      </div>

      <footer data-reveal="fade-up">
        <p>Made for creators, everywhere.</p>
        <span>© 2026 Socia</span>
      </footer>
    </main>
  );
}
