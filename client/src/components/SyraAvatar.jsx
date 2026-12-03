import React, { useEffect, useState } from "react";
import "./SyraAvatar.css";

export default function SyraAvatar({
  speaking = false,
  listening = false,
  height = "100%",
}) {
  const [mouthOpen, setMouthOpen] = useState(false);

  useEffect(() => {
    if (!speaking) {
      setMouthOpen(false);
      return;
    }

    let timer;

    const animate = () => {
      setMouthOpen(Math.random() > 0.35);
      timer = setTimeout(animate, 100 + Math.random() * 120);
    };

    animate();

    return () => clearTimeout(timer);
  }, [speaking]);

  return (
    <div
      className={`syra-stage ${
        speaking ? "speaking" : ""
      } ${listening ? "listening" : ""}`}
      style={{ height }}
    >
      <div className="syra-hologram">
        <div className="syra-ring ring-one" />
        <div className="syra-ring ring-two" />
        <div className="syra-ring ring-three" />

        <img
          src="/images/syra-avatar.jpg"
          alt="SYRA AI"
          className="syra-character"
          draggable="false"
        />

        <div className={`syra-mouth ${mouthOpen ? "open" : ""}`} />

        <div className="syra-glow" />
        <div className="syra-scanline" />
      </div>

      <div className="syra-status">
        <span className="syra-status-light" />
        {speaking
          ? "SYRA IS SPEAKING"
          : listening
          ? "SYRA IS LISTENING"
          : "SYRA ONLINE"}
      </div>
    </div>
  );
}