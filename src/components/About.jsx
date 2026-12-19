import './About.css';
import SirajPhoto from '../assets/siraj_photo.jpeg';

export default function About() {
  return (
    <section id="about" className="about-section scroll-container">
      <div className="section-header">
        <h2>About <span className="gradient-text">Me</span></h2>
        <p>Computer Science student, aspiring AI &amp; ML engineer and hackathon enthusiast.</p>
      </div>

      <div className="about-grid">
        <div className="about-image-container">
          <div className="image-frame glass-panel">
            <img
              src={SirajPhoto}
              alt="Siraj Patel"
              className="about-image"
              loading="lazy"
            />
            <div className="image-glow"></div>
          </div>
        </div>

        <div className="about-info glass-panel">
          <h3 className="about-subtitle">Aspiring AI &amp; ML Engineer</h3>
          <p className="about-text">
            I am Siraj Patel, a second-year Computer Science student at <strong>LDRP-ITR</strong>.
            I am building my career towards becoming an <strong>AI and Machine Learning engineer</strong>,
            and I am excited to explore different areas of AI, such as computer vision,
            machine learning and intelligent assistants, by turning ideas into working projects.
          </p>
          <p className="about-text">
            I have completed the <strong>Smart India Hackathon (SIH)</strong> and
            <strong> Odoo</strong> hackathon, where I built prototypes and worked with a team under
            time pressure. I enjoy hackathons and innovation challenges, and I plan to keep
            participating in them to learn from real problems and from other developers.
            Looking for an AI/ML internship where I can build real products.
          </p>

          <div className="about-highlights">
            <div className="highlight-item">
              <span className="highlight-number">02</span>
              <span className="highlight-label">Hackathons Completed</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">02nd</span>
              <span className="highlight-label">Year, LDRP-ITR</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">AI/ML</span>
              <span className="highlight-label">Career Focus</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}