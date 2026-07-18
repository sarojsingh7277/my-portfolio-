import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h2>Saroj Singh</h2>

      <p>Data Science & AI Enthusiast</p>

      <div className="footer-links">
        <a
          href="https://github.com/sarojsingh7277"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/sarojsingh7277/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>

      <p className="copyright">
        © 2026 Saroj Singh. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;