import React from 'react';
import AnimatedSection from './AnimatedSection';

const Projects = () => {
  const projects = [
    {
      title: "SURAKSHA",
      subtitle: "Real-Time Women's Safety Platform",
      desc: "Engineered a real-time SOS alert system that shares live GPS location with trusted contacts. Architected with a strong focus on enterprise security, the platform features tamper-proof security mechanisms, strict JWT authentication, and rigorous role-based authorization. Validated the REST API layer for high-availability emergency-trigger and contact-notification flows using Postman.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Postman"]
    },
    {
      title: "Placement Training & Notification Portal",
      subtitle: "Role-Based Operational Automation",
      desc: "Architected a role-based portal delivering real-time notifications for placement drives and deadlines. The solution successfully automated workflow processes and drastically reduced manual coordination overhead between the placement cell and students. Modeled core entities in MongoDB to support highly tailored, permission-based views.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB"]
    },
    {
      title: "WanderLust",
      subtitle: "Travel & Hotel Listings Platform",
      desc: "Built a highly responsive full-stack listings application featuring dynamic search algorithms, robust filtering, and full CRUD operational capacity, rendered server-side with EJS to ensure SEO compliance and rapid time-to-interactive metrics.",
      tags: ["JavaScript", "EJS", "Express.js", "MongoDB", "CSS"]
    }
  ];

  return (
    <section id="projects" className="container fade-in delay-2">
      <AnimatedSection>
        <h2 className="section-title">Technical Projects</h2>
      </AnimatedSection>
      <div className="grid">
        {projects.map((proj, index) => (
          <AnimatedSection key={index} delay={0.1 * index}>
            <div className="neumorphic-element" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ marginBottom: '1rem', paddingBottom: '1rem' }}>
                <h3 style={{ margin: 0, fontSize: '1.4rem' }}>{proj.title}</h3>
                <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>{proj.subtitle}</span>
              </div>
              <p style={{ flexGrow: 1, marginBottom: '1.5rem', lineHeight: '1.7' }}>{proj.desc}</p>
              <div>
                {proj.tags.map(tag => (
                  <span key={tag} className="neumorphic-pill">{tag}</span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
};

export default Projects;
