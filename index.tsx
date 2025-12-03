
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Hero from './components/Hero';
import AudioPlayer from './components/AudioPlayer';
import Booking from './components/Booking';
import Assistant from './components/Assistant';
import Footer from './components/Footer';
import About from './components/About';
import './index.css';

const App = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-indigo-500 selection:text-white">
      <Header onOpenBooking={() => setIsBookingOpen(true)} />
      <Hero />
      <AudioPlayer />
      <About />
      <Assistant />
      <Footer />
      <Booking isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
