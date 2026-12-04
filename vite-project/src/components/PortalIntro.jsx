import { useEffect, useState } from "react";
import StarfieldVideo from "./StarfieldVideo.jsx";
import "./PortalIntro.css";

export default function PortalIntro({ onEnter }) {
  const [isWaiting, setIsWaiting] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  function handlePointerMove(event) {
    const bounds = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--cursor-x",
      `${event.clientX - bounds.left}px`,
    );

    event.currentTarget.style.setProperty(
      "--cursor-y",
      `${event.clientY - bounds.top}px`,
    );

    event.currentTarget.style.setProperty("--cursor-bulge-opacity", "1");
  }

  function handlePointerLeave(event) {
    event.currentTarget.style.setProperty("--cursor-bulge-opacity", "0");
  }

  useEffect(() => {
    if (!isWaiting) return;

    const timeoutId = window.setTimeout(() => {
      setIsWaiting(false);
      setIsOpening(true);
    }, 1200);

    return () => window.clearTimeout(timeoutId);
  }, [isWaiting]);

  useEffect(() => {
    if (!isOpening) return;

    const timeoutId = window.setTimeout(() => {
      onEnter?.();
    }, 1500);

    return () => window.clearTimeout(timeoutId);
  }, [isOpening, onEnter]);

  return (
    <main
      aria-labelledby="portal-heading"
      className={`portal-intro ${
        isWaiting || isOpening ? "portal-intro--pulling" : ""
      } ${isOpening ? "portal-intro--opening" : ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div aria-hidden="true" className="portal-stars" />

      <StarfieldVideo />

      <div aria-hidden="true" className="portal-cursor-bulge" />

      <div className="portal-scene">
        <div className="portal-glow" />

        <div className="portal-arch">
          <div aria-hidden="true" className="portal-core" />

          <div aria-hidden="true" className="portal-door portal-door--left">
            <span className="portal-door__panel" />
          </div>

          <div aria-hidden="true" className="portal-door portal-door--right">
            <span className="portal-door__panel" />
          </div>

          <svg
            aria-hidden="true"
            className="portal-chain-wrap"
            preserveAspectRatio="none"
            viewBox="0 0 390 490"
          >
            <path
              className="portal-chain-wrap__shadow"
              d="M 0 228 H 390 V 262 H 0 Z"
            />

            <path
              className="portal-chain-wrap__links"
              d="M 0 228 H 390 V 262 H 0 Z"
            />
          </svg>
        </div>

        <span aria-hidden="true" className="portal-control-chain" />

        <button
          aria-label="Eshik zanjirini tortish"
          className="portal-side-button"
          disabled={isWaiting || isOpening}
          onClick={() => setIsWaiting(true)}
          type="button"
        >
          <span aria-hidden="true">↓</span>
        </button>
      </div>

      <div className="portal-copy">
        <p className="portal-eyebrow">DF_</p>

        <h1 id="portal-heading">Cosmosga xush kelibsiz</h1>

        <p aria-live="polite" className="portal-description">
          {isWaiting
            ? "Portal tayyorlanmoqda..."
            : isOpening
              ? "Portal ochilmoqda..."
              : "Yulduzlar sari yo‘l shu yerdan boshlanadi."}
        </p>

        {(isWaiting || isOpening) && (
          <div aria-live="polite" className="portal-loading" role="status">
            <span aria-hidden="true" className="portal-loading__spinner" />

            <span>
              {isOpening
                ? "Kosmosga yo‘l ochilmoqda"
                : "Kosmosga tayyorlanmoqda"}
            </span>

            <span aria-hidden="true" className="portal-loading__track" />
          </div>
        )}
      </div>
    </main>
  );
}
