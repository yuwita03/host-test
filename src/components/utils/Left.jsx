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
  "reactjs.svg",
  "laravel2.svg",
  "mongodb.svg",
  "mysql-icon.svg",
  "tailwind.svg",
  "bootstrap.svg",
].map((src, i) => (
  <div key={i} className="w-10 flex items-center justify-center">
    <img
      src={`${import.meta.env.BASE_URL}svg/${src}`}
      alt=""
      className="w-full h-full object-contain"
    />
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
