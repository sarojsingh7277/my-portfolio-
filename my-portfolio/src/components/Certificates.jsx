import "./Certificates.css";

function Certificates() {
  const certificates = [
     "Generative AI Essentials - TCS iON",
    "Deloitte Data Analytics",
    "Deloitte Cyber Security",
    "AI Engineer Certification",
    "AI & Data Scientist Certification",
  ];

  return (
    <section className="certificates" id="certificates">
      <h2>Certificates</h2>

      <div className="certificate-container">
        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            <h3>{certificate}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;