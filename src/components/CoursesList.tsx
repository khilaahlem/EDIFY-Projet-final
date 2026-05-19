/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Search, 
  BookOpen, 
  Award, 
  Compass, 
  LayoutGrid, 
  Clock, 
  Play, 
  CheckCircle2, 
  ChevronRight,
  Filter
} from "lucide-react";
import { Course, UserState, Language } from "../types";
import { translations } from "../translations";

// Helper function to return beautiful, tailored technology cards
export function getTechIconBadge(courseId: string, titleFr: string, subject: string) {
  const normTitle = titleFr.toLowerCase();
  
  let techName = "EDU";
  let bgClasses = "bg-gradient-to-br from-teal-500 to-emerald-600 text-white";

  if (normTitle.includes("css")) {
    techName = "CSS";
    bgClasses = "bg-gradient-to-br from-indigo-500 to-purple-600 text-white";
  } else if (normTitle.includes("php")) {
    techName = "PHP";
    bgClasses = "bg-gradient-to-br from-purple-600 to-indigo-700 text-white";
  } else if (normTitle.includes("html")) {
    techName = "HTML";
    bgClasses = "bg-gradient-to-br from-orange-500 to-red-600 text-white";
  } else if (normTitle.includes("javascript") || normTitle.includes("js")) {
    techName = "JS";
    bgClasses = "bg-yellow-400 text-slate-950 font-black";
  } else if (normTitle.includes("typescript") || normTitle.includes("ts")) {
    techName = "TS";
    bgClasses = "bg-gradient-to-br from-blue-500 to-sky-600 text-white";
  } else if (normTitle.includes("react")) {
    techName = "React";
    bgClasses = "bg-gradient-to-br from-cyan-400 to-blue-500 text-white";
  } else if (normTitle.includes("python")) {
    techName = "Py";
    bgClasses = "bg-gradient-to-br from-teal-400 to-emerald-600 text-white";
  } else if (subject === "Mathématiques") {
    techName = "Math";
    bgClasses = "bg-gradient-to-br from-emerald-500 to-teal-700 text-white";
  } else if (subject === "Physique-Chimie") {
    techName = "Phys";
    bgClasses = "bg-gradient-to-br from-cyan-500 to-blue-600 text-white";
  } else if (subject === "Management") {
    techName = "Mgmt";
    bgClasses = "bg-gradient-to-br from-amber-500 to-orange-600 text-white";
  } else if (subject === "Langues") {
    techName = "Lang";
    bgClasses = "bg-gradient-to-br from-rose-500 to-pink-600 text-white";
  }

  return (
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display text-xs font-black tracking-normal shrink-0 shadow-md transform hover:scale-105 transition-transform duration-250 ${bgClasses}`}>
      {techName}
    </div>
  );
}

interface CoursesListProps {
  courses: Course[];
  userState: UserState;
  currentLang: Language;
  onSelectCourse: (courseId: string) => void;
}

export default function CoursesList({
  courses,
  userState,
  currentLang,
  onSelectCourse
}: CoursesListProps) {
  const t = translations[currentLang];
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");

  const subjects = [
    { key: "all", label: t.allSubjects },
    { key: "Informatique", label: t.allSubjectsList["Informatique"] },
    { key: "Mathématiques", label: t.allSubjectsList["Mathématiques"] },
    { key: "Physique-Chimie", label: t.allSubjectsList["Physique-Chimie"] },
    { key: "Management", label: t.allSubjectsList["Management"] },
    { key: "Langues", label: t.allSubjectsList["Langues"] }
  ];

  const difficulties = [
    { key: "all", label: t.difficultyAll },
    { key: "Débutant", label: t.difficultyDebutant },
    { key: "Intermédiaire", label: t.difficultyIntermediaire },
    { key: "Avancé", label: t.difficultyAvance }
  ];

  // Filtering Logic
  const filteredCourses = courses.filter(course => {
    // Subject matching
    const matchesSubject = selectedSubject === "all" || course.subject === selectedSubject;
    
    // Difficulty matching
    const matchesDifficulty = selectedDifficulty === "all" || course.difficulty === selectedDifficulty;
    
    // Search keyword matching (title, description, raw contents)
    const titleText = (course.title[currentLang] || course.title.fr).toLowerCase();
    const descText = (course.description[currentLang] || course.description.fr).toLowerCase();
    
    const matchesKeyword = searchTerm.trim() === "" || 
      titleText.includes(searchTerm.toLowerCase()) || 
      descText.includes(searchTerm.toLowerCase());

    return matchesSubject && matchesDifficulty && matchesKeyword;
  });

  return (
    <div className="space-y-8 font-sans animate-in fade-in duration-300">
      
      {/* Filtering Actions Panel */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-150 dark:border-slate-800 shadow-sm space-y-4">
        
        {/* Search Input block */}
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-[#020617] border border-gray-155 dark:border-slate-800 rounded-2xl text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Filters Select row */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          
          {/* Subjects filter row */}
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            {subjects.map(subj => (
              <button
                key={subj.key}
                onClick={() => setSelectedSubject(subj.key)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  selectedSubject === subj.key
                    ? "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md shadow-emerald-500/20"
                    : "bg-gray-50 dark:bg-[#020617] border border-gray-100 dark:border-slate-800 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-850"
                }`}
              >
                {subj.label}
              </button>
            ))}
          </div>

          {/* Difficulty levels select row */}
          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="bg-gray-50 dark:bg-[#020617] border border-gray-150 dark:border-slate-800 rounded-xl px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-teal-500 cursor-pointer"
            >
              {difficulties.map(diff => (
                <option key={diff.key} value={diff.key}>
                  {diff.label}
                </option>
              ))}
            </select>
          </div>

        </div>

      </div>

      {/* Courses List Grid Cards */}
      {filteredCourses.length === 0 ? (
        <div className="py-20 text-center space-y-4 bg-white dark:bg-slate-900 rounded-3xl border border-gray-150 dark:border-slate-800 shadow-sm max-w-sm mx-auto p-8">
          <div className="p-4 bg-gray-50 dark:bg-[#020617] rounded-full border border-gray-100 dark:border-slate-850 max-w-max mx-auto">
            <Compass className="w-10 h-10 text-gray-400" />
          </div>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
            Aucun cours trouvé pour ces critères de filtrage.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filteredCourses.map(course => {
            const hasProgress = userState.courseProgress[course.id] !== undefined;
            const isCompleted = userState.completedCourseIds.includes(course.id);
            const chaptersCount = course.chapters.length;

            // Compute current Status label and theme colors
            let statusLabel = "Nouveau";
            let statusStyle = "bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400";
            if (isCompleted) {
              statusLabel = t.completed;
              statusStyle = "bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400";
            } else if (hasProgress) {
              statusLabel = "En cours";
              statusStyle = "bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400";
            }

            return (
              <div 
                key={course.id} 
                className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-155 dark:border-slate-800 p-6 shadow-sm hover:border-teal-200 dark:hover:border-slate-700/80 hover:shadow-md transition-all flex flex-col justify-between space-y-5"
              >
                {/* Header Information: stream and badges */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-450">
                      {t.allSubjectsList[course.subject as keyof typeof t.allSubjectsList] || course.subject}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${statusStyle}`}>
                      {statusLabel}
                    </span>
                  </div>

                  {/* Horizontal Flex for technology badge and details */}
                  <div className="flex items-start gap-4">
                    {getTechIconBadge(course.id, course.title.fr, course.subject)}
                    
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-gray-900 dark:text-white leading-snug">
                          {course.title[currentLang] || course.title.fr}
                        </h3>
                        <span className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-[8px] font-black text-gray-500 dark:text-gray-400 tracking-wider uppercase shrink-0">
                          {course.difficulty}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                        {course.description[currentLang] || course.description.fr}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer and course overview stats */}
                <div className="border-t border-gray-50 dark:border-gray-700/50 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs font-mono text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      {chaptersCount} {t.chapters}
                    </span>
                    <span className="h-3 w-px bg-gray-200 dark:bg-gray-700" />
                    <span className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                      <Award className="w-3.5 h-3.5" />
                      {course.xpReward} XP
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectCourse(course.id)}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:opacity-95 text-white text-xs font-semibold cursor-pointer shadow-md shadow-emerald-500/5 transition-transform active:scale-95"
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Revoir</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{hasProgress ? "Reprendre" : "Commencer"}</span>
                      </>
                    )}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
