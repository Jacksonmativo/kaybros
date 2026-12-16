"use client"
import Link from "next/link";
import "@/styles/services.css";

function Services() {
  const services = [
      {
            title: "Construction & civil engineering",
            description: "End-to-end builds managed with clear planning, skilled trades and dependable site supervision.Excavation, gabion walls and site works planned around levels, drainage and erosion control.",
            image: "/images/kwale6.webp",
            alt: "Residential construction project completed by KAYBROS in Kwale, Kenya",
            to: "/company-profile#construction",
          },
          
         
          
       
          // ---- Geotechnical & mining ----
          {
            title: "Geotechnical & mining",
            description: "Ground assessment and mining project support to help teams make informed decisions on site Technical and commercial appraisal of mine, quarry and processing projects, with clear cash-flow scenarios and risks.",
            image: "/images/kaybros_geotechnical_and_quarry_services.webp",
            alt: "Drilling rig on a ground investigation site in Kenya",
            to: "/company-profile#geotechnical",
          },
          
       
          // ---- Consultancy ----
          {
            title: "Data analysis & research",
            description: "Surveys, dashboards and evaluations that turn programme and administrative data into clear findings.",
            image: "/images/kaybros_data_analysis_and_research.webp",
            alt: "KAYBROS team collecting survey data in the field",
            to: "/company-profile#data"
          },

          {
            title: "Media & communication",
            description: "Communication plans, content and public awareness campaigns that explain policies and services clearly.",
            image: "/images/media.webp",
            alt: "KAYBROS media and communication work for a public institution",
            to: "/company-profile#media",
          },
          {
            title: "Government advisory",
            description: "Evidence-based options and action plans that help public institutions turn priorities into tracked actions.",
            image: "/images/kaybros_government_consultancy.webp",
            alt: "KAYBROS consultants advising a government team",
            to: "/company-profile#advisory",
          },
          {
            title: "Community consultancy",
            description: "Needs assessments and stakeholder engagement that bring community voices into practical action plans.",
            image: "/images/kaybros_community_consultancy.webp",
            alt: "Community consultation meeting facilitated by KAYBROS",
            to: "/company-profile#community",
          },
          {
            title: "Socio-economic impact assessment",
            description: "Baseline studies and impact analysis showing how mining, quarrying and infrastructure projects affect people and livelihoods.",
            image: "/images/kaybros_socio_economic_impact_assessment_circular.webp",
            alt: "Household survey for a socio-economic impact assessment",
            to: "/company-profile#impact",
          },
          {
            title: "Training & capacity building",
            description: "Practical training for government teams, community groups and project staff, built around the work they do.",
            image: "/images/training.webp",
            alt: "KAYBROS training workshop for project teams",
            to: "/company-profile#training",
          },
        ];

  return (
    <section className="services-page" id="services">
      <div className="shell">
        <div className="section-head reveal">
          <div>
            <h2>What We Do</h2>
          </div>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card reveal" key={service.title}>
              <div className="service-image">
                <img src={service.image} alt={service.alt} loading="lazy" />
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.to && (
                  <Link className="service-detail-link" href={service.to}>
                    Learn more <span aria-hidden="true">&rarr;</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <section className="bodies-section reveal" aria-labelledby="bodies-heading">
          <h2 id="bodies-heading">Bodies we work with</h2>
          <figure className="body-logo">
            <img
              src="/images/mesk_logo.webp"
              alt="Mining Engineers Society of Kenya logo"
              loading="lazy"
            />
            <figcaption>Mining Engineers Society of Kenya (MESK)</figcaption>
          </figure>
        </section>

        <div className="projects-note reveal">
          <p>Have a project in mind? Let&apos;s talk through the brief.</p>
          <button type="button" className="button outline" onClick={() => window.dispatchEvent(new Event("open-modal"))}>
            Start a project <span>↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Services;