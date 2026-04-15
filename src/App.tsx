/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import Menu from './components/Menu';
import Differentials from './components/Differentials';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Menu />
        <Differentials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

