import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import Intro from './components/Intro';
import PlanetBackdrop from './components/PlanetBackdrop';

export default function App() {
  return (
    <div className="page">
      <PlanetBackdrop />
      <Header />
      <main className="wrap">
        <Intro />
      </main>
      <Footer />
    </div>
  );
}
