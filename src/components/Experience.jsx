import React from 'react';
import AnimatedSection from './AnimatedSection';

const Experience = () => {
  const jobs = [
    {
      title: "Research Analyst",
      company: "Concentrix, Bengaluru",
      date: "Jul 2025 – Sep 2025",
      points: [
        "Analyzed user engagement and viewing-pattern data to surface churn signals and retention insights, producing structured research reports that informed customer acquisition and onboarding strategy.",
        "Translated data findings into process-improvement recommendations that were adopted by cross-functional teams, driving measurable operational impact."
      ]
    },
    {
      title: "Android Development Intern (Generative AI)",
      company: "MindMatrix, Remote",
      date: "Feb 2026 – May 2026",
      points: [
        "Engineered Android applications utilizing Kotlin and Jetpack Compose, actively integrating Firebase and exploring advanced GenAI capabilities via Google AI Studio and Google Cloud Labs.",
        "Applied rigorous UI/UX prototyping across the feature-development lifecycle—from debugging to iterative enhancement—culminating in an 'EXCELLENT' rating for overall performance and cross-functional engagement."
      ]
    }
  ];

  return (
    <section id="experience" className="container fade-in delay-1">
      <AnimatedSection>
        <h2 className="section-title">Professional Experience</h2>
      </AnimatedSection>
      <div className="grid">
        {jobs.map((job, index) => (
          <AnimatedSection key={index} delay={0.1 * index}>
            <div className="neumorphic-element" style={{ height: '100%' }}>
              <h3 style={{ marginBottom: '0.2rem', fontSize: '1.4rem' }}>{job.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                <h4 style={{ color: 'var(--text-secondary)', fontWeight: '600', margin: 0, fontStyle: 'italic' }}>{job.company}</h4>
                <span style={{ fontSize: '0.9rem', color: 'var(--accent)', fontWeight: '600' }}>{job.date}</span>
              </div>
              
              <ul style={{ listStyleType: 'square', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                {job.points.map((point, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem', lineHeight: '1.6' }}>{point}</li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
};

export default Experience;
