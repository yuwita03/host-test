import Contact from "./Contact"

export default function Left() {
  return (
    <div className="col-span-2 p-6 h-full flex justify-between flex-col">
      
      <div>
        <h2 className="text-xl font-bold mb-4">Technologies</h2>

        <div className="mt-10">
          <h1>Frameworks</h1>
          <div className="flex flex-wrap gap-6 mt-2">
            {[
              "/svg/reactjs.svg",
              "/svg/laravel2.svg",
              "/svg/mongodb.svg",
              "/svg/mysql-icon.svg",
              "/svg/tailwind.svg",
              "/svg/bootstrap.svg",
            ].map((src, img) => (
              <div key={img} className="w-10 flex items-center justify-center">
                <img src={`/host-test${src}`} alt="" className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h1>App for Design</h1>
          <div className="flex flex-wrap gap-6 mt-2">
            {[
              "/svg/illustrator.svg",
              "/svg/photoshop.svg",
              "/svg/figma.svg",
            ].map((src, img) => (
              <div key={img} className="w-10 flex items-center justify-center">
                <img src={src} alt="" className="h-full w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
        
      </div>
      <div>

      <h2 className="">Contact Me</h2>
      <Contact />
      </div>
      


    </div>
  )
}
