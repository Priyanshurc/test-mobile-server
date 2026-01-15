import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function ParticlesMask() {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true },
        background: {
          color: { value: "#01161E" }
        },
        particles: {
          number: {
            value: 100,
            density: { enable: true, area: 800 }
          },
          color: { value: "#EFF6E0" },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 3 } },
          move: {
            enable: true,
            speed: 1,
            outModes: "bounce"
          }
        },
        mask: {
          enable: true,
          position: {
            x: 50,
            y: 50
          }
        },
        style: {
          font: "Poppins",
          value: "PRIYANSHU",
          size: 80,
          fill: true,
          color: "#EFF6E0"
        },
        detectRetina: true
      }}
    />
  );
}

export default ParticlesMask;
