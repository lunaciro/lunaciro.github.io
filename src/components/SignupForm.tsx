import { siteConfig } from '../site.config';
import './SignupForm.css';

export default function SignupForm() {
  return (
    <form
      className="signup"
      method="get"
      action={siteConfig.substack.subscribeUrl}
      aria-labelledby="signup-label"
    >
      <p id="signup-label">Hear when we launch</p>
      <div className="signup-row">
        <input
          type="email"
          name="email"
          aria-label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <button type="submit">Subscribe</button>
      </div>
    </form>
  );
}
