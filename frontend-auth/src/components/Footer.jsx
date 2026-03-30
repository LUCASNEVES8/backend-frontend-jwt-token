export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">

        <p className="footer-copy">
          © {new Date().getFullYear()} - Seu Sistema
        </p>

        <nav className="footer-links" aria-label="Redes sociais">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </nav>

      </div>
    </footer>
  );
}