/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Sparkles, 
  HelpCircle, 
  Search, 
  ChevronRight, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Layers,
  Flame,
  RotateCcw,
  BookOpen
} from "lucide-react";
import { UserState, Language, Question } from "../types";
import { translations } from "../translations";

interface AIPracticeProps {
  userState: UserState;
  onUpdateUserState: React.Dispatch<React.SetStateAction<UserState>>;
  currentLang: Language;
}

export default function AIPractice({
  userState,
  onUpdateUserState,
  currentLang
}: AIPracticeProps) {
  const t = translations[currentLang];

  // Generator states
  const [themeInput, setThemeInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTheme, setActiveTheme] = useState("");
  const [questions, setQuestions] = useState<any[]>([]);

  // Quiz active progression states
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const handleGenerateQuiz = async () => {
    if (!themeInput.trim() || loading) return;

    const topic = themeInput.trim();
    setLoading(true);
    setQuizSubmitted(false);
    setSelectedAnswers({});
    setQuestions([]);
    setActiveTheme(topic);

    try {
      const res = await fetch("/api/gemini/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          theme: topic,
          language: currentLang
        })
      });

      const data = await res.json();
      if (data.questions && Array.isArray(data.questions)) {
        setQuestions(data.questions);
      } else {
        throw new Error("Invalid response format received from backend.");
      }
    } catch (err) {
      console.error("Failed generating AI assessment:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (qIdx: number, oIdx: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [qIdx]: oIdx
    }));
  };

  const handleSubmitQuiz = () => {
    let scoreCount = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        scoreCount++;
      }
    });

    const percent = Math.round((scoreCount / questions.length) * 100);
    setQuizScore(percent);
    setQuizSubmitted(true);

    // Award +30 XP bonus to student for completing an AI evaluation practice run
    onUpdateUserState(prev => ({
      ...prev,
      xp: prev.xp + 30
    }));
  };

  const handleResetPractice = () => {
    setThemeInput("");
    setActiveTheme("");
    setQuestions([]);
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="space-y-8 font-sans animate-in fade-in duration-300">
      
      {/* Intro descriptive Header */}
      <div className="space-y-2">
        <h2 className="text-xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-emerald-500 animate-pulse" />
          <span>{t.aiPractice}</span>
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed max-w-xl">
          Saisissez n'importe quel thème académique. L'API Gemini de notre serveur Express compose instantanément de nouvelles questions d'examens sur-mesure pour mesurer vos compétences.
        </p>
      </div>

      {questions.length === 0 ? (
        /* Generator input panel */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-150 dark:border-slate-800 p-8 shadow-sm space-y-6 max-w-xl">
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-gray-700 dark:text-gray-200">
              {t.themeQuizLabel}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={themeInput}
                onChange={(e) => setThemeInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleGenerateQuiz()}
                placeholder="ex: Les pointeurs en C, Flexbox CSS, Systèmes linéaires..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#020617] border border-gray-155 dark:border-slate-805 rounded-2xl text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                disabled={loading}
              />
            </div>
          </div>

          <button
            onClick={handleGenerateQuiz}
            disabled={!themeInput.trim() || loading}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:opacity-95 disabled:opacity-50 text-white font-bold text-sm cursor-pointer shadow-md shadow-emerald-500/10 transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                <span>{t.aiGeneratingQuiz}</span>
              </div>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>{t.generateQuizBtn}</span>
              </>
            )}
          </button>
        </div>
      ) : (
        /* Render Generated assessment form */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-150 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-8 max-w-2xl mx-auto">
          <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-4">
            <div className="space-y-1">
              <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 font-mono text-[9px] font-bold uppercase">
                AI Custom Quiz
              </span>
              <h4 className="text-base font-bold text-gray-900 dark:text-white capitalize">
                Sujet : {activeTheme}
              </h4>
            </div>
            
            <button
              onClick={handleResetPractice}
              className="text-xs text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer font-semibold underline flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="space-y-8">
            {questions.map((q, qIdx) => {
              const selectedOpt = selectedAnswers[qIdx];
              return (
                <div key={qIdx} className="space-y-4">
                  <h5 className="text-sm font-bold text-gray-900 dark:text-white flex items-start gap-2 leading-relaxed">
                    <span className="px-2 py-0.5 rounded bg-gray-50 dark:bg-[#020617] text-xs font-mono">{qIdx + 1}</span>
                    <span>{q.text}</span>
                  </h5>

                  <div className="grid grid-cols-1 gap-3 pl-6">
                    {q.options.map((opt: string, oIdx: number) => {
                      const isSelected = selectedOpt === oIdx;
                      const showSuccess = quizSubmitted && oIdx === q.correctAnswer;
                      const showDanger = quizSubmitted && isSelected && oIdx !== q.correctAnswer;

                      let btnStyle = "border-gray-150 dark:border-slate-800 text-gray-750 dark:text-slate-300 bg-white dark:bg-[#020617]/45 hover:bg-gray-50 dark:hover:bg-[#020617]/90";
                      
                      if (showSuccess) {
                        btnStyle = "border-emerald-500 bg-emerald-50/20 text-emerald-700 dark:text-emerald-400 font-bold";
                      } else if (showDanger) {
                        btnStyle = "border-red-500 bg-red-50/20 text-red-700 dark:text-red-400 font-bold";
                      } else if (isSelected) {
                        btnStyle = "border-teal-500 bg-teal-50/20 dark:bg-teal-950/20 text-teal-700 dark:text-teal-300 font-bold";
                      }

                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleSelectOption(qIdx, oIdx)}
                          className={`w-full text-left px-5 py-3 rounded-2xl border text-xs font-medium transition-all cursor-pointer flex justify-between items-center ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {quizSubmitted ? (
                            oIdx === q.correctAnswer ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            ) : isSelected ? (
                              <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                            ) : null
                          ) : (
                            <span className={`w-3.5 h-3.5 rounded-full border ${isSelected ? 'border-teal-500 bg-teal-500' : 'border-gray-300'}`} />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Context Explanation pop up when submitted */}
                  {quizSubmitted && (
                    <div className="pl-6">
                      <p className="text-xs text-gray-500 dark:text-slate-400 italic bg-gray-50 dark:bg-[#020617]/50 border border-gray-100 dark:border-slate-800 p-4 rounded-2xl">
                        💡 {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit Actions Button Drawer */}
          {!quizSubmitted ? (
            <button
              onClick={handleSubmitQuiz}
              disabled={Object.keys(selectedAnswers).length < questions.length}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:opacity-95 text-white font-bold text-sm cursor-pointer shadow-md shadow-emerald-500/15 transition-transform active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed disabled:scale-100"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Soumettre mon Questionnaire</span>
            </button>
          ) : (
            <div className="text-center space-y-6 pt-6 border-t border-gray-150 dark:border-slate-800">
              <div className="p-6 rounded-2xl bg-amber-50/50 dark:bg-amber-950/25 border border-amber-100/50 dark:border-slate-800 text-amber-800 dark:text-amber-400 space-y-1">
                <div className="flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-wider">
                  <Flame className="w-4 h-4" />
                  <span>Récompense de Pratique</span>
                </div>
                <h4 className="text-xl font-extrabold">+30 XP accordés</h4>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold leading-relaxed">
                  Votre score à cette évaluation : {quizScore}% d'exactitude. Continuez l'entraînement !
                </p>
              </div>

              <button
                onClick={handleResetPractice}
                className="px-6 py-2.5 bg-gray-950 hover:bg-slate-800 text-white rounded-xl text-xs font-bold leading-none cursor-pointer inline-flex items-center gap-1.5 transition-transform active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Nouveau Sujet</span>
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
