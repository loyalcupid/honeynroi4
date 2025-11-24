import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ResultCard } from './components/ResultCard';
import { getCoffeeRecommendation } from './services/geminiService';
import { UserContext, CoffeeRecommendation } from './types';

function App() {
  const [step, setStep] = useState<'input' | 'result'>('input');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<CoffeeRecommendation | null>(null);

  const handleFormSubmit = async (data: UserContext) => {
    setLoading(true);
    try {
      const result = await getCoffeeRecommendation(data);
      setRecommendation(result);
      setStep('result');
    } catch (error) {
      console.error("Failed to get recommendation", error);
      alert("죄송합니다. 커피 추천을 가져오는데 실패했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep('input');
    setRecommendation(null);
  };

  return (
    <div className="min-h-screen bg-coffee-50 text-coffee-900 font-sans selection:bg-coffee-200 selection:text-coffee-900">
      <div className="max-w-xl mx-auto min-h-screen flex flex-col p-6">
        
        {/* Header */}
        <header className="py-8 text-center">
          <div className="inline-block p-3 rounded-full bg-white shadow-md mb-4 animate-float">
            <span className="text-4xl" role="img" aria-label="coffee">☕</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-coffee-900 mb-2">
            오늘의 추천커피
          </h1>
          <p className="text-coffee-600">
            기분, 날씨, 할 일에 딱 맞는 커피를 찾아드려요
          </p>
        </header>

        {/* Main Content */}
        <main className="flex-grow flex flex-col justify-center pb-12">
          {step === 'input' && (
            <div className="bg-white rounded-3xl shadow-xl shadow-coffee-100/50 p-6 md:p-8 border border-white">
              <InputForm onSubmit={handleFormSubmit} isLoading={loading} />
            </div>
          )}

          {step === 'result' && recommendation && (
            <ResultCard recommendation={recommendation} onReset={handleReset} />
          )}
        </main>

        {/* Footer */}
        <footer className="text-center text-xs text-coffee-400 py-4">
          <p>Powered by Google Gemini 2.5 Flash</p>
          <p className="mt-1">&copy; 2024 오늘의 추천커피</p>
        </footer>
      </div>
    </div>
  );
}

export default App;