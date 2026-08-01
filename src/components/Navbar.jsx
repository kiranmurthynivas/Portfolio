import React from 'react';

const Navbar = () => {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backgroundColor: 'rgba(230, 222, 213, 0.95)',
      backdropFilter: 'blur(5px)',
      padding: '1rem 0'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '0 2rem',
        borderBottom: 'none' 
      }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#skills" className="neumorphic-button" style={{ margin: 0, padding: '0.5rem 1rem' }}>Skills</a>
          <a href="#experience" className="neumorphic-button" style={{ margin: 0, padding: '0.5rem 1rem' }}>Experience</a>
          <a href="#projects" className="neumorphic-button" style={{ margin: 0, padding: '0.5rem 1rem' }}>Projects</a>
          <a href="#publications" className="neumorphic-button" style={{ margin: 0, padding: '0.5rem 1rem' }}>Publications</a>
          <a href="#education" className="neumorphic-button" style={{ margin: 0, padding: '0.5rem 1rem' }}>Education</a>
        </div>
        
        <a 
          href="#top" 
          onClick={scrollToTop}
          className="neumorphic-button" 
          style={{ 
            margin: 0, 
            padding: '0.5rem 1rem',
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.3rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          ↑ Top
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
