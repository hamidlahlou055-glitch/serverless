
import React from 'react';
import { Share2, RefreshCw } from 'lucide-react';
import { QuizResult } from '../types';
import { ICON_MAP } from '../constants';

interface ResultCardProps {
  result: QuizResult;
  onReset: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onReset }) => {
  const handleShare = () => {
    const shareText = `${result.title}\n${result.description}\nاكتشف سر جاذبيتك أنت أيضاً!`;
    if (navigator.share) {
      navigator.share({
        title: 'سر جاذبيتك',
        text: shareText,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert('تم نسخ النتيجة! يمكنك مشاركتها الآن.');
      navigator.clipboard.writeText(shareText);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center border-4 border-purple-100 transform transition-all animate-[fadeIn_0.5s_ease-out]">
      <div className="flex justify-center mb-6 animate-float">
        {result.icon && ICON_MAP[result.icon]}
      </div>
      
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 leading-tight">
        {result.title}
      </h2>
      
      <p className="text-lg text-gray-600 mb-8 leading-relaxed">
        {result.description}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={handleShare}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-6 rounded-2xl transition-all active:scale-95 shadow-lg"
        >
          <Share2 size={20} />
          <span>مشاركة النتيجة</span>
        </button>
        
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-6 rounded-2xl transition-all active:scale-95 border border-gray-200"
        >
          <RefreshCw size={20} />
          <span>إعادة الاختبار</span>
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          شكراً لمشاركتك! هذا الاختبار للترفيه ونشر الإيجابية فقط.
        </p>
      </div>
    </div>
  );
};

export default ResultCard;
