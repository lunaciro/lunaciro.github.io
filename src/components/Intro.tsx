import SignupEmbed from './SignupEmbed';
import './Intro.css';

export default function Intro() {
  return (
    <div className="intro">
      <div className="intro-title">
        <p className="eyebrow">GAMES · TOOLS · CREATIVE PROJECTS</p>
        <h1>LUNACIRO</h1>
        <div className="rule" aria-hidden="true" />
      </div>
      <div className="intro-body">
        <div className="intro-copy">
          <p className="slogan">Play freely. Build openly. Explore endlessly.</p>
          <p className="lede">
            We&apos;re a small studio making games and tools built on curiosity: free to play, open
            source where it makes sense, and never designed to frustrate you into paying. Our first
            projects are on their way.
          </p>
        </div>
        <SignupEmbed />
      </div>
    </div>
  );
}
