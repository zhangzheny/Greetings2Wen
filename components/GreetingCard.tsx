import React from 'react';
import { AppState } from '../types';

interface GreetingCardProps {
  isOpen: boolean;
  onClose: () => void;
}

const GreetingCard: React.FC<GreetingCardProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-all duration-700">
      <div 
        className="relative bg-[#fffdf5] w-full max-w-lg p-8 md:p-12 shadow-2xl rounded-xl border border-gold-300 transform transition-all duration-700 animate-in fade-in zoom-in-95"
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 30px rgba(197, 160, 89, 0.3)'
        }}
      >
        {/* Decorative Corner Elements */}
        <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-gold-500 opacity-50"></div>
        <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-gold-500 opacity-50"></div>
        <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-gold-500 opacity-50"></div>
        <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-gold-500 opacity-50"></div>

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gold-700 hover:text-gold-500 transition-colors font-serif text-2xl"
        >
          &times;
        </button>

        <div className="text-center space-y-6 font-sc text-emerald-900">
          <div className="mb-8">
            <span className="text-4xl">🎄</span>
          </div>
          
          <h2 className="text-2xl font-bold font-serif text-gold-700 tracking-wider">
            To: 文睿
          </h2>
          
          <div className="text-lg leading-relaxed opacity-90">
            <div className="space-y-2 mb-6">
              <p>感谢你孜孜不倦，每天激励我不断前行；</p>
              <p>感谢你的明信片与心意小礼，每天都为我注入满满的暖意；</p>
              <p>感谢你分享“晓看天色暮看云”，每天让我感受到了美好。</p>
            </div>
            
            <p className="font-medium">
              期待我们未来能共赏更多人生美景！
            </p>
          </div>

          <div className="pt-8 border-t border-gold-300/30">
            <p className="text-xl font-bold font-serif text-gold-700">
              祝圣诞快乐，新年快乐！
            </p>
            <p className="mt-4 font-script text-2xl text-emerald-800 italic font-serif">
              - ZZ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GreetingCard;