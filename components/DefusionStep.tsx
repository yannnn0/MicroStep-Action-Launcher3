import React, { useState } from 'react';
import { StepProps } from '../types';
import { generateFearNames } from '../services/gemini';
import { Ghost, ArrowRight } from 'lucide-react';

export const DefusionStep: React.FC<StepProps> = ({ onNext, state, updateState, language }) => {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const t = {
    en: {
      step: "Step 1: Cognitive Defusion",
      title: "Give the fear a name.",
      desc: "Recognize that you are not your thoughts. What is the \"worst case\" thought stopping you right now?",
      label: "What are you afraid will happen?",
      placeholder: "e.g., If I do this badly, everyone will think I'm incompetent...",
      nameLabel: "Now, give this fear a silly name:",
      aiButton: "AI Suggest",
      thinking: "Thinking...",
      namePlaceholder: "e.g., The Grumpy Clown",
      tip: "Next time this thought comes up, say: \"Oh, that's just",
      tipEnd: "talking again.\"",
      button: "Next: Make it Small"
    },
    zh: {
      step: "第一步：认知解离",
      title: "给恐惧起个名字。",
      desc: "意识到你并不等同于你的想法。是什么“最坏的情况”阻碍了你？",
      label: "你害怕发生什么？",
      placeholder: "例如：如果我做不好，大家会觉得我很无能...",
      nameLabel: "现在，给这个恐惧起个滑稽的名字：",
      aiButton: "AI 建议",
      thinking: "思考中...",
      namePlaceholder: "例如：爱抱怨的小丑",
      tip: "下次这个想法出现时，对自己说：“哦，那只是",
      tipEnd: "又在胡说八道了。”",
      button: "下一步：极简拆解"
    }
  }[language];

  const handleGenerateNames = async () => {
    if (!state.fear) return;
    setLoading(true);
    const names = await generateFearNames(state.fear, language);
    setSuggestions(names);
    setLoading(false);
  };

  const selectName = (name: string) => {
    updateState({ fearName: name });
  };

  return (
    <div className="flex flex-col min-h-screen p-6 max-w-2xl mx-auto pt-20 animate-fade-in">
      <div className="flex items-center space-x-2 text-blue-600 font-medium mb-2">
        <Ghost className="w-5 h-5" />
        <span>{t.step}</span>
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.title}</h2>
      <p className="text-gray-600 mb-8">
        {t.desc}
      </p>

      <div className="space-y-6 w-full">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.label}
          </label>
          <textarea
            className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-0 transition-colors bg-white shadow-sm resize-none"
            rows={3}
            placeholder={t.placeholder}
            value={state.fear}
            onChange={(e) => updateState({ fear: e.target.value })}
          />
        </div>

        {state.fear && (
          <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700">
                {t.nameLabel}
              </label>
              <button
                onClick={handleGenerateNames}
                disabled={loading}
                className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center font-medium"
              >
                <span className="text-xs mr-1">
                {loading ? "⏳" : "✨"}
                </span>
                <span>{loading ? t.thinking : t.aiButton}</span>
              </button>
            </div>

            {suggestions.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {suggestions.map((name) => (
                  <button
                    key={name}
                    onClick={() => selectName(name)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                      state.fearName === name
                        ? 'bg-indigo-100 text-indigo-700 border-indigo-300'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}

            <input
              type="text"
              className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-0 transition-colors bg-white shadow-sm"
              placeholder={t.namePlaceholder}
              value={state.fearName}
              onChange={(e) => updateState({ fearName: e.target.value })}
            />
          </div>
        )}
      </div>

      <div className="mt-auto pt-8 pb-6">
        <div className="bg-blue-50 p-4 rounded-lg mb-6 text-sm text-blue-800">
          💡 <strong>Tip:</strong> {t.tip} <strong>{state.fearName || (language === 'zh' ? '小丑' : 'the clown')}</strong> {t.tipEnd}
        </div>
        <button
          onClick={onNext}
          disabled={!state.fearName}
          className="w-full flex items-center justify-center px-6 py-4 text-lg font-semibold text-white bg-gray-900 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-all"
        >
          {t.button}
          <ArrowRight className="ml-2 w-5 h-5" />
        </button>
      </div>
    </div>
  );
};