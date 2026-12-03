
import { useEffect, useState } from "react";

function Loader({ message = "Loading", fullScreen = true }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += Math.random() * 9 + 3;

      if (value >= 90) {
        value = 90;
        clearInterval(interval);
      }

      setProgress(Math.round(value));
    }, 180);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        .nock-loader {
          --loader-bg: #fbfaf7;
          --loader-text: #292d26;
          --loader-muted: #888b81;
          --loader-accent: #52664f;
          --loader-line: #e8e7df;

          font-family: 'Manrope', sans-serif;
          background: var(--loader-bg);
          color: var(--loader-text);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          min-height: 100%;
        }

        .nock-loader.full-screen {
          position: fixed;
          inset: 0;
          z-index: 9999;
          min-height: 100vh;
          min-height: 100dvh;
        }

        .nock-loader-content {
          width: min(240px, 75%);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .nock-loader-logo {
          font-size: 37px;
          font-weight: 800;
          letter-spacing: -3px;
          line-height: 1;
          color: var(--loader-text);
        }

        .nock-loader-logo span {
          color: var(--loader-accent);
        }

        .nock-loader-track {
          width: 100%;
          height: 2px;
          margin-top: 34px;
          overflow: hidden;
          background: var(--loader-line);
        }

        .nock-loader-progress {
          height: 100%;
          background: var(--loader-accent);
          transition: width 300ms ease;
        }

        .nock-loader-message {
          margin-top: 13px;
          color: var(--loader-muted);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.3px;
          text-transform: uppercase;
        }

        @media (prefers-reduced-motion: reduce) {
          .nock-loader-progress {
            transition: none;
          }
        }
      `}</style>

      <div
        className={`nock-loader ${fullScreen ? "full-screen" : ""}`}
        role="status"
        aria-label={message}
      >
        <div className="nock-loader-content">
          <div className="nock-loader-logo">
            nock<span>.</span>
          </div>

          <div
            className="nock-loader-track"
            role="progressbar"
            aria-label="Loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="nock-loader-progress"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="nock-loader-message">{message}</p>
        </div>
      </div>
    </>
  );
}

export default Loader;
