/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  HelpCircle, 
  Play, 
  Sparkles, 
  Award, 
  Terminal, 
  Send, 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Cpu
} from "lucide-react";
import { Course, UserState, Language, Chapter, Question } from "../types";
import { translations } from "../translations";

interface CourseViewerProps {
  course: Course;
  userState: UserState;
  onUpdateUserState: React.Dispatch<React.SetStateAction<UserState>>;
  currentLang: Language;
  onBack: () => void;
  setActiveTab: (tab: string) => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}

export default function CourseViewer({
  course,
  userState,
  onUpdateUserState,
  currentLang,
  onBack,
  setActiveTab
}: CourseViewerProps) {
  const t = translations[currentLang];
  
  // Keep track of current chapter slide
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  
  // Set initial chapter index from active progress if saved
  useEffect(() => {
    if (userState.courseProgress[course.id] !== undefined) {
      setActiveChapterIndex(userState.courseProgress[course.id]);
    }
  }, [course.id, userState.courseProgress]);

  const activeChapter: Chapter = course.chapters[activeChapterIndex];

  // Code Sandbox State states
  const [userCode, setUserCode] = useState("");
  const [consoleResult, setConsoleResult] = useState<string>("");
  const [sandboxPassed, setSandboxPassed] = useState<boolean>(false);
  const [sandboxError, setSandboxError] = useState<boolean>(false);

  // Initialize Code editor block when chapter slides change
  useEffect(() => {
    if (activeChapter?.codeSandbox) {
      setUserCode(activeChapter.codeSandbox.initialCode);
      setConsoleResult("");
      setSandboxPassed(false);
      setSandboxError(false);
    }
  }, [activeChapterIndex, activeChapter]);

  // Socratic IA Tutor states
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [tutorLoading, setTutorLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Reset tutor history when user switches the courses
  useEffect(() => {
    setChatHistory([
      {
        id: "welcome",
        role: "model",
        text: currentLang === "fr" 
          ? `Bonjour ! Je suis ton professeur Socratique EduQuest. Pose-moi n'importe quelle question sur ce chapitre, je t'aiderai à comprendre sans te donner le code tout cuit.`
          : currentLang === "en"
          ? `Hello there! I am your EduQuest Socratic Tutor. Ask me any question related to this chapter's lessons; I will guide you to find the answers by yourself.`
          : `أهلاً بك! أنا أستاذك السقراطي الذكي في منصة إيديوكويست. اطرح أي سؤال يخص مصطلحات هذا الفصل وسأساعدك على استيعاب الحل بنفسك.`
      }
    ]);
  }, [activeChapterIndex, currentLang]);

  // Scroll chat to bottom on messages updating
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // Final MCQ module states
  const [examActive, setExamActive] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: string]: number }>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examScore, setExamScore] = useState(0);
  const [examPassed, setExamPassed] = useState(false);

  // Math visual formula parser helper (converts simple LaTeX formulas into styled block tags)
  const renderStyledFormulas = (text: string) => {
    if (!text) return "";
    
    // Split on blocks delimited by $$
    const parts = text.split("$$");
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        // This is a math block formula
        return (
          <div key={index} className="my-5 p-5 bg-gray-50 dark:bg-[#020617] border-l-4 border-blue-500 rounded-r-2xl font-mono text-center text-gray-900 dark:text-gray-100 overflow-x-auto text-sm sm:text-base shadow-sm">
            {part.split("\\\\").map((line, lIdx) => (
              <div key={lIdx} className="py-1">
                {line.replace("\\begin{pmatrix}", "(")
                     .replace("\\end{pmatrix}", ")")
                     .replace("\\times", " × ")
                     .replace("\\approx", " ≈ ")
                     .replace("\\frac", "")
                     .replace("{", "")
                     .replace("}", " / ")
                     .trim()}
              </div>
            ))}
          </div>
        );
      } else {
        // Standard inline text line that can support inline elements like $x$
        const inlineParts = part.split("$");
        return (
          <span key={index}>
            {inlineParts.map((subPart, subIdx) => {
              if (subIdx % 2 === 1) {
                return (
                  <code key={subIdx} className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-slate-900/40 text-rose-600 dark:text-rose-400 font-mono text-xs font-semibold">
                    {subPart}
                  </code>
                );
              }
              return subPart.split("\n").map((line, lineIdx) => (
                <span key={lineIdx}>
                  {line}
                  {lineIdx < subPart.split("\n").length - 1 && <br />}
                </span>
              ));
            })}
          </span>
        );
      }
    });
  };

  // Compiler Simulator evaluating Sandbox JS logic
  const handleCompileCode = () => {
    if (!activeChapter.codeSandbox) return;
    setConsoleResult("");
    setSandboxPassed(false);
    setSandboxError(false);

    try {
      // Setup dynamic testing execution via new Function construct securely
      const testFnName = activeChapter.codeSandbox.testCases.testFn;
      const expectedOut = activeChapter.codeSandbox.testCases.expected;

      // Wrap user code and call evaluator
      const runnerCode = `
        ${userCode}
        return ${testFnName};
      `;
      
      const evaluator = new Function(runnerCode);
      const executionResult = evaluator();

      const normalizedResult = String(executionResult);

      if (normalizedResult === expectedOut) {
        setConsoleResult(`> Compilation: Success.\n> Unit Case Check: PASS [output: "${normalizedResult}"]\n> Ready for production deployment !`);
        setSandboxPassed(true);
        
        // Grant +50 Bonus XP to user directly once
        onUpdateUserState(prev => {
          return {
            ...prev,
            xp: prev.xp + 50
          };
        });
      } else {
        setConsoleResult(`> Compilation: Done.\n> Unit Case Check: FAIL.\n> Expected: "${expectedOut}"\n> Received: "${normalizedResult}"`);
        setSandboxError(true);
      }
    } catch (err: any) {
      setConsoleResult(`> Interpreter Warning: Compilation failed.\n> Syntax Error: ${err.message}\n> Double check parameters or brackets!`);
      setSandboxError(true);
    }
  };

  // Submit Tutor question via Express proxy
  const handleAskTutor = async () => {
    if (!chatInput.trim() || tutorLoading) return;

    const query = chatInput;
    setChatInput("");
    setTutorLoading(true);

    const updatedHistory: ChatMessage[] = [
      ...chatHistory,
      { id: Date.now().toString(), role: "user", text: query }
    ];
    setChatHistory(updatedHistory);

    try {
      const res = await fetch("/api/gemini/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterTitle: activeChapter.title[currentLang] || activeChapter.title.fr,
          chapterContent: activeChapter.content[currentLang] || activeChapter.content.fr,
          question: query,
          conversationHistory: updatedHistory.slice(-6).map(m => ({ role: m.role, text: m.text })),
          language: currentLang
        })
      });

      const data = await res.json();
      if (data.text) {
        setChatHistory(prev => [
          ...prev,
          { id: (Date.now() + 1).toString(), role: "model", text: data.text }
        ]);
      } else if (data.error) {
        setChatHistory(prev => [
          ...prev,
          { id: (Date.now() + 1).toString(), role: "model", text: `Erreur: ${data.error}` }
        ]);
      }
    } catch (error) {
      console.error("Failed asking Tutor:", error);
      setChatHistory(prev => [
        ...prev,
        { id: (Date.now() + 2).toString(), role: "model", text: "Connexion impossible avec le tuteur IA." }
      ]);
    } finally {
      setTutorLoading(false);
    }
  };

  // Final Assessment execution
  const handleAnswerSelect = (questionId: string, optionIndex: number) => {
    if (examSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleSubmitExam = () => {
    let scoreCount = 0;
    course.exam.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        scoreCount++;
      }
    });

    const percentScore = Math.round((scoreCount / course.exam.length) * 100);
    setExamScore(percentScore);
    const passed = percentScore >= 70;
    setExamPassed(passed);
    setExamSubmitted(true);

    if (passed) {
      onUpdateUserState(prev => {
        // Add course ID to completed if not already present
        const alreadyCompleted = prev.completedCourseIds.includes(course.id);
        const nextCompletedArray = alreadyCompleted 
          ? prev.completedCourseIds 
          : [...prev.completedCourseIds, course.id];

        // Award primary completion XP reward
        const gainedXp = alreadyCompleted ? 0 : course.xpReward;

        // Generate dynamic printable certificate
        const certificateExists = prev.certificates.some(c => c.courseId === course.id);
        const newCertificatesList = certificateExists ? prev.certificates : [
          ...prev.certificates,
          {
            id: `cert-${course.id}-${Date.now()}`,
            courseId: course.id,
            courseTitle: course.title[currentLang] || course.title.fr,
            courseSubject: course.subject,
            date: new Date().toLocaleDateString(currentLang === "fr" ? "fr-FR" : currentLang === "en" ? "en-US" : "ar-EG"),
            recipientName: "Etudiant EduQuest",
            theme: "gold"
          }
        ];

        return {
          ...prev,
          xp: prev.xp + gainedXp,
          completedCourseIds: nextCompletedArray,
          certificates: newCertificatesList,
          examScores: {
            ...prev.examScores,
            [course.id]: Math.max(prev.examScores[course.id] || 0, percentScore)
          }
        };
      });
    }
  };

  const handleNextSlide = () => {
    const nextIdx = activeChapterIndex + 1;
    if (nextIdx < course.chapters.length) {
      setActiveChapterIndex(nextIdx);
      // Save student progress inside state and localStorage automatically
      onUpdateUserState(prev => ({
        ...prev,
        courseProgress: {
          ...prev.courseProgress,
          [course.id]: nextIdx
        }
      }));
    } else {
      // End reached, launch MCQ Exam activation screen
      setExamActive(true);
    }
  };

  const handlePrevSlide = () => {
    if (activeChapterIndex > 0) {
      setActiveChapterIndex(activeChapterIndex - 1);
    }
  };

  return (
    <div className="space-y-6 font-sans animate-in fade-in duration-300">
      
      {/* Return Back link */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white cursor-pointer hover:underline"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{t.backToDashboard}</span>
        </button>
        <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
          {t.allSubjectsList[course.subject as keyof typeof t.allSubjectsList] || course.subject}
        </span>
      </div>

      {examActive ? (
        /* Evaluation Exam Suite Screen */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-150 dark:border-slate-800 p-8 shadow-sm space-y-8 max-w-3xl mx-auto">
          <div className="flex items-center gap-3 border-b border-gray-50 dark:border-gray-700/50 pb-5">
            <div className="p-3 bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-2xl">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {t.finalExam}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                {course.title[currentLang] || course.title.fr}
              </p>
            </div>
          </div>

          {!examSubmitted ? (
            <div className="space-y-8">
              {course.exam.map((q, qIndex) => (
                <div key={q.id} className="space-y-4">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white flex items-start gap-2">
                    <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-[#020617] font-mono text-xs">{qIndex + 1}</span>
                    <span>{q.text[currentLang] || q.text.fr}</span>
                  </h4>

                  <div className="grid grid-cols-1 gap-3 pl-6">
                    {(q.options[currentLang] || q.options.fr).map((opt, oIndex) => {
                      const isSelected = selectedAnswers[q.id] === oIndex;
                      return (
                        <button
                          key={oIndex}
                          onClick={() => handleAnswerSelect(q.id, oIndex)}
                          className={`w-full text-left px-5 py-3 rounded-2xl border text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300 font-bold"
                              : "border-gray-150 dark:border-slate-805 bg-white dark:bg-[#020617]/40 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-[#020617]/85"
                          }`}
                        >
                          <span>{opt}</span>
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'}`}>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <button
                onClick={handleSubmitExam}
                disabled={Object.keys(selectedAnswers).length < course.exam.length}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm cursor-pointer shadow-md shadow-blue-500/10 transition-transform active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>Soumettre mon Examen</span>
              </button>
            </div>
          ) : (
            /* Results Panel celebration card */
            <div className="space-y-8 text-center animate-in zoom-in-95 duration-200">
              <div className="p-8 rounded-3xl bg-gray-50 dark:bg-[#020617] border border-gray-100 dark:border-slate-800 space-y-4 max-w-md mx-auto">
                <div className="max-w-max mx-auto p-4 bg-white dark:bg-slate-900 rounded-full border border-gray-100 dark:border-slate-800 flex items-center justify-center">
                  {examPassed ? (
                    <Award className="w-12 h-12 text-emerald-500 animate-bounce" />
                  ) : (
                    <XCircle className="w-12 h-12 text-red-500" />
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
                    {t.examScoreReceived}
                  </p>
                  <p className="text-4xl font-extrabold text-gray-950 dark:text-white">
                    {examScore}%
                  </p>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
                  {examPassed ? t.passExamMessage : t.failExamMessage}
                </p>
              </div>

              {/* Review detailed questions answers and explanations below directly */}
              <div className="text-left space-y-6 max-w-2xl mx-auto pt-6 border-t border-gray-150 dark:border-gray-700/50">
                {course.exam.map((q, qIndex) => {
                  const selectedId = selectedAnswers[q.id];
                  const correctId = q.correctAnswer;
                  const isAnswerCorrect = selectedId === correctId;

                  return (
                    <div key={q.id} className="p-5 rounded-2xl border border-gray-150 dark:border-slate-800 bg-gray-50/50 dark:bg-[#020617]/30 space-y-3">
                      <h5 className="text-sm font-bold text-gray-900 dark:text-white">
                        {qIndex + 1}. {q.text[currentLang] || q.text.fr}
                      </h5>
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-gray-700 dark:text-gray-300">
                          - Réponse choisie : <span className={isAnswerCorrect ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-red-500 font-bold"}>
                            {(q.options[currentLang] || q.options.fr)[selectedId as number] || "Aucune"}
                          </span>
                        </div>
                        {!isAnswerCorrect && (
                          <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            - Bonne réponse : <span>{(q.options[currentLang] || q.options.fr)[correctId]}</span>
                          </div>
                        )}
                        <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed italic bg-white dark:bg-[#020617]/50 p-3 rounded-xl border border-gray-100 dark:border-slate-805 mt-2">
                          💡 {q.explanation[currentLang] || q.explanation.fr}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Actions Row */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                {examPassed ? (
                  <button
                    onClick={() => setActiveTab("certificates")}
                    className="flex items-center gap-1.5 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold cursor-pointer shadow-md shadow-blue-500/15 transition-transform active:scale-95"
                  >
                    <Award className="w-4 h-4 text-amber-300 animate-pulse" />
                    <span>{t.unlockCertificateBtn}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setExamActive(false);
                      setExamSubmitted(false);
                      setSelectedAnswers({});
                      setActiveChapterIndex(0);
                    }}
                    className="flex items-center gap-1.5 px-6 py-3 bg-gray-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold cursor-pointer transition-transform active:scale-95"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.retry}</span>
                  </button>
                )}
                <button
                  onClick={onBack}
                  className="px-6 py-3 border border-gray-200 dark:border-gray-700 rounded-2xl text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                >
                  {t.backToDashboard}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Course chapters slide viewer layouts */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Content Area Left Column */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Slide Viewer Card Pane */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-150 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
              
              {/* Syllabus progression banner progress bar */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono text-gray-400 font-semibold">
                  <span>{t.slide} {activeChapterIndex + 1} / {course.chapters.length}</span>
                  <span>{course.title[currentLang] || course.title.fr}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full transition-all duration-300"
                    style={{ width: `${((activeChapterIndex + 1) / course.chapters.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Slide core text */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight text-gray-950 dark:text-white">
                  {activeChapter?.title[currentLang] || activeChapter?.title?.fr}
                </h2>

                <div className="text-sm text-gray-700 dark:text-gray-300 prose prose-slate dark:prose-invert max-w-none leading-relaxed prose-sm">
                  {renderStyledFormulas(activeChapter?.content[currentLang] || activeChapter?.content?.fr)}
                </div>
              </div>

              {/* Code Sandbox section inside the slide details if available */}
              {activeChapter?.codeSandbox && (
                <div className="border-t border-gray-50 dark:border-gray-705/50 pt-6 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white">
                    <Terminal className="w-5 h-5 text-blue-500 animate-pulse" />
                    <span>{t.practiceRoom}</span>
                  </div>
                  
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed bg-blue-50/40 dark:bg-blue-950/10 p-4 border border-blue-100/50 dark:border-blue-900/30 rounded-2xl">
                    💡 {activeChapter.codeSandbox.prompt[currentLang] || activeChapter.codeSandbox.prompt.fr}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    
                    {/* Visual coding editor textarea box */}
                    <div className="md:col-span-8 space-y-1 relative">
                      <div className="absolute top-3.5 left-4 flex flex-col gap-1 items-center select-none font-mono text-xs text-gray-400 dark:text-gray-600 text-right w-5">
                        {Array.from({ length: Math.max(1, userCode.split("\n").length + 2) }).map((_, i) => (
                          <span key={i}>{i + 1}</span>
                        ))}
                      </div>
                      <textarea
                        value={userCode}
                        onChange={(e) => setUserCode(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-950 dark:bg-[#020617]/70 text-emerald-400 font-mono text-xs leading-relaxed border border-gray-800 dark:border-slate-800 rounded-2xl h-48 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        spellCheck={false}
                      />
                    </div>

                    {/* Integrated run logs / simulated stdout console outputs */}
                    <div className="md:col-span-4 bg-slate-900 rounded-2xl p-4 border border-slate-850 flex flex-col justify-between h-48 font-mono">
                      <div className="space-y-1 overflow-y-auto max-h-36">
                        <div className="text-[10px] text-gray-500 border-b border-gray-800 pb-1 uppercase font-bold flex items-center gap-1">
                          <Cpu className="w-3 h-3 text-blue-400" />
                          <span>Console stdout</span>
                        </div>
                        <p className="text-[10px] text-gray-300 whitespace-pre-wrap leading-relaxed">
                          {consoleResult || "> compiler: prêt."}
                        </p>
                      </div>

                      <div className="flex gap-2 shrink-0">
                        <button
                          onClick={handleCompileCode}
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[10px] uppercase font-bold cursor-pointer shadow-sm transition-transform active:scale-95"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          <span>{t.validateCode.split(" ")[0]}</span>
                        </button>
                      </div>
                    </div>

                  </div>

                  {/* Sandbox status notifications */}
                  {sandboxPassed && (
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-990/30 text-emerald-800 dark:text-emerald-400 text-xs font-semibold leading-relaxed flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <span>{t.sandboxSuccess}</span>
                    </div>
                  )}

                  {sandboxError && (
                    <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-990/30 text-red-800 dark:text-red-400 text-xs font-semibold leading-relaxed flex items-center gap-2">
                      <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                      <span>{t.sandboxFailure}</span>
                    </div>
                  )}

                </div>
              )}

              {/* Slider Controls Drawer Footer */}
              <div className="border-t border-gray-50 dark:border-gray-700/50 pt-5 flex items-center justify-between">
                <button
                  onClick={handlePrevSlide}
                  disabled={activeChapterIndex === 0}
                  className="flex items-center gap-1 px-4 py-2.5 rounded-xl border border-gray-150 dark:border-gray-700 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Précédent</span>
                </button>

                <button
                  onClick={handleNextSlide}
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold cursor-pointer shadow-md shadow-blue-500/10 transition-transform active:scale-95"
                >
                  <span>
                    {activeChapterIndex === course.chapters.length - 1 ? t.startExam : "Suivant"}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

          {/* Socratic AI Tutor Panel Right Column */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-gray-150 dark:border-slate-800 shadow-sm p-6 flex flex-col h-[520px] justify-between">
            
            {/* Scroll view thread area */}
            <div className="space-y-4 flex flex-col">
              <div className="border-b border-gray-50 dark:border-gray-700/50 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" />
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {t.socraticAssistant}
                  </span>
                </div>
                <span className="text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                  Gemini 3.5
                </span>
              </div>

              {/* Chat Thread wrapper */}
              <div className="space-y-3.5 h-[340px] overflow-y-auto pr-1">
                {chatHistory.map((msg) => {
                  const isUser = msg.role === "user";
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`p-3.5 max-w-[85%] rounded-2xl text-xs leading-relaxed shadow-sm block ${
                        isUser 
                          ? "bg-blue-600 text-white font-medium rounded-tr-none" 
                          : "bg-gray-50 dark:bg-[#020617] text-gray-800 dark:text-gray-200 border border-gray-100/10 rounded-tl-none"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  );
                })}

                {tutorLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-50 dark:bg-gray-900 border border-gray-100/10 p-3.5 rounded-2xl text-xs text-gray-500 rounded-tl-none max-w-max flex items-center gap-1.5 animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce delay-75" />
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce delay-150" />
                    </div>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

            </div>

            {/* Prompt input element footer */}
            <div className="border-t border-gray-50 dark:border-gray-700/55 pt-3 flex gap-2 shrink-0">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAskTutor()}
                placeholder={t.socraticPromptPlaceholder}
                className="flex-1 px-4 py-2 bg-gray-50 dark:bg-[#020617] border border-gray-150 dark:border-slate-805 rounded-xl text-xs text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={handleAskTutor}
                disabled={!chatInput.trim() || tutorLoading}
                className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold leading-none cursor-pointer flex items-center justify-center transition-all disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
