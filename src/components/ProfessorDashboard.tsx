/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Users, 
  Trophy, 
  BookOpen, 
  Plus, 
  PlusCircle, 
  Trash2, 
  Sparkles, 
  Save, 
  CheckCircle2, 
  AlertTriangle,
  Flame,
  LineChart
} from "lucide-react";
import { Course, Chapter, Question, Language } from "../types";
import { translations } from "../translations";

interface ProfessorDashboardProps {
  onAddCourse: (newCourse: Course) => void;
  currentLang: Language;
}

export default function ProfessorDashboard({
  onAddCourse,
  currentLang
}: ProfessorDashboardProps) {
  const t = translations[currentLang];

  // Helper template states for creating a course
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subject, setSubject] = useState<"Informatique" | "Mathématiques" | "Physique-Chimie" | "Management">("Informatique");
  const [difficulty, setDifficulty] = useState<"Débutant" | "Intermédiaire" | "Avancé">("Débutant");
  const [xpReward, setXpReward] = useState<number>(100);

  // Chapters list states
  const [chapters, setChapters] = useState<Chapter[]>([
    {
      id: "ch-1",
      title: { fr: "Chapitre 1 : Introduction", en: "Chapter 1: Introduction", ar: "الفصل الأول: مقدمة تأسيسية" },
      content: { fr: "Écrivez ici le contenu de la leçon...", en: "Write your lesson contents here...", ar: "اكتب هنا الشروحات البيداغوجية والرياضيات..." }
    }
  ]);

  // MCQ questions states
  const [exam, setExam] = useState<Question[]>([
    {
      id: "q-1",
      text: { fr: "Quelle est la définition principale du concept ?", en: "What is the core definition of the active concept?", ar: "ما هو التعريف الجامع للمصطلح المذكور؟" },
      options: {
        fr: ["Option A (Correcte)", "Option B", "Option C", "Option D"],
        en: ["Option A (Correct)", "Option B", "Option C", "Option D"],
        ar: ["الخيار أ (صائب)", "الخيار ب", "الخيار ج", "الخيار د"]
      },
      correctAnswer: 0,
      explanation: { fr: "Explication pédagogique de la réponse...", en: "Educational explanation context...", ar: "تفسير علمي مهيكل وواضح..." }
    }
  ]);

  // Validation feedback flags
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Chapters list mutators
  const handleAddChapterRow = () => {
    const newId = `ch-${chapters.length + 1}`;
    setChapters(prev => [
      ...prev,
      {
        id: newId,
        title: { fr: `Nouveau Chapitre ${prev.length + 1}`, en: `New Chapter ${prev.length + 1}`, ar: `فصل دراسي جديد ${prev.length + 1}` },
        content: { fr: "", en: "", ar: "" }
      }
    ]);
  };

  const handleUpdateChapterField = (index: number, field: "title" | "content", value: string) => {
    setChapters(prev => prev.map((ch, idx) => {
      if (idx === index) {
        return {
          ...ch,
          [field]: {
            ...ch[field],
            fr: value, // Seed FR by default for simplicity, can replicate to EN/AR
            en: value,
            ar: value
          }
        };
      }
      return ch;
    }));
  };

  // Adding Custom Code Sandbox to a slide
  const handleToggleSandboxOnChapter = (index: number) => {
    setChapters(prev => prev.map((ch, idx) => {
      if (idx === index) {
        if (ch.codeSandbox) {
          // Remove if toggled off
          const copy = { ...ch };
          delete copy.codeSandbox;
          return copy;
        } else {
          return {
            ...ch,
            codeSandbox: {
              prompt: { fr: "Résolvez l'équation.", en: "Solve the problem.", ar: "حل التمرين البرمجي الحركي." },
              initialCode: "function solve() {\n  return 1;\n}",
              expectedOutput: "1",
              testCases: {
                expected: "1",
                testFn: "solve()"
              }
            }
          };
        }
      }
      return ch;
    }));
  };

  const handleUpdateChapterSandbox = (index: number, subField: "prompt" | "initialCode" | "expectedOutput", value: string) => {
    setChapters(prev => prev.map((ch, idx) => {
      if (idx === index && ch.codeSandbox) {
        if (subField === "prompt") {
          return {
            ...ch,
            codeSandbox: {
              ...ch.codeSandbox,
              prompt: { fr: value, en: value, ar: value }
            }
          };
        } else if (subField === "initialCode") {
          return {
            ...ch,
            codeSandbox: {
              ...ch.codeSandbox,
              initialCode: value
            }
          };
        } else if (subField === "expectedOutput") {
          return {
            ...ch,
            codeSandbox: {
              ...ch.codeSandbox,
              expectedOutput: value,
              testCases: {
                ...ch.codeSandbox.testCases,
                expected: value
              }
            }
          };
        }
      }
      return ch;
    }));
  };

  const handleRemoveChapterRow = (index: number) => {
    if (chapters.length <= 1) return;
    setChapters(prev => prev.filter((_, idx) => idx !== index));
  };

  // QCM Exam list mutators
  const handleAddQuestionRow = () => {
    const newId = `q-${exam.length + 1}`;
    setExam(prev => [
      ...prev,
      {
        id: newId,
        text: { fr: `Nouvelle Question ${prev.length + 1}`, en: `New Question ${prev.length + 1}`, ar: `سؤال تقييم جديد ${prev.length + 1}` },
        options: {
          fr: ["Propos A", "Propos B", "Propos C", "Propos D"],
          en: ["Option A", "Option B", "Option C", "Option D"],
          ar: ["الخيار الأول", "الخيار الثاني", "الخيار الثالث", "الخيار الرابع"]
        },
        correctAnswer: 0,
        explanation: { fr: "", en: "", ar: "" }
      }
    ]);
  };

  const handleUpdateQuestionText = (index: number, value: string) => {
    setExam(prev => prev.map((q, idx) => {
      if (idx === index) {
        return {
          ...q,
          text: { fr: value, en: value, ar: value }
        };
      }
      return q;
    }));
  };

  const handleUpdateQuestionOptionRow = (qIndex: number, oIndex: number, value: string) => {
    setExam(prev => prev.map((q, idx) => {
      if (idx === qIndex) {
        const nextFr = [...q.options.fr];
        const nextEn = [...q.options.en];
        const nextAr = [...q.options.ar];
        nextFr[oIndex] = value;
        nextEn[oIndex] = value;
        nextAr[oIndex] = value;

        return {
          ...q,
          options: {
            fr: nextFr,
            en: nextEn,
            ar: nextAr
          }
        };
      }
      return q;
    }));
  };

  const handleUpdateQuestionCorrectIndex = (index: number, value: number) => {
    setExam(prev => prev.map((q, idx) => {
      if (idx === index) {
        return {
          ...q,
          correctAnswer: value
        };
      }
      return q;
    }));
  };

  const handleUpdateQuestionExplanation = (index: number, value: string) => {
    setExam(prev => prev.map((q, idx) => {
      if (idx === index) {
        return {
          ...q,
          explanation: { fr: value, en: value, ar: value }
        };
      }
      return q;
    }));
  };

  const handleRemoveQuestionRow = (index: number) => {
    if (exam.length <= 1) return;
    setExam(prev => prev.filter((_, idx) => idx !== index));
  };

  // Submit and Publish live
  const handlePublishCourse = () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (!title.trim() || !description.trim()) {
      setErrorMessage(t.errorMissingFields);
      return;
    }

    const newCourse: Course = {
      id: `custom-course-${Date.now()}`,
      title: { fr: title, en: title, ar: title },
      description: { fr: description, en: description, ar: description },
      subject: subject,
      difficulty: difficulty,
      xpReward: xpReward,
      chapters: chapters,
      exam: exam.map((q, idx) => ({
        ...q,
        // Sync custom test case trigger calls inside custom courses exams
        id: `custom-q-${idx}-${Date.now()}`
      })),
      isCustom: true
    };

    onAddCourse(newCourse);
    setSuccessMessage(t.successCoursePublished);

    // Reset simple form fields
    setTitle("");
    setDescription("");
    setChapters([
      {
        id: "ch-1",
        title: { fr: "Chapitre 1 : Introduction", en: "Chapter 1: Introduction", ar: "الفصل الأول: مقدمة تأسيسية" },
        content: { fr: "Écrivez ici le contenu de la leçon...", en: "Write your lesson contents here...", ar: "اكتب هنا الشروحات البيداغوجية والرياضيات..." }
      }
    ]);
    setExam([
      {
        id: "q-1",
        text: { fr: "Quelle est la définition principale du concept ?", en: "What is the core definition of the active concept?", ar: "ما هو التعريف الجامع للمصطلح المذكور؟" },
        options: {
          fr: ["Option A (Correcte)", "Option B", "Option C", "Option D"],
          en: ["Option A (Correct)", "Option B", "Option C", "Option D"],
          ar: ["الخيار أ (صائب)", "الخيار ب", "الخيار ج", "الخيار د"]
        },
        correctAnswer: 0,
        explanation: { fr: "Explication pédagogique de la réponse...", en: "Educational explanation context...", ar: "تفسير علمي مهيكل وواضح..." }
      }
    ]);
  };

  return (
    <div className="space-y-8 font-sans animate-in fade-in duration-300">
      
      {/* Intro Greetings Banner */}
      <div className="space-y-2">
        <h2 className="text-xl font-extrabold text-gray-950 dark:text-white flex items-center gap-2">
          <LineChart className="w-6 h-6 text-blue-500" />
          <span>{t.professorDashboardTitle}</span>
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed max-w-xl">
          {t.professorWelcome}
        </p>
      </div>

      {/* Class Statistics Indicators Bento */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-155 dark:border-slate-800 shadow-sm space-y-5">
        <h3 className="text-sm font-bold text-gray-950 dark:text-white flex items-center gap-1.5">
          <Users className="w-5 h-5 text-blue-500" />
          <span>{t.classStatsTitle}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-[#020617] border border-gray-100 dark:border-slate-800 space-y-1">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{t.totalStudents}</span>
            <p className="text-2xl font-black text-gray-900 dark:text-white">154</p>
          </div>
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-[#020617] border border-gray-100 dark:border-slate-800 space-y-1">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{t.avgScore}</span>
            <p className="text-2xl font-black text-gray-900 dark:text-white">84.5%</p>
          </div>
          <div className="p-5 rounded-2xl bg-gray-50 dark:bg-[#020617] border border-gray-100 dark:border-slate-800 space-y-1">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{t.activeStreak}</span>
            <p className="text-2xl font-black text-gray-900 dark:text-white">12 d</p>
          </div>
        </div>
      </div>

      {/* Course Creator blueprint card */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-gray-150 dark:border-slate-800 shadow-sm space-y-8">
        
        <div className="border-b border-gray-100 dark:border-slate-800 pb-4">
          <h3 className="text-base font-bold text-gray-950 dark:text-white flex items-center gap-1.5">
            <PlusCircle className="w-5 h-5 text-blue-500" />
            <span>{t.courseCreatorTitle}</span>
          </h3>
        </div>

        <div className="space-y-6">
          
          {/* Main Course fields parameters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-250">
                {t.courseTitleLabel} *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="ex: Structure de données avancées"
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-250">{t.courseSubjectLabel}</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as any)}
                  className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white focus:outline-none"
                >
                  <option value="Informatique">Informatique</option>
                  <option value="Mathématiques">Mathématiques</option>
                  <option value="Physique-Chimie">Physique-Chimie</option>
                  <option value="Management">Management</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-250">{t.courseDiffLabel}</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as any)}
                  className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white focus:outline-none"
                >
                  <option value="Débutant">Débutant</option>
                  <option value="Intermédiaire">Intermédiaire</option>
                  <option value="Avancé">Avancé</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 dark:text-gray-255">{t.courseXPRewardLabel}</label>
                <input
                  type="number"
                  value={xpReward}
                  onChange={(e) => setXpReward(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2_and_label space-y-2">
            <label className="text-xs font-bold text-gray-700 dark:text-gray-250">
              {t.courseDescLabel} *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Saisissez une brève description du cours pour encourager l'apprentissage..."
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white h-24 focus:outline-none"
            />
          </div>

          {/* Chapters builder segment */}
          <div className="space-y-6 pt-5 border-t border-gray-100 dark:border-gray-705">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-gray-950 dark:text-white uppercase tracking-wider font-mono">
                {t.chaptersHeader} ({chapters.length})
              </h4>
              <button
                onClick={handleAddChapterRow}
                className="flex items-center gap-1 px-3.5 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950 dark:hover:bg-blue-900 rounded-xl text-xs font-bold text-blue-600 dark:text-blue-400 cursor-pointer transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addChapterBtn}</span>
              </button>
            </div>

            <div className="space-y-5">
              {chapters.map((ch, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50/40 dark:bg-gray-900/40 space-y-4 relative">
                  
                  {/* Remove CTA */}
                  {chapters.length > 1 && (
                    <button
                      onClick={() => handleRemoveChapterRow(idx)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-red-500 cursor-pointer"
                      title="Supprimer ce chapitre"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <div className="space-y-4 max-w-xl">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-600 dark:text-gray-400">
                        {t.chapterTitleLabel} {idx + 1}
                      </label>
                      <input
                        type="text"
                        value={ch.title.fr}
                        onChange={(e) => handleUpdateChapterField(idx, "title", e.target.value)}
                        placeholder="ex: Les concepts de base"
                        className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-600 dark:text-gray-400">
                        {t.chapterContentLabel}
                      </label>
                      <textarea
                        value={ch.content.fr}
                        onChange={(e) => handleUpdateChapterField(idx, "content", e.target.value)}
                        placeholder="Écrivez le contenu du cours. Utilisez $$formule$$ pour incorporer des équations mathématiques."
                        className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white h-28 focus:outline-none"
                      />
                    </div>

                    {/* Interactive Sandbox Toggle element */}
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        type="checkbox"
                        id={`sandbox-ch-${idx}`}
                        checked={!!ch.codeSandbox}
                        onChange={() => handleToggleSandboxOnChapter(idx)}
                        className="rounded border-gray-300 text-blue-600 cursor-pointer"
                      />
                      <label htmlFor={`sandbox-ch-${idx}`} className="text-xs font-semibold text-gray-600 dark:text-gray-450 cursor-pointer">
                        Activer un exercice d'application de code (Bac à stable)
                      </label>
                    </div>

                    {ch.codeSandbox && (
                      <div className="p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 bg-white dark:bg-gray-850 space-y-4 animate-in slide-in-from-top-1 duration-150">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-blue-650 dark:text-blue-400">{t.exercisePromptLabel}</label>
                          <input
                            type="text"
                            value={ch.codeSandbox.prompt.fr}
                            onChange={(e) => handleUpdateChapterSandbox(idx, "prompt", e.target.value)}
                            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 rounded-lg text-xs"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-wider text-blue-650 dark:text-blue-400">{t.exerciseInitialCodeLabel}</label>
                            <textarea
                              value={ch.codeSandbox.initialCode}
                              onChange={(e) => handleUpdateChapterSandbox(idx, "initialCode", e.target.value)}
                              className="w-full px-3 py-2 bg-gray-[950] dark:bg-gray-[900/80] text-emerald-400 font-mono text-xs rounded-lg h-24"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-wider text-blue-650 dark:text-blue-400">{t.exerciseExpectedOutputLabel}</label>
                            <input
                              type="text"
                              value={ch.codeSandbox.expectedOutput}
                              onChange={(e) => handleUpdateChapterSandbox(idx, "expectedOutput", e.target.value)}
                              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-150 dark:border-gray-700 rounded-lg text-xs"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* MCQ Exam creator section */}
          <div className="space-y-6 pt-5 border-t border-gray-100 dark:border-gray-705">
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-bold text-gray-950 dark:text-white uppercase tracking-wider font-mono">
                {t.examQuestionsHeader} ({exam.length})
              </h4>
              <button
                onClick={handleAddQuestionRow}
                className="flex items-center gap-1 px-3.5 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950 dark:hover:bg-blue-900 rounded-xl text-xs font-bold text-blue-600 dark:text-blue-400 cursor-pointer transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addExamQuestionBtn}</span>
              </button>
            </div>

            <div className="space-y-5">
              {exam.map((q, qIdx) => (
                <div key={q.id} className="p-5 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50/40 dark:bg-gray-900/40 space-y-4 relative">
                  
                  {/* Remove CTA */}
                  {exam.length > 1 && (
                    <button
                      onClick={() => handleRemoveQuestionRow(qIdx)}
                      className="absolute top-4 right-4 text-gray-400 hover:text-red-500 cursor-pointer"
                      title="Supprimer cette question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}

                  <div className="space-y-4 max-w-xl">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-600 dark:text-gray-400">
                        {t.examQuestionTextLabel} {qIdx + 1}
                      </label>
                      <input
                        type="text"
                        value={q.text.fr}
                        onChange={(e) => handleUpdateQuestionText(qIdx, e.target.value)}
                        placeholder="Saisissez la question..."
                        className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white focus:outline-none"
                      />
                    </div>

                    {/* Quick options grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-2">
                      {[0, 1, 2, 3].map((optIdx) => (
                        <div key={optIdx} className="space-y-1">
                          <label className="text-[10px] text-gray-450 uppercase font-bold">{t.optionLabel} {optIdx + 1}</label>
                          <input
                            type="text"
                            value={q.options.fr[optIdx] || ""}
                            onChange={(e) => handleUpdateQuestionOptionRow(qIdx, optIdx, e.target.value)}
                            placeholder={`Choix ${optIdx + 1}`}
                            className="w-full px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700 rounded-lg text-xs"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Correct Index Choice */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-600 dark:text-gray-450">{t.correctIndexLabel}</label>
                      <select
                        value={q.correctAnswer}
                        onChange={(e) => handleUpdateQuestionCorrectIndex(qIdx, Number(e.target.value))}
                        className="bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-750 px-3 py-2 rounded-lg text-xs"
                      >
                        <option value={0}>Index 0 (Option A)</option>
                        <option value={1}>Index 1 (Option B)</option>
                        <option value={2}>Index 2 (Option C)</option>
                        <option value={3}>Index 3 (Option D)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-600 dark:text-gray-450">
                        {t.explanationLabel}
                      </label>
                      <input
                        type="text"
                        value={q.explanation.fr}
                        onChange={(e) => handleUpdateQuestionExplanation(qIdx, e.target.value)}
                        placeholder="Expliquez brièvement pourquoi ce choix est correct..."
                        className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-150 dark:border-gray-700 rounded-xl text-xs text-gray-900 dark:text-white focus:outline-none"
                      />
                    </div>

                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* User Feedback notifications */}
          {errorMessage && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 text-red-800 dark:text-red-400 text-xs font-semibold flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          <button
            onClick={handlePublishCourse}
            className="w-full py-4 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm cursor-pointer shadow-md shadow-blue-500/10 transition-transform active:scale-95 flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            <span>{t.publishCourseBtn}</span>
          </button>

        </div>

      </div>

    </div>
  );
}
