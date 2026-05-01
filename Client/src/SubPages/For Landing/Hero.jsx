import { ChevronDownIcon as ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="Hero">
      <div className="background">
        <div className="flex flex-col h-full gap-25 md:mt-20 items-center justify-center">
          <div className="text-2xl flex flex-col items-center justify-center">
            <h1 className="md:text-8xl text-6xl font-extrabold">THE DROP </h1>
            <h1 className="text-blue-300 md:text-8xl text-6xl italic font-extrabold">
              04: ARCHIVE
            </h1>
            <div className="btns mt-10">
              <a className={"btn1"}>SHOP THE DROP</a>
              <a href="#Collection" className="btn2">
                VIEW COLLECTION
              </a>
            </div>
          </div>
          <p className="animate-bounce text-gray-400 flex flex-col items-center gap-2 text-sm">
            Scroll <ArrowDown className="size-5" />
          </p>
        </div>
      </div>
      {/* <div className="background" />
        <div className="absolute top-1/4 left-1/2 flex flex-col gap-35 items-center justify-center">
            <div className="text-2xl flex flex-col items-center justify-center">
                <h1 className="text-8xl font-extrabold">THE DROP </h1>
                <h1 className="text-blue-300 text-8xl italic font-extrabold">04: ARCHIVE</h1>
                <div className="btns mt-10">
                    <a className={"btn1"}>Shop The Drop</a>
                    <a href={'#lookbook'} className={"btn2"}>View LookBook</a>
                </div>
            </div>
            <p className="animate-bounce text-gray-400 flex flex-col items-center gap-2 text-sm">Scroll <ArrowDown className="size-5"/></p>
        </div> */}
    </section>
  );
};

export default Hero;
