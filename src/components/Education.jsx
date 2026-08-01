import React from 'react';
import AnimatedSection from './AnimatedSection';

const Education = () => {
  const edu = [
    {
      degree: "B.E. Computer Science",
      school: "Sir M Visvesvaraya Institute of Technology",
      year: "2022 – 2026",
      score: "CGPA: 9.08"
    },
    {
      degree: "PUC",
      school: "Vidhya Jyothi PU College",
      year: "2020 – 2022",
      score: "85.6%"
    },
    {
      degree: "High School",
      school: "Chinmaya Vidyalaya",
      year: "2008 – 2020",
      score: "98.5%"
    }
  ];

  return (
    <section id="education" className="container fade-in delay-3">
      <AnimatedSection>
        <h2 className="section-title">Education</h2>
      </AnimatedSection>
      <div className="grid">
        {edu.map((item, index) => (
          <AnimatedSection key={index} delay={0.1 * index}>
            <div className="neumorphic-element" style={{ height: '100%' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.2rem' }}>{item.degree}</h3>
              <h4 style={{ color: 'var(--text-secondary)', fontWeight: '500', fontStyle: 'italic', marginBottom: '1.5rem' }}>
                {item.school}
              </h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '1rem' }}>
                <span style={{ color: 'var(--accent)', fontWeight: '600' }}>{item.year}</span>
                <span style={{ fontWeight: '600' }}>{item.score}</span>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
};

export default Education;
