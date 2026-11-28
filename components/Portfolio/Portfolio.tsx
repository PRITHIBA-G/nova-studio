
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Adlync Media",
    service: "DIGITAL MARKETING",
    description: "Brand growth and digital marketing campaign.",
    image: "/images/adlync.jpg",
    alt: "Adlync Media marketing campaign cover",
  },
  {
    title: "Tecron",
    service: "BRAND IDENTITY",
    description: "Technology brand identity and visual design.",
    image: "/images/tecron.jpg",
    alt: "Tecron brand identity cover",
  },
  {
    title: "Debongo",
    service: "WEB DEVELOPMENT",
    description: "Modern e-commerce website experience.",
    image: "/images/debongo.jpg",
    alt: "Debongo website cover",
  },
  {
    title: "Finora",
    service: "UI/UX DESIGN",
    description: "A modern digital finance app experience.",
    image: "/images/finora.jpg",
    alt: "Finora mobile app design cover",
  },
];

export default function Portfolio() {
  return (
    <section className="portfolio-section" id="work">
      <div className="portfolio-container">

        <div className="portfolio-heading">
          <div>
            <p className="eyebrow">SELECTED CONCEPT WORK</p>
            <h2>
              Ideas made <span>visible.</span>
            </h2>
          </div>

          <p className="portfolio-intro">
            A collection of digital concepts, creative explorations
            and ideas brought to life.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>

              {/* Actual cover image */}
              <div className="project-thumbnail project-cover">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="project-cover-image"
                />
              </div>

              {/* Project information below image */}
              <div className="project-info">
                <div>
                  <span className="project-service">
                    {project.service}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>
                </div>

                <a
                  href="#contact"
                  className="project-arrow"
                  aria-label={`Enquire about ${project.title}`}
                >
                  <ArrowUpRight size={20} />
                </a>
              </div>

            </article>
          ))}
        </div>

        <p className="portfolio-disclaimer">
          Independent concept projects created for portfolio demonstration.
          Not affiliated with real brands.
        </p>

      </div>
    </section>
  );
}
