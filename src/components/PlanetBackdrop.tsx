import './PlanetBackdrop.css';

export default function PlanetBackdrop() {
  return (
    <>
      <div className="planet" aria-hidden="true" />
      <img
        className="cats"
        src="/assets/banner/lunaciro-constellation.svg"
        alt=""
        width={1360}
        height={920}
      />
      <div className="scrim" aria-hidden="true" />
    </>
  );
}
