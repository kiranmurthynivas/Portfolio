import React from 'react';

const Hero = () => {
  return (
    <section className="container fade-in" style={{ textAlign: 'center', paddingTop: '6rem' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', letterSpacing: '1px' }}>
        Kiran Murthy K S
      </h1>
      <h2 style={{ fontSize: '1.4rem', color: 'var(--text-secondary)', fontWeight: '500', marginBottom: '2rem' }}>
        Building Secure, Scalable Solutions (with a clean Git history).
      </h2>
      
      <div className="neumorphic-element" style={{ maxWidth: '800px', margin: '0 auto 3rem auto', textAlign: 'left' }}>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
          I am a Full-Stack Software Engineer specializing in the MERN stack (React.js, Node.js, Express.js, MongoDB). I architect and build enterprise-ready, JWT-authenticated, role-based applications end-to-end—from robust MongoDB schema design to highly responsive React interfaces. 
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: 0 }}>
          Leveraging a 9.08 CGPA foundation in Computer Science from Sir M Visvesvaraya Institute of Technology, my focus remains squarely on delivering business value through clean architecture, rigorous testing, and operational efficiency.
        </p>
      </div>
      
      <a href="#projects" className="neumorphic-button fade-in delay-2">
        Explore Business Impact
      </a>
    </section>
  );
};

export default Hero;
