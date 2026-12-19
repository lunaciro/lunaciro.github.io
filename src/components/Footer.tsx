import { siteConfig } from '../site.config';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer wrap">
      <span>Named for Luna and Ciro, our two cats.</span>
      <nav aria-label="Footer">
        <a href={siteConfig.githubUrl}>GitHub</a>
        <a href={`mailto:${siteConfig.contactEmail}`}>Contact</a>
        <span>© 2026 Lunaciro LLC</span>
      </nav>
    </footer>
  );
}
