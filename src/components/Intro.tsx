import SignupForm from './SignupForm';
import './Intro.css';

export default function Intro() {
  return (
    <div className="intro">
      <h1>LUNACIRO</h1>
      <div className="rule" aria-hidden="true" />
      <p className="tagline">Independent games &amp; creative tools</p>
      <p className="lede">
        We’re a small studio making games and tools that encourage curiosity. Our projects are free
        to enjoy, openly built where it makes sense, and designed without the pressure to spend.
      </p>
      <SignupForm />
    </div>
  );
}
