import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { LLMInteractiveAnimation } from "./LLMInteractiveAnimation";
import { Upload, Code2, Puzzle } from "lucide-react";

const rotatingTexts = [
  "dashboard.",
  "website.",
  "mobile app.",
  "SaaS product.",
  "internal tool.",
  "landing page."
];

export function HeroSection() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % rotatingTexts.length);
        setIsVisible(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTemplates = () => {
    const templatesElement = document.querySelector('.templates-section');
    if (templatesElement) {
      templatesElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      scrollToFeatures();
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-2 sm:px-4 overflow-hidden bg-gradient-to-br from-white via-blue-50 to-blue-200 dark:from-blue-950 dark:via-blue-900 dark:to-blue-800 transition-colors duration-300">
      {/* Soft Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-blue-100/80 to-blue-200/80 dark:from-blue-950/80 dark:via-blue-900/80 dark:to-blue-800/80" />
      
      {/* Interactive LLM Animation */}
      <LLMInteractiveAnimation />
      
      {/* Organic Floating Shapes - Orange and Amber theme */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-200/60 dark:bg-blue-900/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-[10%] right-[-10%] w-[400px] h-[400px] bg-blue-100/50 dark:bg-blue-800/30 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "0.5s" }} />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-blue-300/40 dark:bg-blue-700/30 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-[-5%] right-[10%] w-[450px] h-[450px] bg-blue-300/50 dark:bg-blue-900/30 rounded-full blur-[110px] animate-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] bg-blue-200/40 dark:bg-blue-800/30 rounded-full blur-[90px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-2xl sm:max-w-3xl md:max-w-5xl mx-auto pointer-events-none px-2 sm:px-0">
        <h1 className="font-bold bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 dark:from-blue-300 dark:via-blue-200 dark:to-blue-100 bg-clip-text text-transparent text-2xl xs:text-3xl sm:text-4xl md:text-6xl lg:text-7xl leading-tight mb-4 sm:mb-6 tracking-tight">
          Think It. Type It. Launch It.
        </h1>
        
        {/* Rotating Text Section */}
        <div className="mb-8">
          <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-blue-900 dark:text-white mb-2">
            Build production-ready
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 min-h-[40px] sm:min-h-[60px] md:min-h-[80px]">
            <span 
              className={`text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 dark:from-blue-400 dark:via-blue-300 dark:to-blue-200 bg-clip-text text-transparent transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            >
              {rotatingTexts[currentTextIndex]}
            </span>
            <span className="text-3xl md:text-5xl lg:text-6xl font-bold text-blue-600 dark:text-blue-400 animate-pulse">|</span>
          </div>
        </div>

        {/* Input Section */}
        <div className="mb-6 sm:mb-8 pointer-events-auto w-full">
          <p className="text-base sm:text-xl md:text-2xl text-blue-700 dark:text-blue-200 mb-4 sm:mb-6 font-medium">
            What can I build for you today?
          </p>
          <div className="max-w-full sm:max-w-3xl mx-auto bg-white dark:bg-blue-900 rounded-2xl shadow-2xl p-2 sm:p-3 border-2 border-blue-200 dark:border-blue-700">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Describe your project... (e.g., A social media dashboard with analytics)"
                className="flex-1 px-4 py-3 sm:px-6 sm:py-4 rounded-xl bg-transparent text-blue-900 dark:text-white placeholder-blue-400 dark:placeholder-blue-300 focus:outline-none text-base sm:text-lg"
                onKeyDown={handleInputKeyDown}
              />
                <Button 
                  onClick={scrollToFeatures}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-medium shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 cursor-pointer whitespace-nowrap"
                >
                  Build Now
                </Button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-6 sm:mb-8 pointer-events-auto">
          <button onClick={scrollToFeatures} className="flex items-center gap-1 sm:gap-2 px-4 py-2 sm:px-5 sm:py-3 bg-white/80 dark:bg-blue-900/80 backdrop-blur-sm rounded-xl border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-lg transition-all duration-300 group text-xs sm:text-base">
            <Upload className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
            <span className="text-blue-700 dark:text-blue-200 font-medium">Import</span>
          </button>
          <button onClick={scrollToTemplates} className="flex items-center gap-1 sm:gap-2 px-4 py-2 sm:px-5 sm:py-3 bg-white/80 dark:bg-blue-900/80 backdrop-blur-sm rounded-xl border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-lg transition-all duration-300 group text-xs sm:text-base">
            <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
            <span className="text-blue-700 dark:text-blue-200 font-medium">Frameworks</span>
          </button>
          <button onClick={scrollToFeatures} className="flex items-center gap-1 sm:gap-2 px-4 py-2 sm:px-5 sm:py-3 bg-white/80 dark:bg-blue-900/80 backdrop-blur-sm rounded-xl border border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-lg transition-all duration-300 group text-xs sm:text-base">
            <Puzzle className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
            <span className="text-blue-700 dark:text-blue-200 font-medium">Integrations</span>
          </button>
        </div>

        {/* Subtext */}
        <p className="text-xs sm:text-sm md:text-base text-blue-600 dark:text-blue-200 max-w-xs sm:max-w-2xl mx-auto">
          From concept to production-ready solutions in minutes. AI-powered development that understands your vision.
        </p>
      </div>

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none z-0 dark:opacity-20" />
    </section>
  );
}