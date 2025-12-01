import Ima from "./utils/Ima";
import Typewriter from "./utils/Typewriter";
import { motion } from 'framer-motion'

export default function Home() {
    return (
        <section className="grid grid-cols-1 sm:justify-center md:grid-cols-2 w-full min-h-screen px-6 items-center snap-start text-white mx-auto max-w-7xl">
            <div className="col-span-1">
                <div className="mb-8">
                <Ima />


                <h1 className="font-jersey text-4xl sm:text-7xl">
                <Typewriter speed={80}>DESIGNER GRAPHIC</Typewriter>
                </h1>
                <h1 className="font-jersey text-4xl sm:text-7xl">
                <Typewriter speed={80}>& DEVELOPER</Typewriter>
                </h1>
                </div>
            </div>
            <div className="mb-8 col-span-1 font-grotesk text-base md:text-lg space-y-6 text-center md:text-right">
                <p>
                    Hello! I'm <span className="font-jersey">[ Nekoyu ]</span>, a passionate creative designer and developer. I specialize in crafting visually stunning designs and building seamless web experiences. Let's work together to bring your ideas to life!
                </p>
                <button className="text-lg font-bold border rounded-full px-6 py-2">Contact Me</button>
            </div>
        </section>
    );
}
