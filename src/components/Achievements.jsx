import React from 'react';
import { Trophy, Coffee } from 'lucide-react';

const Achievements = () => {
  return (
    <section className="container fade-in delay-3">
      <h2 className="section-title">Obligatory Flex Section</h2>
      <div className="neu-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ 
          position: 'absolute', 
          top: '-20px', 
          right: '-20px', 
          opacity: 0.1, 
          transform: 'rotate(15deg)' 
        }}>
          <Trophy size={150} />
        </div>
        
        <div className="neu-box" style={{ padding: '1.5rem', borderRadius: '50%', marginBottom: '1.5rem', zIndex: 1 }}>
          <Trophy size={40} color="var(--accent)" />
        </div>
        
        <h3 style={{ fontSize: '1.8rem', zIndex: 1 }}>Winner, Aya AI Hackathon</h3>
        <h4 style={{ color: 'var(--accent)', fontWeight: '600', marginBottom: '1.5rem', zIndex: 1 }}>
          Built "SnackGPT"
        </h4>
        
        <p style={{ maxWidth: '600px', fontSize: '1.1rem', zIndex: 1 }}>
          I built a mood-based recipe generator. Because sometimes you're sad and need cookies, 
          and sometimes you're stressed and need... more cookies. Honestly, I'm just proud I 
          convinced an AI to validate my snacking habits, and won a hackathon doing it.
        </p>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '2rem', color: 'var(--text-secondary)', zIndex: 1 }}>
          <Coffee size={18} />
          <span style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>Fueled entirely by caffeine and panic.</span>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
