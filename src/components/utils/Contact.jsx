import { FaGithub, FaInstagram, FaDiscord } from "react-icons/fa"
import { motion } from "framer-motion"

export default function Contact() {
    return (
        <div className="flex gap-5">
            <motion.a
              href=""
              whileHover={{ scale: 1.2 }}
            >
              <FaGithub className="text-white hover:text-blue-500 w-5 h-5" />
            </motion.a>

            <motion.a
              href=""
              whileHover={{ scale: 1.2 }}
            >
              <FaDiscord className="text-white hover:text-blue-500 w-5 h-5" />
            </motion.a>

            <motion.a
              href=""
              whileHover={{ scale: 1.2 }}
            >
              <FaInstagram className="text-white hover:text-blue-500 w-5 h-5" />
            </motion.a>
        </div>
    )
}
