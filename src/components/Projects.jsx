import './Projects.css';

export default function Projects() {
  const projects = [
    {
      title: 'Neural_Chatbot',
      description: 'A Python chatbot using a neural network for intent recognition, plus an advanced version powered by a language model.',
      tags: ['Gemini API','python','scikit-learn','Ollama'],
      links: {
        github: 'https://github.com/sirajpatel-032007/Neural_Chatbot',
        demo: 'c:/Users/dell/Videos/Screen Recordings/Screen Recording 2026-12-18 092105.mp4'
      }
    },
    {
      title: 'EduSuccess AI System',
      description: 'EduSuccess AI is an advanced, explainable multi-agent artificial intelligence platform designed to identify students at risk of dropping out before failure occurs, and orchestrate automated, closed-loop interventions.',
      tags: ['MongoDB', 'Express.js', 'React', 'Node.js','Tailwind css','vite config'],
      links: {
        github: 'https://github.com/sirajpatel-032007/Eduseccess',
        demo: 'https://eduguard-ai-xil3.onrender.com'
      }
    },
    {
      title: 'Real-Time Face Distance Scanner',
      description: 'I built a computer vision project that uses a webcam to estimate, in real time, how far your face is from the camera, and alerts you when you get too close.',
      tags: ['python', 'openCV(5 vs 4)', 'ComputerVision', 'Machine-learning'],
      links: {
        github: 'https://github.com/sirajpatel-032007/Real_Time_Face_Distance',
        demo: 'c:/Users/dell/Videos/Screen Recordings/Screen Recording 2026-12-18 120844.mp4'
      }
    },
    {
      title: 'Autocept Automation Core',
      description: 'The core codebase repository for Autocept startups. Drives automated client lead qualification, pipeline updates, and dynamic web app deployments using agentic workflows.',
      tags: ['AI Agents', 'Vite React', 'Workflow Automation', 'API integration'],
      links: {
        github: 'https://github.com/sirajpatel-032007',
        demo: '#'
      }
    },
    {
      title: 'Vehicle Speed Detection',
      description: 'Detects and tracks vehicles in road video with YOLO26m and ByteTrack, and estimates their speed using a perspective transform.',
      tags: ['Python', 'YOLO26', 'OpenCV', 'ByteTrack'],
      links: {
        github: 'https://github.com/sirajpatel-032007/vehicle_speed_detection',
        demo: 'E:/mega_project2_jarvis/mega_project/output_video.mp4'
      }
    }
  ];

  return (
    <section id="projects" className="projects-section scroll-container">
      <div className="section-header">
        <h2>Featured <span className="gradient-text">Projects</span></h2>
        <p>A selection of projects that showcase my problem-solving ability and technical proficiency.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <div key={idx} className="project-card glass-panel">
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
            
            <div className="project-actions">
              <a 
                href={project.links.github} 
                target="_blank" 
                rel="noreferrer" 
                className="project-link"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
                Source
              </a>
              <a 
                href={project.links.demo} 
                target="_blank" 
                rel="noreferrer" 
                className="project-link demo"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
                {project.title.includes('Autocept') ? 'Website' : 'Live Demo'}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
