import SkillCard from "./SkillCard";
import Navbar from "./Navbar";
import About from "./About";
import Experience from "./Experience";
import Contact from "./Contact";

import designer from "../assets/bgmmpremium.png";
import Work from "./Work";

function Dashboard() {
  return (
    <>
      <Navbar />
      <div className="bg-background">
        <div className="mx-6 py-12 md:mx-32 md:py-20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="w-full sm:w-1/2">
              <div className="flex flex-wrap items-center">
                <h1 className="font-semibold text-3xl text-whitenew mr-4">
                  I&apos;m
                </h1>
                <h2 className="text-4xl sm:text-5xl text-yellow">Aryan Dwivedi</h2>
              </div>

              <h3 className="mt-2 text-2xl sm:text-3xl text-white font-bold">
                Software Engineer
              </h3>
              <div className="mt-6 flex flex-wrap gap-4">
                <a href="#contact">
                  <button className="border-4 border-yellow rounded-lg text-whitenew text-xl font-bold px-8 py-2 bg-navColor">
                    Contact Me
                  </button>
                </a>
                <a href="#portfolio">
                  <button className="border-2 border-whitenew/40 hover:border-yellow rounded-lg text-whitenew text-xl font-semibold px-6 py-2.5 transition">
                    Selected Projects
                  </button>
                </a>
              </div>
            </div>
            <div className="w-full sm:w-1/2 flex justify-center lg:justify-end">
              <img
                className="hidden lg:block object-cover h-60 w-96 rounded-lg"
                src={designer}
                alt="Aryan Dwivedi"
              />
            </div>
          </div>

        </div>
        <About />
        <SkillCard />
        <Work />
        <Experience />
        <Contact />
      </div>
    </>
  );
}

export default Dashboard;
