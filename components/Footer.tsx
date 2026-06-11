export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© {new Date().getFullYear()} Imane Imziline</p>

        <div className="footer-links">
          <a href="mailto:imaneimziline2@gmail.com">Email</a>
          <a
            href="https://github.com/imaneimziline2-netizen"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/imane-imziline-a78a233b1/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}