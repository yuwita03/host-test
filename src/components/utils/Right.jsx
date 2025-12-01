import { useRef } from "react";
import { motion } from 'framer-motion'

export default function Right({ works }) {
  const itemRefs = useRef([]);
  const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

    return (
<div>
  {works.map((work, index) => (
    <motion.a
      key={index}
      ref={(el) => (itemRefs.current[index] = el)}
      data-index={index}
      href="/"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: "easeOut"
      }}
      className="mb-6 flex gap-3 hover:bg-blue-300 p-3 rounded-lg cursor-pointer"
    >
      <div>
        <h3 className="text-xl font-semibold">
          {work.title} ({work.year})
        </h3>
        <p className="italic">{work.category}</p>
        <p className="mt-2">{work.description}</p>
      </div>
    </motion.a>
  ))}
</div>

    )
}