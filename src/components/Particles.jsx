import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function ParticleBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true },
        background: { color: { value: "#01161E" } },
        fpsLimit: 60,
        particles: {
          color: { value: "#EFF6E0" },
          links: {
            color: "#AEC3B0",
            distance: 120,
            enable: true,
            opacity: 0.5,
            width: 1,
          },
          collisions: { enable: true },
          move: {
            enable: true,
            speed: 1.2,
            outModes: "bounce",
          },
          number: {
            value: 60,
            density: { enable: true, area: 800 },
          },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 4 } },
        },
        detectRetina: true,
      }}
    />
  );
}

export default ParticleBackground;
