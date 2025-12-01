import { useState, useEffect } from "react";

export default function SpotlightCursor() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  useEffect(() => {
    const handleMove = (e) => {
      setX(e.clientX);
      setY(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        background: `radial-gradient(150px circle at ${x}px ${y}px, rgba(218, 203, 203, 0.15), transparent 70%)`,
      }}
    />
  );
}
