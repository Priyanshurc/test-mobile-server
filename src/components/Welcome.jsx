// src/components/Welcome.jsx
import React from 'react';

function Welcome({ name }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>{name}</h1>
      <p style={styles.subtitle}>Creative Full Stack Developer</p>
    </div>
  );
}

const styles = {
  container: {
    position: 'absolute',
    top: '40%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: 'center',
    zIndex: 10,
    color: '#EFF6E0', // Soft off-white for clean contrast
    padding: '2rem',
  },
  title: {
    fontSize: '4rem',
    fontWeight: 'bold',
    color: '#AEC3B0', // Soft green
    marginBottom: '0.5rem',
    letterSpacing: '2px',
  },
  subtitle: {
    fontSize: '1.5rem',
    color: '#598392', // Secondary tone
  },
};

export default Welcome;
