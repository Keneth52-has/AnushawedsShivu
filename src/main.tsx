import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const venue = 'Basaveshwar Nagar, Gokul Rd, Basaveshvar Nagar, Hubballi, Karnataka 580030';
const maps = 'https://maps.app.goo.gl/ozcJgEd72yYvao1g8?g_st=aw';
const weddingDate = new Date('2026-12-06T12:16:00+05:30');

function App() {
  const [opened, setOpened] = useState(false);
  const [kn, setKn] = useState(false);
  const [remaining, setRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, weddingDate.getTime() - Date.now());
      setRemaining({ days: Math.floor(ms / 86400000), hours: Math.floor(ms / 3600000) % 24, minutes: Math.floor(ms / 60000) % 60, seconds: Math.floor(ms / 1000) % 60 });
    };
    tick(); const timer = window.setInterval(tick, 1000); return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); }), { threshold: .1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el)); return () => observer.disconnect();
  }, []);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return <>
    <div className={`cover ${opened ? 'hide' : ''}`}><div className="cover-inner">
      <img className="ganesha" src="/assets/ganesha-cover.png" alt="Lord Ganesha surrounded by flowers" />
      <div className="eyebrow">With the blessings of Lord Ganesha</div>
      <h1>Shivanand<br/><em>Weds</em><br/>Anusha</h1><p>Scroll · Feel · Celebrate</p>
      <button onClick={() => setOpened(true)}>Enter our story</button>
    </div></div>
    <div className="petals" aria-hidden="true">{Array.from({length: 14}, (_, i) => <i className="petal" key={i} style={{ left: `${(i * 37 + 7) % 100}%`, animationDuration: `${8 + (i % 6) * 2}s`, animationDelay: `${-(i % 8) * 2}s` }} />)}</div>
    <header className="top"><div className="brand">S ♥ A</div><button onClick={() => setKn(v => !v)}>ಕನ್ನಡ / EN</button></header>
    <section className="hero"><div className="bg"/><div className="shade"/><div className="content"><div className="eyebrow">{kn ? 'ಕುಟುಂಬದ ಆಶೀರ್ವಾದದೊಂದಿಗೆ' : "With our families' blessings"}</div><h1>Shivanand <em>Weds</em> Anusha</h1><div className="date">06 · 12 · 2026 &nbsp; | &nbsp; 12:16 PM</div><button className="cta" onClick={() => go('story')}>{kn ? 'ನಮ್ಮ ಕಥೆ' : 'Our story begins'}</button></div></section>
    <section className="story" id="story"><div className="bg"/><div className="shade"/><div className="content reveal"><div className="eyebrow">A memory that became a promise</div><h2>And then<br/><span className="gold">there was us.</span></h2><p>Some moments quietly change everything. A smile, a promise, and a beautiful journey that brought us here. Now, with the blessings of our loved ones, we begin forever.</p></div></section>
    <section className="photo"><div className="bg"/><div className="shade"/><div className="content reveal"><div className="eyebrow">Our favourite chapter</div><h2>Every little<br/>moment.</h2><p>Our journey · Our memories · Our forever</p></div></section>
    <section className="info" id="details"><div className="info-inner reveal"><div className="eyebrow">The day we become one</div><h2>Celebrate<br/>with us.</h2><p className="desc">Your presence and blessings will make our special day unforgettable.</p><div className="cards"><div className="card"><b>06 December 2026</b><small>Sunday</small></div><div className="card"><b>12:16 PM</b><small>Wedding Muhurtham</small></div><div className="card"><b>Hubballi, Karnataka</b><small>Wedding celebration</small></div></div><div className="timer">{Object.entries(remaining).map(([unit, value]) => <div key={unit}><strong>{String(value).padStart(2, '0')}</strong><span>{unit}</span></div>)}</div><button className="cta" onClick={() => go('location')}>Venue & directions</button></div></section>
    <section className="location" id="location"><div className="bg"/><div className="shade"/><div className="location-inner reveal"><div className="eyebrow">Wedding venue</div><h2>Find us<br/>on the map.</h2><p>{venue}</p><a className="cta linkbtn" href={maps} target="_blank" rel="noreferrer">Open in Google Maps ↗</a><div className="qr"><img src="/assets/location-qr.png" alt="QR code for wedding location"/><p>SCAN FOR DIRECTIONS</p></div><p className="hint">Tap the button or scan the QR code to open directions.</p></div></section>
    <section className="end"><div className="bg"/><div className="shade"/><div className="content"><div className="eyebrow">The beginning of forever</div><h2>With love,<br/>always.</h2><p>06 · 12 · 2026</p></div><div className="footer">SHIVANAND WEDS ANUSHA · MADE WITH LOVE</div></section>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
