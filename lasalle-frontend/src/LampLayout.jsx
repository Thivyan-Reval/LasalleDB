import { useState } from "react";
import "./AuthLamp.css";

const HUES = [45, 182, 345, 150, 220];

export default function LampLayout({ children }) {
  const [step, setStep] = useState(0); // 0 = starts ON with warm gold light
  const [pulled, setPulled] = useState(false);

  const isOn = step < HUES.length;
  const currentHue = isOn ? HUES[step] : HUES[0];

  const handlePull = () => {
    setPulled(true);
    setTimeout(() => setPulled(false), 220);

    setStep((prev) => {
      if (prev >= HUES.length) return 0; // Turn back ON at gold
      return prev + 1; // Cycle hue, then turn OFF
    });
  };

  return (
    <div
      className={`lamp-page ${isOn ? "is-on" : ""}`}
      style={{ "--hue": currentHue }}
    >
      <div className="lamp-brand">
        <h1>La Salle DB</h1>
        <p>Institute Management System</p>
      </div>

      <div className="lamp-stage">
        <div className="lamp-wrap">
          <svg
            className="lamp-svg"
            viewBox="0 0 280 390"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="beamGrad" x1="140" y1="108" x2="140" y2="375" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={`hsl(${currentHue}, 95%, 68%)`} stopOpacity="0.45" />
                <stop offset="55%" stopColor={`hsl(${currentHue}, 95%, 60%)`} stopOpacity="0.16" />
                <stop offset="100%" stopColor={`hsl(${currentHue}, 95%, 55%)`} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Light Beam */}
            <polygon
              className="lamp-beam"
              points="96,108 184,108 268,380 12,380"
              fill="url(#beamGrad)"
            />

            {/* Stand & Base */}
            <line x1="78" y1="365" x2="108" y2="225" stroke="#2c3038" strokeWidth="9" strokeLinecap="round" />
            <line x1="108" y1="225" x2="136" y2="85" stroke="#2c3038" strokeWidth="8" strokeLinecap="round" />
            <circle cx="108" cy="225" r="8" fill="#181a1f" stroke={`hsl(${currentHue}, 70%, 55%)`} strokeWidth="2.5" />
            <ellipse cx="96" cy="368" rx="68" ry="12" fill="#23262d" stroke={`hsl(${currentHue}, 70%, 55%)`} strokeOpacity="0.5" strokeWidth="1.5" />

            {/* Lamp Shade */}
            <path
              d="M90 108 C90 58, 190 58, 190 108 Z"
              fill="#1f2228"
              stroke={`hsl(${currentHue}, 70%, 55%)`}
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <ellipse className="lamp-bulb" cx="140" cy="108" rx="46" ry="9" />

            {/* Pull Cord (large invisible hit box makes tapping easy on mobile) */}
            <g
              className={`lamp-cord-group ${pulled ? "is-pulled" : ""}`}
              onClick={handlePull}
              role="button"
              tabIndex={0}
              aria-label="Pull lamp cord to toggle light and change color"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handlePull();
              }}
            >
              <rect x="150" y="108" width="52" height="125" fill="transparent" />
              <line x1="176" y1="108" x2="176" y2="195" stroke={`hsl(${currentHue}, 85%, 65%)`} strokeWidth="2.5" />
              <circle className="cord-bead" cx="176" cy="202" r="9" fill="#14161b" stroke={`hsl(${currentHue}, 90%, 65%)`} strokeWidth="3.5" />
            </g>
          </svg>

          <div className="lamp-hint">
            {isOn ? "Tap cord to change color or turn off" : "Tap the cord to turn on"}
          </div>
        </div>

        <div className="auth-card">{children}</div>
      </div>
    </div>
  );
}