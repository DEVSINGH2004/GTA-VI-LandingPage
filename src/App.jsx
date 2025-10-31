import React , { useState } from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

function App() {
  let [showContent, setShowContent] = useState(false);
  useGSAP(()=>{
    const tl = gsap.timeline();

    tl.to(".vi-mask-group",{
      duration:2,
      rotate:10,
      ease:"power4.easeinOut",
      transformOrigin:"50% 50%"
    })
    .to(".vi-mask-group",{
      scale:10,
      duration:2,
      delay:-1.8,
      ease:"expo",
      transformOrigin:"50% 50%",
      opacity:0,
      onUpdate : function(){
         if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      }
    })
  })

  useGSAP(()=>{
    if(!showContent) return;

    gsap.to(".main",{
      rotate:0,
      duration:2,
      scale:1,
      delay:"-1",
      ease:"Expo.easeInOut"
    })

    gsap.to(".sky",{
      rotate:0,
      duration:2,
      scale:1.1,
      delay:"-.8",
      ease:"Expo.easeInOut"
    })

    gsap.to(".bg",{
      rotate:0,
      duration:2,
      scale:1.1,
      delay:"-1",
      ease:"Expo.easeInOut"
    })

    gsap.to(".character",{
      rotate:0,
      duration:2,
      x:"-50%",
      bottom:"-55%",
      scale:.6,
      delay:"-1",
      ease:"Expo.easeInOut"
    })

     gsap.to(".text",{
      rotate:0,
      duration:2,
      
      scale:.7,
      delay:"-1",
      ease:"Expo.easeInOut"
    })


    const main = document.querySelector(".main");
    main?.addEventListener("mousemove",function(e){
      const xMove = (e.clientX/ window.innerWidth - 0.5) * 40;

      gsap.to(".imagediv .text",{
        x:`${xMove*0.2}%`
      })

      gsap.to(".sky",{
        x:xMove
      })

       gsap.to(".bg",{
        x:xMove*0.7
      })
    });
  },[showContent]);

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
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showContent && <div className='main w-full rotate-[-10deg] scale-[1.7]'>
        <div className='landing overflow-hidden relative w-full h-screen bg-black'>
          <div className="navbar absolute top-0 left-0 z-[10] w-full py-10 px-10">
              <div className="logo flex gap-7">
                <div className="lines flex flex-col gap-[5px]">
                  <div className="line w-15 h-2 bg-white"></div>
                  <div className="line w-8 h-2 bg-white"></div>
                  <div className="line w-5 h-2 bg-white"></div>
                </div>
                <h3 className="text-4xl -mt-[8px] leading-none text-white">
                  Rockstar
                </h3>
              </div>
            </div>
          <div className="imagediv relative w-full h-screen overflow-hidden">
            <img src="./sky.png" alt="" className="sky w-full h-full object-cover absolute top-0 left-0 scale-[1.5] rotate-[-20deg]" />
            <img src="./bg.png" alt="" className="bg w-full h-full object-cover absolute top-0 left-0 scale-[1.8] rotate-[-3deg]" />
            <div className="text text-white flex flex-col gap-3 absolute top-2 left-1/2 -translate-x-1/2 scale-[2] rotate-[-10deg]">
                <h1 className="text-[7rem] leading-none -ml-30">grand</h1>
                <h1 className="text-[7rem] leading-none ml-20">theft</h1>
                <h1 className="text-[7rem] leading-none -ml-30">auto</h1>
              </div>
            <img src="./girlbg.png" alt="" className='character absolute -bottom-[70%] left-1/2 -translate-x-1/2 scale-[1] rotate-[-10deg]' />
          </div>
          <div className="btmbar text-white absolute bottom-0 left-0 w-full py-10 px-10 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-4 items-center">
                <i className="text-3xl ri-arrow-down-line"></i>
                <h3 className="text-xl font-[Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                className="absolute h-[55px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                src="./ps5.png"
                alt=""
              />
              </div>
        </div>
        
        </div>}
    </>
  )
}

export default App
