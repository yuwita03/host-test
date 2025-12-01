
import Right from "./utils/Right";
import Left from "./utils/Left";

export default function Work({ works }) {
  return (
    <div className="mx-auto max-w-7xl min-h-screen snap-start grid grid-cols-5 gap-12 text-white font-grotesk">
      <div className="col-span-2 p-6">
        <Left />
      </div>
        <div className="col-span-3 h-screen overflow-y-auto p-5 no-scrollbar">
        <p>I love building clean, responsive, and good-looking web interfaces. Most of my projects are focused on front-end development—turning ideas or designs into real, usable experiences.I’ve worked on things like landing pages, small web apps, reusable components, dashboards, and a few full-stack experiments.</p> 
        <br /> 
        <p>I enjoy keeping things simple, fast, and easy to use.This section basically shows the stuff I’ve built, the skills I’m learning, and what I can bring to a project.</p> 
        <br /> 
        <p>These are all my experiences, works and what I can do. </p>

        <h1 className="text-3xl py-2 flex justify-center">Website</h1>
        <Right works={works}/>
      </div>
    </div>
  );
}
