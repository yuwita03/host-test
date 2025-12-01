import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Ima() {
  const fullText = "I'm a";
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 200); // SPEED KETIK

      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <motion.p
      className="text-sm md:text-base font-medium text-gray-400 tracking-widest flex items-center"
      transition={{ duration: 0.6 }}
    >
      {text}
      <span className="ml-1 w-[2px] h-5 bg-white inline-block animate-blink"></span>
    </motion.p>
  );
}
