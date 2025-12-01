import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Typewriter({ children, speed = 50 }) {
  const text = typeof children === "string" ? children : "";
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="inline-block"
    >
      {displayed}
    </motion.span>
  );
}
