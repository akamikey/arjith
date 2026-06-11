import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Play, Download, Smartphone, Volume2, VolumeX, SkipForward, Pause, ChevronRight } from "lucide-react";

interface Scene {
  image: string;
  text: string;
  voiceover: string;
}

interface Reel {
  id: string;
  title: string;
  category: string;
  scenes: Scene[];
}

const reelsData: Reel[] = [
  {
    id: "reel-1",
    title: "Degree Alone Is Not Enough",
    category: "Career Urgency",
    scenes: [
      {
        image: "/src/assets/images/frustrated_graduate_1781192089324.jpg",
        text: "Engineering Degree Completed… But No Job?",
        voiceover: "Thousands of students complete engineering every year… but industries need practical skills."
      },
      {
        image: "/src/assets/images/plc_panel_1781192104304.jpg",
        text: "Industry Needs Automation Skills",
        voiceover: "Manufacturing industries are searching for candidates who can handle PLC, HMI, SCADA, industrial wiring and troubleshooting."
      },
      {
        image: "/src/assets/images/hero_lab_1781192058185.jpg",
        text: "Learn With Real Hardware",
        voiceover: "At Arjit Automation Tek, learn with real industrial hardware and hands-on practice."
      },
      {
        image: "/src/assets/images/success_engineer_1781192073478.jpg",
        text: "Become Industry Ready",
        voiceover: "Don't just complete your degree. Build your career. Join Industrial Automation Training Today."
      }
    ]
  },
  {
    id: "reel-2",
    title: "Companies Hire Skills",
    category: "Real Truth",
    scenes: [
      {
        image: "/src/assets/images/frustrated_graduate_1781192089324.jpg",
        text: "Companies Don't Hire Certificates…",
        voiceover: "Companies Don't Hire Certificates. They Hire Skills. Can you read electrical drawings? Can you wire a PLC panel?"
      },
      {
        image: "/src/assets/images/plc_panel_1781192104304.jpg",
        text: "Can You Troubleshoot Sensors?",
        voiceover: "Can you troubleshoot sensors? Can you program PLC? These are the skills industries actually expect from you."
      },
      {
        image: "/src/assets/images/hero_lab_1781192058185.jpg",
        text: "Get Trained Practically",
        voiceover: "Stop waiting for miracles. Get trained practically at Arjit Automation Tek and move from technician to professional."
      }
    ]
  },
  {
    id: "reel-3",
    title: "Future of Manufacturing",
    category: "Industry Trends",
    scenes: [
      {
        image: "/src/assets/images/plc_panel_1781192104304.jpg",
        text: "Factories are becoming smarter...",
        voiceover: "Factories are becoming smarter every day. Automation is changing the face of manufacturing globally."
      },
      {
        image: "/src/assets/images/success_engineer_1781192073478.jpg",
        text: "High Demand for Automation",
        voiceover: "PLC Engineers and Automation Technicians are becoming essential. Start your journey into Industrial Automation today."
      },
      {
        image: "/src/assets/images/hero_lab_1781192058185.jpg",
        text: "Arjit Automation Tek",
        voiceover: "Practical Training. Real Hardware. Industry Skills. DM 'AUTOMATION' to start your professional journey."
      }
    ]
  }
];

