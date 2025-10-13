import Heading from "@/components/Heading";
import SkillsFooter from "@/components/SkillsFotter";
import { Badge } from "@/components/ui/badge";
import { LightbulbIcon } from "lucide-react";
import Image from "next/image";
// import html from "../../../public/html.png";
// import css from "../../../public/css.png";
// import scss from "../../../public/scss.png";
// import js from "../../../public/js.png";
// import ts from "../../../public/ts.png";
// import react from "../../../public/react.png";
// import nextjs from "../../../public/nextjs.jpeg";
// import cplus from "../../../public/c++.jpeg";
// import tailwind from "../../../public/tailwindcss.png";
// import github from "../../../public/github.png";
// import vscode from "../../../public/vs.png";
// import vc from "../../../public/git.png";
// import lua from "../../../public/lua.png";
// import gd from "../../../public/godot.png";
// import python from "../../../public/python.png";
import { portfolioConfig } from "@/config/portfolio.config";
import FramerWrapper from "@/components/animation/FramerWrapper";
const skillPage = () => {
  // const language = [
  //   { alt: "html", Image: html },
  //   { alt: "css", img: css },
  //   { alt: "js", img: js },
  //   { alt: "ts", img: ts },
  //   { alt: "godot", img: gd },
  //   { alt: "python", img: python },
  //   { alt: "lua", img: lua },
  // ];
  // const framework = [
  //   { alt: "react", img: react },
  //   { alt: "nextjs", img: nextjs },
  //   { alt: "scss", img: scss },
  //   { alt: "tailwind", img: tailwind },
  //   { alt: "github", img: github },
  //   { alt: "vscode", img: vscode },
  //   { alt: "git", img: vc },
  // ];

  return (
    // SKILLS PAGE
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-hidden">
      <Badge variant="secondary" className="gap-1.5 py-1 text-lg">
        <LightbulbIcon className="h-4 w-4" />
        My Skills
      </Badge>
      <div className="flex flex-col gap-3">
        <Heading>My Technical Experience/Skills.</Heading>
        <FramerWrapper y={0} x={200}>
          <p className="font-poppins text-xl w-full text-primary max-sm:text-lg">
            Currently i am a junior and i have a solid understand of Lua, HTML5,
            CSS3, JavaScript, GDscript, React and Python, including responsive
            design principles. Moveover, my game project based on Godot Engine .
            I specialize in building web applications and sites using
            Javascript, Typescript, React, Nextjs & Node.
          </p>
        </FramerWrapper>
        
        <FramerWrapper className="block w-full" y={100} delay={0.32}>
          <h1 className="gap-2 text-2xl font-poppins text-primary font-semibold flex text_underline relative max-sm:text-xl mb-4">
            My Stats
          </h1>
          <div className="w-full h-fit flex-row flex flex-wrap items-center gap-x-40 lg:gap-x-20 gap-y-9 lg:justify-center xl:justify-center">
            <img
              src={portfolioConfig.skills.techCard[0].src}
              //src="http://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=MinhCreator&theme=2077"
              alt={portfolioConfig.skills.techCard[0].alt}
              height="300px"
              width="450px"
              loading="lazy"
            />
            <img
              src={portfolioConfig.skills.techCard[1].src}
             // src="https://github-readme-stats.vercel.app/api/top-langs/?username=MinhCreator&layout=donut&count_private=true&show_icons=true&theme=radical&hide_border=false"
              alt={portfolioConfig.skills.techCard[1].alt}
              height="298px"
              width="450px"
              loading="lazy"
            />
            {/* <SkillsFooter items={language} /> */}
          </div>
        </FramerWrapper>

         <FramerWrapper y={100} delay={0.3} className="block w-full">
          <h1 className="gap-2 text-2xl font-poppins text-primary font-semibold flex text_underline relative max-sm:text-xl mb-4">
            Programming Languages
          </h1>
          <div className="w-full grid grid-cols-7 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2 gap-4">
            <SkillsFooter items={portfolioConfig.skills.programmingLanguages} />
          </div>
        </FramerWrapper>

        <FramerWrapper className="block w-full" y={100} delay={0.32}>
          <h1 className="gap-2 text-2xl font-poppins text-primary font-semibold flex text_underline relative max-sm:text-xl mb-4">
            Framework/Libraries
          </h1>
          <div className="w-full grid grid-cols-7 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2 gap-4">
            <SkillsFooter items={portfolioConfig.skills.frameworks} />
          </div>
        </FramerWrapper>

        <FramerWrapper className="block w-full" y={100} delay={0.34}>
          <h1 className="gap-2 text-2xl font-poppins text-primary font-semibold flex text_underline relative max-sm:text-xl mb-4">
            Tools & Technologies
          </h1>
          <div className="w-full grid grid-cols-7 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2 gap-4">
            <SkillsFooter items={portfolioConfig.skills.tools} />
          </div>
        </FramerWrapper>

         <FramerWrapper className="block w-full" y={100} delay={0.34}>
          <h1 className="gap-2 text-2xl font-poppins text-primary font-semibold flex text_underline relative max-sm:text-xl mb-4">
            Tools & Technologies
          </h1>
          <div className="w-full grid grid-cols-7 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2 gap-4">
            <SkillsFooter items={portfolioConfig.skills.os} />
          </div>
        </FramerWrapper>

      </div>
    </div>
  );
};

export default skillPage;
