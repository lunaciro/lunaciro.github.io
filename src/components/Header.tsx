import './Header.css';

export default function Header() {
  return (
    <header className="site-header wrap">
      <a href="/" aria-label="Lunaciro home">
        <img
          src="/assets/logo/lunaciro-logo-horizontal-on-dark.svg"
          alt="Lunaciro"
          width={218}
          height={30}
        />
      </a>
    </header>
  );
}
