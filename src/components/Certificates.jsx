import './Certificates.css';

export default function Certificates() {
  const certificates = [
  {
    title: 'NPTEL Certificates',
    issuer: 'Issuing by an IIT Kharagpur',
    date: 'Jul-Oct 2026',
    image: '/certificates/NPTEL_certificate(SIRAJ).jpg',
    link: ''
  },
  {
    title: 'Smart India Hakathon (SIH))',
    issuer: 'Issuing byy LDRP-ITR',
    date: '25-Aug-2026',
    image: '/certificates/Hakathon_certificate(Siraj).jpg',
    link: ''
  }
];

  return (
    <section id="certificates" className="certificates-section scroll-container">
      <div className="section-header">
        <h2>My <span className="gradient-text">Certificates</span></h2>
        <p>Courses, hackathons and programs I have completed.</p>
      </div>

      <div className="certificates-grid">
        {certificates.map((cert) => (
          <div key={cert.title} className="certificate-card glass-panel">
            <img src={cert.image} alt={cert.title} className="certificate-image" />
            <h3>{cert.title}</h3>
            <p>{cert.issuer} &middot; {cert.date}</p>
            {cert.link && (
              <a href={cert.link} target="_blank" rel="noreferrer">Verify</a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
