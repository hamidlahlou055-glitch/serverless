
import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, BrainCircuit, Heart, ChevronLeft } from 'lucide-react';
import { AppState, QuizResult } from './types';
import { QUIZ_RESULTS } from './constants';
import ResultCard from './components/ResultCard';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.START);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [progress, setProgress] = useState(0);

  const startQuiz = useCallback(() => {
    setAppState(AppState.LOADING);
    setProgress(0);
    
    // Simulate analyzing process
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * QUIZ_RESULTS.length);
      setResult(QUIZ_RESULTS[randomIndex]);
      setAppState(AppState.RESULT);
    }, 2500);
  }, []);

  const resetQuiz = () => {
    setAppState(AppState.START);
    setResult(null);
    setProgress(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header / Logo */}
      <header className="fixed top-0 w-full py-6 px-4 flex justify-between items-center max-w-4xl">
        <div className="flex items-center gap-2 text-purple-700">
          <Sparkles className="w-6 h-6" />
          <h1 className="text-xl font-bold tracking-tight">سر جاذبيتك</h1>
        </div>
      </header>

      <main className="w-full flex flex-col items-center justify-center mt-12 mb-20">
        {appState === AppState.START && (
          <div className="text-center max-w-lg animate-[fadeIn_0.5s_ease-out]">
            <div className="relative inline-block mb-8">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <div className="relative bg-white p-6 rounded-full border-4 border-purple-50 shadow-inner">
                <Heart className="w-16 h-16 text-pink-500" />
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              اكتشف ما الذي يجعلك <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">مبهراً</span> للآخرين!
            </h2>
            
            <p className="text-xl text-gray-600 mb-10 leading-relaxed px-4">
              هل تساءلت يوماً عن سر انجذاب الناس إليك؟ أجب عن الاختبار السريع واكتشف قوتك الخفية الآن.
            </p>

            <button
              onClick={startQuiz}
              className="group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-200 bg-purple-600 font-pj rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 shadow-xl hover:bg-purple-700 active:scale-95"
            >
              <span className="text-xl">ابدأ الاختبار الآن</span>
              <ChevronLeft className="mr-2 w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            
            <div className="mt-12 flex items-center justify-center gap-6 text-gray-400">
              <div className="flex items-center gap-1">
                <Sparkles size={16} />
                <span className="text-sm font-medium">إيجابي 100%</span>
              </div>
              <div className="flex items-center gap-1">
                <BrainCircuit size={16} />
                <span className="text-sm font-medium">تحليل ذكي</span>
              </div>
            </div>
          </div>
        )}

        {appState === AppState.LOADING && (
          <div className="flex flex-col items-center text-center max-w-sm w-full">
            <div className="relative w-32 h-32 mb-8">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                  className="text-gray-200 stroke-current"
                  strokeWidth="8"
                  fill="transparent"
                  r="40"
                  cx="50"
                  cy="50"
                />
                <circle
                  className="text-purple-600 stroke-current transition-all duration-300 ease-linear"
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="transparent"
                  r="40"
                  cx="50"
                  cy="50"
                  strokeDasharray={`${progress * 2.51} 251`}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <BrainCircuit className="w-10 h-10 text-purple-600 animate-pulse" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-800 mb-2">جاري تحليل شخصيتك...</h3>
            <p className="text-gray-500 mb-6">نقوم الآن بمعالجة سماتك الفريدة واكتشاف سر جمالك</p>
            
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="text-sm font-bold text-purple-600">{progress}%</span>
          </div>
        )}

        {appState === AppState.RESULT && result && (
          <ResultCard result={result} onReset={resetQuiz} />
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 w-full py-4 text-center text-gray-400 text-xs bg-white/50 backdrop-blur-sm">
        جميع الحقوق محفوظة &copy; {new Date().getFullYear()} كويز سر جاذبيتك
      </footer>

      {/* Tailwind custom fade animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default App;
