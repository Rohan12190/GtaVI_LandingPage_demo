import { useGSAP } from "@gsap/react";
import React, { useState, useEffect } from "react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

function App() {
  let [showContent, setShowContent] = useState(false);
  
  useEffect(() => {
    // Hide scrollbars only during initial animation
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    
    // Enable scrolling after animations complete
    const timer = setTimeout(() => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }, 4000); // Adjust timing based on your animation duration
    
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);
  
  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotation: 30,
      duration: 2,
      ease: "power4.inOut",
      transformOrigin: "50% 50%",
    });
    tl.to(".vi-mask-group", {
      scale: 15,
      duration: 2,
      delay: -1.8,
      transformOrigin: "50% 50%",
      ease: "expo.inOut",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          gsap.to(".svg", {
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
            onComplete: () => {
              document.querySelector(".svg")?.remove();
            }
          });
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if(!showContent) return;

    gsap.from(".main" ,{
      rotate:"-10deg",
      scale:1.7,
      duration:2,
      delay:-.8,
      ease:"expo.inOut"
    })
    gsap.from(".sky" ,{
      rotate:"-5deg",
      scale:1.7,
      duration:2,
      delay:-.6,
      ease:"expo.inOut"
    })
    gsap.from(".bg" ,{
      rotate:"-5deg",
      scale:1.7,
      duration:2,
      delay:-.6,
      ease:"expo.inOut"
    })
    gsap.from(".text" ,{
      opacity:0,
      duration:2,
      delay:-.6,
      ease:"expo.inOut"
    })
    gsap.to(".character", {
      scale: .8,
      x: "-50%",
      bottom: "-25%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".imagediv .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".imagediv .sky", {
        x: xMove * 1.2,
      });
      gsap.to(".imagediv .bg", {
        x: xMove * 1.2,
      });
    });
  }, [showContent]);

  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          
          {/* Image with mask applied */}
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
          
          {/* Stroke-only text on top for white border */}
          <g className="vi-mask-group">
            <text
              x="50%"
              y="50%"
              fontSize="250"
              textAnchor="middle"
              fill="none"
              stroke="white"
              strokeWidth="3"
              dominantBaseline="middle"
              fontFamily="Arial Black"
            >
              VI
            </text>
          </g>
        </svg>
      </div>

      {showContent && (
        <div className="main w-full h-screen">
          <div className="landing overflow-hidden w-full h-screen bg-black ">
            <div className="navbar w-full p-7 z-[10] absolute top-0 left-0">
              <div className="logo flex gap-5 items-center">
                <div className="lines flex flex-col gap-1">
                  <div className="w-9 h-[4px] bg-white"></div>
                  <div className="w-7 h-[4px] bg-white"></div>
                  <div className="w-5 h-[4px] bg-white"></div>
                </div>
                <h3 className="text-white text-3xl">Rockstar</h3>
              </div>
            </div>

            <div className="imagediv overflow-hidden relative w-full h-screen">
              <img
                className="w-full sky scale-[1.2] h-full object-cover absolute top-0 left-0"
                src="./sky.png"
                alt=""
              />
              <img
                className="w-full h-full bg scale-[1.1] object-cover absolute top-0 left-0"
                src="./bg.png"
                alt=""
              />

              <div className="text text-white top-10 left-1/2 -translate-x-1/2 absolute flex flex-col gap-3">
                <h1 className="text-[8rem] leadig-none -ml-10 ">grand</h1>
                <h1 className="text-[8rem] leading-none ml-17 ">theft</h1>
                <h1 className="text-[8rem] leading-none -ml-10 ">auto</h1>
              </div>
              
              <img
                className=" scale-[3] rotate-[-20deg] character -bottom-[150%] left-1/2 -translate-x-1/2 absolute top-0 left-0 "
                src="./girlbg.png"
                alt=""
              />

              <div className="navbtm text-white absolute bottom-0 left-0 w-full p-12 z-[20] bg-gradient-to-t from-black to-transparent">
                <div className="flex gap-3 items-center">
                  <i className="ri-arrow-down-line"></i>
                  <h3 className="font-serif text-md -mt-1">Scroll Down</h3>
                </div>
                <img
                  className="absolute top-1/2 left-1/2 h-[60px] opacity-[.7] -translate-x-1/2 -translate-y-1/2"
                  src="./ps5.png"
                  alt=""
                />
              </div>
            </div>
          </div>

          <div className="w-full h-screen bg-black flex items-center justify-center">
            <div className="bottomCntr w-full h-[80%] flex text-white">
              <div className="leftimg w-1/2 h-full relative">
                <img
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[.7]"
                  src="./imag.png"
                  alt=""
                />
              </div>

              <div className="rg w-[30%] py-18">
                <h1 className="text-4xl">Still Running,</h1>
                <h1 className="text-4xl">Not Hunting</h1>
                <p className="mt-10 text-medium font-[Helvetica_Now_Display]">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Distinctio possimus, asperiores nam, omnis inventore nesciunt
                  a architecto eveniet saepe, ducimus necessitatibus at
                  voluptate.
                </p>
                <p className="mt-3 text-medium font-[Helvetica_Now_Display]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                  eius illum fugit eligendi nesciunt quia similique velit
                  excepturi soluta tenetur illo repellat consectetur laborum
                  eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
                  autem sapiente.
                </p>
                <p className="mt-10 text-medium font-[Helvetica_Now_Display]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                  eius illum fugit eligendi nesciunt quia similique velit
                  excepturi soluta tenetur illo repellat consectetur laborum
                  eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
                  autem sapiente.
                </p>
                <button className="bg-yellow-500 px-5 py-5 text-black mt-10 text-xl">
                  Download Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;