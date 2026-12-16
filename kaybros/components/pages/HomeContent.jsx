"use client"
import "@/styles/home.css";
import Services from "./ServicesContent";
import {
  CalendarDays,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

function Home() {
  return (
    <>

      <section className="hero">
        <div className="hero-visual">
          <div className="hero-photo">
            <img
              src="/images/hero1.webp"
              alt="Modern home built by KAYBROS"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>

        <div className="shell hero-grid">
          <div className="hero-copy reveal">
            <h1>Construction &amp; Civil Engineering</h1>
            <h2 className="hero-primary-subheading accent">
              Geotechnical &amp; Mining Services
            </h2>
            <h2 className="hero-consultancy-heading">
              Research, Data Analysis &amp; Consultancy
            </h2>
            <p className="lead">
              Government Advisory · Community Consultancy · Socio-economic Impact Assessment ·
              Media &amp; Communication · Surveying · Training &amp; Capacity Building
            </p>

            <div className="hero-actions">
              <button className="button" type="button" onClick={() => window.dispatchEvent(new Event("open-modal"))}>
                <CalendarDays size={18} aria-hidden="true" />
                Book a consultation
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="hero-badge">
          <ShieldCheck size={38} strokeWidth={1.6} aria-hidden="true" />
          <div>
            <strong>2017</strong>
            <span>Established</span>
          </div>
        </div>

        <div className="hero-wave" aria-hidden="true">
          {["back", "mid", "front"].map((layer) => (
            <svg
              key={layer}
              className={`wave wave-${layer}`}
              viewBox="0 0 2880 200"
              preserveAspectRatio="none"
            >
              <path d="M0,100 C240,40 480,40 720,100 C960,160 1200,160 1440,100 C1680,40 1920,40 2160,100 C2400,160 2640,160 2880,100 L2880,200 L0,200 Z" />
            </svg>
          ))}
        </div>
      </section>

      <Services />
    </>
  );
}

export default Home;
