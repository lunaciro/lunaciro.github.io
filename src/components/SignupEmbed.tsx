import { buildSubstackEmbedUrl, siteConfig } from '../site.config';
import './SignupEmbed.css';

export default function SignupEmbed() {
  return (
    <div className="signup">
      <p id="signup-label">Hear when we launch</p>
      <iframe
        src={buildSubstackEmbedUrl(siteConfig.substack)}
        title="Subscribe to Lunaciro on Substack"
        aria-labelledby="signup-label"
        width={480}
        height={320}
        frameBorder={0}
        scrolling="no"
        loading="lazy"
      />
    </div>
  );
}
