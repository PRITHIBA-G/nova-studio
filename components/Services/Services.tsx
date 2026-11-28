
import {
  ArrowUpRight,
  Palette,
  Code2,
  PanelsTopLeft,
  TrendingUp,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface Service {
  category: string;
  title: string;
  description: string;
  icon: LucideIcon;
  className: string;
  number: string; 
}

const services: Service[] = [
  {
    category: "DESIGN",
    title: "UI/UX Design",
    description: "Intuitive interfaces made for people.",
    icon: PanelsTopLeft,
    className: "service-ui",
    number: "01",
  },
  {
    category: "DEVELOPMENT",
    title: "Web Development",
    description: "Modern websites built to perform.",
    icon: Code2,
    className: "service-web",
    number: "02",
  },
  {
    category: "IDENTITY",
    title: "Branding",
    description: "Unique identities that stand out.",
    icon: Palette,
    className: "service-brand",
    number: "03",
  },
  {
    category: "GROWTH",
    title: "Digital Marketing",
    description: "Creative strategies that build reach.",
    icon: TrendingUp,
    className: "service-marketing",
    number: "04",
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-panel">
        <div className="services-header">
          <div>
            <p className="eyebrow">WHAT WE DO</p>
            <h2>Ideas into impact.</h2>
          </div>

          <a href="#contact" className="services-view-link">
            LET'S WORK TOGETHER <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                className={`service-card ${service.className}`}
                key={service.title}
              >
                <div className="service-top">
                  <span className="service-category">
                    {service.category}
                  </span>
                  <span className="service-number">{service.number}</span>
                </div>

                <div className="service-card-visual">
                  <div className="service-shape">
                    <Icon size={48} strokeWidth={1.5} />
                  </div>
                  <div className="service-decoration" />
                </div>

                <div className="service-card-info">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <a
                  href="#contact"
                  className="service-card-arrow"
                  aria-label={`Enquire about ${service.title}`}
                >
                  <ArrowUpRight size={19} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="services-footer">
          <span>CREATIVE THINKING. DIGITAL RESULTS.</span>
          <span>01 — 04</span>
        </div>
      </div>
    </section>
  );
}
