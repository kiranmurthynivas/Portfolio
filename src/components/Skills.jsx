import React from 'react';
import AnimatedSection from './AnimatedSection';

const Skills = () => {
  const skillCategories = [
    { title: "Languages", skills: ["JavaScript (ES6+)", "Java", "HTML5", "CSS3"] },
    { title: "Frontend", skills: ["React.js", "Redux.js", "Tailwind CSS", "Material-UI", "Bootstrap", "EJS"] },
    { title: "Backend & APIs", skills: ["Node.js", "Express.js", "RESTful API Design"] },
    { title: "Databases", skills: ["MongoDB", "Mongoose", "MySQL"] },
    { title: "Auth & Security", skills: ["JWT", "Role-Based Access Control (RBAC)", "Enterprise Security"] },
    { title: "Engineering Practices", skills: ["Clean Architecture", "Disciplined Git Workflow", "GitHub", "Postman", "VS Code"] },
    { title: "AI-Assisted Dev", skills: ["Claude", "ChatGPT", "Cursor", "Codex"] }
  ];

  return (
    <section id="skills" className="container fade-in delay-1">
      <AnimatedSection>
        <h2 className="section-title">Technical Expertise</h2>
      </AnimatedSection>
      <div className="grid">
        {skillCategories.map((category, index) => (
          <AnimatedSection key={index} delay={0.1 * (index % 4)}>
            <div className="neumorphic-element" style={{ height: '100%' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', paddingBottom: '0.5rem' }}>
                {category.title}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {category.skills.map(skill => (
                  <span key={skill} className="neumorphic-pill">{skill}</span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
};

export default Skills;
