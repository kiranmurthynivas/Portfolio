import React from 'react';

const GithubIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Footer = () => {
  return (
    <footer className="container fade-in delay-3" style={{ textAlign: 'center', paddingTop: '4rem', paddingBottom: '4rem', borderBottom: 'none' }}>
      <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
        Contact
      </h2>
      <p style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: '500' }}>
        Bengaluru, India
      </p>
      <p style={{ fontSize: '1.1rem', marginBottom: '3rem', fontStyle: 'italic' }}>
        <a href="mailto:kiranmurthynivas29@gmail.com" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>
          kiranmurthynivas29@gmail.com
        </a>
        {' '}|{' '} 
        +91 84312 04256
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <a 
          href="https://linkedin.com/in/kiran-murthy" 
          target="_blank" 
          rel="noreferrer"
          className="neumorphic-button"
        >
          <LinkedinIcon size={20} />
          LinkedIn
        </a>
        
        <a 
          href="https://github.com/kiranmurthy" 
          target="_blank" 
          rel="noreferrer"
          className="neumorphic-button"
        >
          <GithubIcon size={20} />
          GitHub
        </a>
      </div>
      
      <div style={{ marginTop: '5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        <p>© {new Date().getFullYear()} Kiran Murthy K S. Crafted for Enterprise Scalability.</p>
      </div>
    </footer>
  );
};

export default Footer;
