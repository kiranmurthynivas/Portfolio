import React from 'react';

const Publications = () => {
  return (
    <section className="container fade-in delay-2">
      <h2 className="section-title">Publications</h2>
      <div className="neumorphic-element">
        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>
          SURAKSHA: Empowering Women with Emergency Support and Tamper-Proof Security
        </h3>
        <p style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '1rem', fontStyle: 'italic' }}>
          Dec 2025
        </p>
        <p style={{ lineHeight: '1.7' }}>
          Co-authored with Likhith R & Savitha P (Professor). Published in the 
          <strong> International Journal of Engineering Development and Research (IJEDR)</strong>, 
          Vol. 13, Issue 4 (ISSN 2321-9939, Impact Factor 9.37, Google Scholar-indexed).
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <a href="#" className="neumorphic-button">
            View Paper
          </a>
          <a href="#" className="neumorphic-button">
            View Certificate
          </a>
        </div>
      </div>
    </section>
  );
};

export default Publications;
