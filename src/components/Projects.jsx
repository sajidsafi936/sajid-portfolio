import { useEffect, useRef } from 'react';
import './Projects.css';

const projects = [
  {
    num: '01',
    name: 'SamJho',
    desc: 'Samjho is an AI-powered document explanation platform that simplifies complex documents such as bills, official notices, letters, and forms into easy-to-understand summaries. It supports English, Urdu, and Pashto, helping users understand important information, deadlines, warnings, and the next steps they need to take.',
    tags: ['Reactjs', 'Nodejs', 'Expressjs', 'Ai api'],
    link: 'https://samjho-omega.vercel.app',
  },
  {
    num: '02',
    name: 'Task Manager App',
    desc: 'A full-stack task management application with user authentication, real-time updates, and a clean responsive interface.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    link: 'https://task-manager-delta-liard-37.vercel.app',
  },
  {
    num: '03',
    name: 'Café Website',
    desc: 'A modern café website built with a responsive layout, engaging visuals, and a user-friendly interface.nsive interface.',
    tags: ['HTML5', 'CSS3', 'Javascript'],
    link: 'https://cafe-website-tawny-sigma.vercel.app',
  }
];

export default function Projects() {
  const cardRefs = useRef([]);

  const addRef = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    cardRefs.current.forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects">
      <h2 className="section-title">What I've Built</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div
            className="project-card"
            ref={addRef}
            key={project.num}
          >
            <div className="project-num">{project.num}</div>

            <div className="project-name">
              {project.name}
            </div>

            <div className="project-desc">
              {project.desc}
            </div>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              className="project-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
