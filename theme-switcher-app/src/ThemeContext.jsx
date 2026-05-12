import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [disco, setDisco] = useState(false);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  const toggleDisco = () => {
    setDisco(prev => !prev);
  };

  // NORMAL THEME MODE
  useEffect(() => {
    if (disco) return; // disco overrides theme

    document.body.classList.remove("light-mode", "dark-mode", "disco");
    document.body.classList.add(theme === "dark" ? "dark-mode" : "light-mode");
  }, [theme, disco]);

  // DISCO MODE (BASS REACTIVE)
  useEffect(() => {
    if (!disco) {
      document.body.classList.remove("disco");
      document.body.style.removeProperty("--bass");
      return;
    }

    document.body.classList.add("disco");

    let audioContext;
    let analyser;
    let dataArray;
    let animationId;

    async function setupAudio() {
      try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const source = audioContext.createMediaStreamSource(stream);

        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;

        dataArray = new Uint8Array(analyser.frequencyBinCount);
        source.connect(analyser);

        animateBass();
      } catch (err) {
        console.error("Mic access failed:", err);
      }
    }

    function animateBass() {
      if (!analyser) return;

      analyser.getByteFrequencyData(dataArray);

      const bass = dataArray.slice(0, 5).reduce((a, b) => a + b, 0) / 5;
      const bassLevel = Math.min(1.5, bass / 170);

      document.body.style.setProperty("--bass", bassLevel);

      animationId = requestAnimationFrame(animateBass);
    }

    setupAudio();

    return () => {
      cancelAnimationFrame(animationId);
      document.body.style.removeProperty("--bass");
    };
  }, [disco]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, disco, toggleDisco }}>
      {children}
    </ThemeContext.Provider>
  );
}
