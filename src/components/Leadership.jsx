import React from 'react';
import AnimatedSection from './AnimatedSection';

const Leadership = () => {
  const achievements = [
    {
      title: "Winner — Aya AI Hackathon",
      desc: "Built SnackGPT - an AI + Web3 mood-based recipe generator. Placed 1st among all competing teams, demonstrating rapid prototyping and innovative integration of emergent technologies.",
      date: "2026"
    },
    {
      title: "Event Management Head",
      desc: "Susamskrithi Cultural Forum, Sir MVIT. Directed event logistics and cross-functional student teams, ensuring operational excellence for campus-wide initiatives.",
      date: "2024–2026"
    },
    {
      title: "Board Member",
      desc: "Abhikalpana Trust, Student-Run NGO. Drove strategic initiatives and managed resource allocation for community outreach programs.",
      date: "2023–2026"
    }
  ];

  return (
    <section className="container fade-in delay-3">
      <AnimatedSection>
        <h2 className="section-title">Achievements & Leadership</h2>
      </AnimatedSection>
      <div className="grid">
        {achievements.map((item, index) => (
          <AnimatedSection key={index} delay={0.1 * index}>
            <div className="neumorphic-element" style={{ height: '100%' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                {item.desc}
              </p>
              <div style={{ paddingTop: '1rem' }}>
                <span style={{ color: 'var(--accent)', fontWeight: '600' }}>{item.date}</span>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
};

export default Leadership;
