/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { 
  Award, 
  Flame, 
  BookOpen, 
  Play, 
  Trophy, 
  Compass,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { Course, UserState, Language } from "../types";
import { translations } from "../translations";
import { motivationalQuotes } from "../data";
import { getTechIconBadge } from "./CoursesList";

interface StudentDashboardProps {
  courses: Course[];
  userState: UserState;
  currentLang: Language;
  setActiveTab: (tab: string) => void;
  setSelectedCourseId: (id: string | null) => void;
}

export default function StudentDashboard({
  courses,
  userState,
  currentLang,
  setActiveTab,
  setSelectedCourseId
}: StudentDashboardProps) {
  const t = translations[currentLang];
  const [randomQuote, setRandomQuote] = useState("");

  useEffect(() => {
    const list = motivationalQuotes[currentLang] || motivationalQuotes.fr;
    const randomIndex = Math.floor(Math.random() * list.length);
    setRandomQuote(list[randomIndex]);
  }, [currentLang]);

  // Fetch the active student courses that have progress or are completed
  const activeEnrolledCourses = courses.filter(course => {
    const hasProgress = userState.courseProgress[course.id] !== undefined;
    const isCompleted = userState.completedCourseIds.includes(course.id);
    return hasProgress || isCompleted;
  });

  return (
    <div className="space-y-8 font-sans animate-in fade-in duration-300">
      
      {/* Bento-Grid Header: Brand and Random Motivational Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Inspirational Quote Card */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-900 via-emerald-950 to-slate-950 border border-emerald-920/40 p-8 text-white flex flex-col justify-between shadow-xl">
          <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none">
            <Sparkles className="w-28 h-28 text-emerald-400" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.quoteTitle}</span>
            </div>
            <p className="text-lg sm:text-xl font-medium leading-relaxed italic text-emerald-50 max-w-xl">
              "{randomQuote || t.quoteTitle}"
            </p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <div className="h-1.5 w-12 rounded-full bg-emerald-400" />
            <span className="text-xs text-emerald-300 font-mono">EDIFY Motivation Engine</span>
          </div>
        </div>

        {/* Quick Summary XP/Streak Action Card */}
        <div className="rounded-3xl bg-white dark:bg-[#020617]/40 border border-gray-100 dark:border-slate-800 p-8 flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold">
                {t.brandName} Status
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                Tier: Academic Prodigy
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border border-emerald-100 dark:border-emerald-900/30">
              <Trophy className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-3 mt-6">
            <div className="flex justify-between items-center text-sm border-b border-gray-50 dark:border-slate-800 pb-2">
              <span className="text-gray-500 dark:text-slate-400 font-medium">{t.xpPoints}</span>
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{userState.xp} XP</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b border-gray-50 dark:border-slate-800 pb-2">
              <span className="text-gray-500 dark:text-slate-400 font-medium">{t.streakDays}</span>
              <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{userState.streak} {t.streakDays.split(" ")[0]}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 dark:text-slate-400 font-medium">{t.certificates}</span>
              <span className="font-mono font-bold text-teal-600 dark:text-teal-450">{userState.certificates.length}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bento Box Stats Column Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl text-emerald-600 dark:text-emerald-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {courses.length}
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-500 font-semibold">{t.catalog}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-amber-50 dark:bg-amber-950/20 rounded-xl text-amber-600 dark:text-amber-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {userState.certificates.length}
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-500 font-semibold">{t.certificates}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-rose-50 dark:bg-rose-950/20 rounded-xl text-rose-600 dark:text-rose-400">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {userState.streak} d
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-500 font-semibold">{t.streakDays}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl text-emerald-600 dark:text-emerald-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {userState.xp}
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-500 font-semibold">{t.xpPoints}</p>
          </div>
        </div>
      </div>

      {/* Progressive study follow up list */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-8 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-500" />
          <span>{t.activeProgress}</span>
        </h3>

        {activeEnrolledCourses.length === 0 ? (
          <div className="py-12 flex flex-col items-center text-center space-y-4 max-w-sm mx-auto">
            <div className="p-4 bg-gray-50 dark:bg-[#020617]/50 rounded-full border border-gray-100 dark:border-slate-800">
              <Compass className="w-10 h-10 text-gray-400 dark:text-gray-600" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                {t.noCoursesYet}
              </p>
            </div>
            <button
              onClick={() => setActiveTab("catalog")}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:opacity-95 text-white text-xs font-semibold cursor-pointer shadow-md shadow-emerald-500/10 transition-transform active:scale-95"
            >
              <span>{t.catalog}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {activeEnrolledCourses.map(course => {
              const currentChapterIndex = userState.courseProgress[course.id] ?? 0;
              const totalChapters = course.chapters.length;
              const isCompleted = userState.completedCourseIds.includes(course.id);
              
              const progressPercentage = isCompleted 
                ? 100 
                : Math.min(100, Math.round((currentChapterIndex / totalChapters) * 100));

              return (
                <div 
                  key={course.id} 
                  className="p-5 rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-[#020617]/50 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-teal-200 dark:hover:border-slate-700 transition-all font-sans text-left"
                >
                  <div className="flex items-start gap-4 flex-1">
                    {/* Visual Technology logo badge */}
                    {getTechIconBadge(course.id, course.title.fr, course.subject)}

                    <div className="space-y-2 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400">
                          {t.allSubjectsList[course.subject as keyof typeof t.allSubjectsList] || course.subject}
                        </span>
                        <span className="text-xs font-mono text-gray-400">
                          {course.difficulty}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-gray-900 dark:text-white leading-snug">
                        {course.title[currentLang] || course.title.fr}
                      </h4>
                      
                      {/* Progress tracking indicators */}
                      <div className="flex items-center gap-3 max-w-md">
                        <div className="h-2 flex-1 rounded-full bg-gray-200 dark:bg-[#020617] overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${isCompleted ? 'bg-emerald-505 bg-emerald-500' : 'bg-gradient-to-r from-teal-500 to-emerald-500'}`} 
                            style={{ width: `${progressPercentage}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono font-bold text-gray-700 dark:text-slate-400">
                          {progressPercentage}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {isCompleted ? (
                      <span className="px-3.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1.5 font-bold">
                        <Award className="w-4 h-4" />
                        {t.completed}
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedCourseId(course.id);
                          setActiveTab("catalog");
                        }}
                        className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 hover:opacity-95 text-white text-xs font-semibold cursor-pointer shadow-sm transition-transform active:scale-95"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{t.resumeCourse}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
