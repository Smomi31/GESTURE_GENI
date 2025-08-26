// src/pages/Home.jsx
import './Home.css';
import heroImg from '../assets/hero.jpg';

export default function Home() {
  return (
    <div className="home-container">
      <header>
        <h1>Gesture Genie</h1>
        <p>Bridging language gaps, one gesture at a time.</p>
      </header>
      <section className="hero">
        <img src={heroImg} alt="Gesture communication" />
      </section>
    </div>
  );
}