export const VideoSection = () => {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const currentReel = reelsData[activeReelIdx];
  const scenes = currentReel.scenes;

  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentScene((prev) => {
          if (prev === scenes.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 7000);
    } else {
      window.speechSynthesis.cancel();
    }
    return () => {
      clearInterval(timer);
      window.speechSynthesis.cancel();
    };
  }, [isPlaying, scenes.length]);

  useEffect(() => {
    if (isPlaying && !isMuted) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(scenes[currentScene].voiceover);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  }, [currentScene, isPlaying, isMuted, scenes]);

  const handleDownload = () => {
    alert(`Downloading Master Reel: ${currentReel.title} (9:16 High Contrast Video)`);
  };

  const togglePlay = () => {
    if (currentScene === scenes.length - 1) {
      setCurrentScene(0);
    }
    setIsPlaying(!isPlaying);
  };

  const changeReel = (newIdx: number) => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentScene(0);
    setActiveReelIdx(newIdx);
  };

  return (
    <section id="video" className="py-24 bg-slate-50 overflow-hidden relative">
      {/* Decorative light background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-slate-200/50"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-slate-200/50"></div>
        <div className="absolute top-1/3 left-0 w-full h-px bg-slate-200/50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-block px-3 py-1 rounded-lg bg-blue-100 text-blue-700 text-[10px] font-black uppercase tracking-widest mb-6"
            >
              Marketing Campaign Preview
            </motion.span>
            <h2 className="text-4xl lg:text-5xl font-sans font-extrabold text-slate-900 mb-8 leading-tight tracking-tight">
              Curiosity Engine: <br />
              <span className="text-blue-600">Reels That Convert.</span>
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-lg">
              Our training institute uses cinematic storytelling to highlight industry gaps. Select a reel script below to experience the automation journey.
            </p>
            
            <div className="grid grid-cols-1 gap-4 mb-10">
              {reelsData.map((reel, idx) => (
                <button
                  key={reel.id}
                  onClick={() => changeReel(idx)}
                  className={`flex items-center justify-between p-6 rounded-3xl border transition-all text-left group ${
                    activeReelIdx === idx 
                      ? "bg-white border-blue-200 shadow-xl shadow-blue-500/10 text-slate-900 ring-1 ring-blue-100" 
                      : "bg-white/50 border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className={`text-[10px] uppercase font-black mb-1 ${activeReelIdx === idx ? "text-blue-600" : "text-slate-400"}`}>
                      {reel.category}
                    </div>
                    <div className="font-bold flex items-center gap-3">
                       {reel.title}
                       {activeReelIdx === idx && isPlaying && (
                         <div className="flex gap-1 items-end h-3">
                           <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 bg-blue-500 rounded-full" />
                           <motion.div animate={{ height: [8, 4, 8] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-blue-500 rounded-full" />
                           <motion.div animate={{ height: [6, 10, 6] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1 bg-blue-500 rounded-full" />
                         </div>
                       )}
                    </div>
                  </div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${activeReelIdx === idx ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"}`}>
                    {activeReelIdx === idx ? <ChevronRight className="w-5 h-5" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                  </div>
                </button>
              ))}
            </div>

            <button 
              onClick={handleDownload}
              className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold flex items-center gap-3 hover:bg-black transition-all shadow-xl shadow-slate-200"
            >
              <Download className="w-5 h-5" />
              Download Campaign Bundle
            </button>
          </div>

          <div className="order-1 lg:order-2 flex justify-center relative">
            {/* Phone Mockup Frame */}
            <div className="relative z-10 w-full max-w-[340px] aspect-[9/18] bg-white rounded-[4rem] p-4 border-[12px] border-slate-900 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.4)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-8 bg-slate-900 rounded-b-[2rem] z-20"></div>
              
              <div className="relative w-full h-full bg-black rounded-[3rem] overflow-hidden flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReelIdx + "-" + currentScene}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                  >
                    {/* Ken Burns Effect / Cinematic Animation */}
                    <motion.div
                      animate={{ 
                        scale: isPlaying ? [1.1, 1.25] : 1.1,
                        x: isPlaying ? [0, -15] : 0,
                      }}
                      transition={{ duration: 7, ease: "linear" }}
                      className="absolute inset-0"
                    >
                      <img 
                        src={scenes[currentScene].image} 
                        className="w-full h-full object-cover brightness-[0.7]"
                        referrerPolicy="no-referrer"
                      />
                    </motion.div>
                    
                    {/* Scene Texts */}
                    <div className="absolute inset-0 flex flex-col justify-end p-10 pb-36 z-10">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                      >
                         <h3 className="text-3xl font-sans font-black text-white leading-tight mb-4 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] tracking-tight">
                          {scenes[currentScene].text}
                        </h3>
                        <div className="flex items-center gap-2 mb-4">
                          <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
                          <span className="text-[10px] text-blue-400 font-black uppercase tracking-tighter">Professional Track</span>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Overlays */}
                <div className="absolute inset-0 z-30 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>

                {!isPlaying && currentScene === 0 && (
                  <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={togglePlay}
                      className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.5)] pointer-events-auto"
                    >
                      <Play className="w-10 h-10 text-white fill-current ml-1" />
                    </motion.button>
                  </div>
                )}

                {/* Vertical Interface */}
                <div className="absolute top-10 left-8 flex items-center gap-3 z-40">
                  <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-1">
                    <img src="/src/assets/images/plc_panel_1781192104304.jpg" className="w-full h-full object-cover rounded-xl" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-white leading-none">ARJIT AUTO</span>
                    <span className="text-[8px] text-white/60 font-bold">Industrial Training</span>
                  </div>
                </div>

                {/* Bottom Bar Controls */}
                <div className="absolute bottom-10 left-0 right-0 z-40 px-8 flex items-center justify-between">
                   <div className="flex gap-2">
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={togglePlay} 
                      className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center pointer-events-auto"
                    >
                      {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white" />}
                    </motion.button>
                    <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsMuted(!isMuted)} 
                      className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 flex items-center justify-center pointer-events-auto"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5 text-white" />}
                    </motion.button>
                   </div>
                   <motion.button 
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setCurrentScene((prev) => (prev + 1) % scenes.length)}
                      className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center pointer-events-auto shadow-lg shadow-blue-900/40 border border-blue-400/30"
                    >
                    <SkipForward className="w-5 h-5 text-white" />
                  </motion.button>
                </div>

                {/* Top Stories Progress */}
                <div className="absolute top-24 left-8 right-8 z-40 flex gap-1.5 px-2">
                  {scenes.map((_, idx) => (
                    <div key={idx} className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                      <motion.div 
                        className="h-full bg-blue-500"
                        initial={{ width: "0%" }}
                        animate={{ width: isPlaying && currentScene === idx ? "100%" : (currentScene > idx ? "100%" : "0%") }}
                        transition={{ duration: isPlaying && currentScene === idx ? 7 : 0, ease: "linear" }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Subtle light background elements */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50 rounded-full blur-[100px] -z-10"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-slate-100 rounded-full blur-[100px] -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

