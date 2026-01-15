import React from 'react';
import Particles from './components/Particles';
import Welcome from './components/Welcome';
import ParticlesMask from './components/ParticleMask';
import InteractiveMaskedParticles from './components/InteractiveMaskedParticles';
function App() {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <InteractiveMaskedParticles />
      <Welcome name="Priyanshu" />
    </div>
  );
}

export default App;
