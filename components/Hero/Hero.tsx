
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">INDEPENDENT CREATIVE DESIGN STUDIO</p>

        <h1>
          We make ideas
          <br />
          <span>matter.</span>
        </h1>

        <p className="hero-description">
          We build meaningful digital experiences through thoughtful
          design, creative strategy and technology.
        </p>

        <a href="#work" className="primary-button">
          Explore our work <ArrowUpRight size={18} />
        </a>

        <div className="hero-meta">
          <span>DESIGN · BUILD · GROW</span>
          <span>CREATIVE STUDIO / 2026</span>
        </div>
      </div>

      <div className="hero-art">
        <div className="hero-art-grid" />
        <div className="hero-orb" />
        <div className="hero-block" />
        <div className="hero-ring" />

        <div className="hero-art-label">
          <span>01</span>
          <span>THINK DIFFERENT.</span>
        </div>

        <div className="hero-art-text">
          CREATE
          <br />
          WITHOUT
          <br />
          LIMITS<span>.</span>
        </div>

        <div className="hero-sticker">NOVA®<br />CREATIVE STUDIO</div>
      </div>

      <a href="#services" className="scroll-link">
        <ArrowDown size={16} /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}
