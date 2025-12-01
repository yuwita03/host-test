import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Work from "./components/Works"
import SpotlightCursor from "./components/Spotlight.jsx"

import './index.css'

import works from "../works-data.js"

function App() {

   

  return (
    <>
    <Navbar className="fixed top-0 left-0 w-full z-50"/>
    <div className="md:px-16 lg:px-32 xl:px-32 md:px-24 h-screen w-screen overflow-y-auto snap-y snap-mandatory no-scrollbar bg-gradient-to-r from-[#020617] via-[#3B1B7A] to-[#6D28D9]">
      <Home />
      <Work works={works} />
    </div>
      <SpotlightCursor />

    </>
  )
}

export default App
