/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Sandbox {
  prompt: {
    fr: string;
    en: string;
    ar: string;
  };
  initialCode: string;
  expectedOutput: string;
  placeholder?: string;
  testCases: {
    input?: string;
    expected: string;
    testFn: string; // JavaScript validation code or simple check
  };
}

export interface Chapter {
  id: string;
  title: {
    fr: string;
    en: string;
    ar: string;
  };
  content: {
    fr: string;
    en: string;
    ar: string;
  };
  codeSandbox?: Sandbox;
}

export interface Question {
  id: string;
  text: {
    fr: string;
    en: string;
    ar: string;
  };
  options: {
    fr: string[];
    en: string[];
    ar: string[];
  };
  correctAnswer: number; // 0-based index
  explanation: {
    fr: string;
    en: string;
    ar: string;
  };
}

export interface Course {
  id: string;
  title: {
    fr: string;
    en: string;
    ar: string;
  };
  description: {
    fr: string;
    en: string;
    ar: string;
  };
  subject: "Informatique" | "Mathématiques" | "Physique-Chimie" | "Management" | "Langues";
  difficulty: "Débutant" | "Intermédiaire" | "Avancé";
  xpReward: number;
  chapters: Chapter[];
  exam: Question[];
  isCustom?: boolean;
}

export interface Certificate {
  id: string;
  courseId: string;
  courseTitle: string;
  courseSubject: string;
  date: string;
  recipientName: string;
  theme: "gold" | "academic" | "modern";
}

export interface UserState {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  completedCourseIds: string[];
  courseProgress: { [courseId: string]: number }; // Active chapter index
  examScores: { [courseId: string]: number }; // Highest score in %
  certificates: Certificate[];
  role: "student" | "professor";
  username?: string;
  email?: string;
  isLoggedIn?: boolean;
}

export type Language = "fr" | "en" | "ar";
export type Theme = "light" | "dark";
