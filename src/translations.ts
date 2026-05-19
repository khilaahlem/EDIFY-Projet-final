/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from "./types";

export interface TranslationDictionary {
  brandName: string;
  studentRole: string;
  professorRole: string;
  themeToggle: string;
  langSelect: string;
  dashboard: string;
  catalog: string;
  aiPractice: string;
  certificates: string;
  adminConsole: string;
  xpPoints: string;
  streakDays: string;
  quoteTitle: string;
  activeProgress: string;
  noCoursesYet: string;
  resumeCourse: string;
  completed: string;
  searchPlaceholder: string;
  allSubjects: string;
  difficultyAll: string;
  difficultyDebutant: string;
  difficultyIntermediaire: string;
  difficultyAvance: string;
  allSubjectsList: {
    "Informatique": string;
    "Mathématiques": string;
    "Physique-Chimie": string;
    "Management": string;
    "Langues": string;
  };
  chapters: string;
  practiceRoom: string;
  validateCode: string;
  sandboxInfo: string;
  sandboxSuccess: string;
  sandboxFailure: string;
  finalExam: string;
  startExam: string;
  correctAnswer: string;
  wrongAnswer: string;
  examScoreReceived: string;
  passExamMessage: string;
  failExamMessage: string;
  unlockCertificateBtn: string;
  socraticAssistant: string;
  socraticPromptPlaceholder: string;
  askButton: string;
  aiGeneratingQuiz: string;
  themeQuizLabel: string;
  generateQuizBtn: string;
  noCertificatesTitle: string;
  recipientNameLabel: string;
  chooseThemeLabel: string;
  printCertificateBtn: string;
  professorDashboardTitle: string;
  professorWelcome: string;
  classStatsTitle: string;
  totalStudents: string;
  avgScore: string;
  activeStreak: string;
  courseCreatorTitle: string;
  courseTitleLabel: string;
  courseDescLabel: string;
  courseSubjectLabel: string;
  courseDiffLabel: string;
  courseXPRewardLabel: string;
  chaptersHeader: string;
  chapterTitleLabel: string;
  chapterContentLabel: string;
  addChapterBtn: string;
  exercisePromptLabel: string;
  exerciseInitialCodeLabel: string;
  exerciseExpectedOutputLabel: string;
  examQuestionsHeader: string;
  examQuestionTextLabel: string;
  optionLabel: string;
  correctIndexLabel: string;
  explanationLabel: string;
  addExamQuestionBtn: string;
  publishCourseBtn: string;
  successCoursePublished: string;
  errorMissingFields: string;
  apiStateOnline: string;
  apiStateOffline: string;
  degreeOfValidation: string;
  byEduQuest: string;
  certThemePrestige: string;
  certThemeClassic: string;
  certThemeModern: string;
  slide: string;
  finalScore: string;
  retry: string;
  backToDashboard: string;
  login: string;
  signup: string;
  logout: string;
  emailLabel: string;
  passwordLabel: string;
  usernameLabel: string;
  roleLabel: string;
  loginSuccess: string;
  signupSuccess: string;
  invalidCredentials: string;
  studentOption: string;
  professorOption: string;
  alreadyHaveAccount: string;
  dontHaveAccount: string;
  signinBtn: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  fr: {
    brandName: "EDIFY",
    studentRole: "Étudiant",
    professorRole: "Enseignant",
    themeToggle: "Changer de thème",
    langSelect: "Langue",
    dashboard: "Tableau de Bord",
    catalog: "Catalogue de Cours",
    aiPractice: "Générateur IA de Quiz",
    certificates: "Mes Certificats",
    adminConsole: "Espace Professeur",
    xpPoints: "XP Gagnés",
    streakDays: "Série d'Études",
    quoteTitle: "Pensée Inspirante du Jour",
    activeProgress: "Ma Progression Académique",
    noCoursesYet: "Aucun cours commencé. Explorez le catalogue pour vous inscrire !",
    resumeCourse: "Reprendre l'étude",
    completed: "Terminé",
    searchPlaceholder: "Rechercher un sujet ou un mot-clé...",
    allSubjects: "Toutes les matières",
    difficultyAll: "Tous les niveaux",
    difficultyDebutant: "Débutant",
    difficultyIntermediaire: "Intermédiaire",
    difficultyAvance: "Avancé",
    allSubjectsList: {
      "Informatique": "Informatique",
      "Mathématiques": "Mathématiques",
      "Physique-Chimie": "Physique-Chimie",
      "Management": "Management",
      "Langues": "Langues & Lettres"
    },
    chapters: "Chapitres",
    practiceRoom: "Bac à Sable Interactif",
    validateCode: "Exécuter & Compiler",
    sandboxInfo: "Résolvez le problème en éditant le code ci-dessous. Le compilateur simulé validera automatiquement les résultats attendus.",
    sandboxSuccess: "Félicitations ! Votre code est correct et passe tous les cas de tests académiques. +50 XP octroyés !",
    sandboxFailure: "Échec de la compilation. Le résultat obtenu ne correspond pas à la valeur attendue. Réessayez ou examinez la leçon.",
    finalExam: "Évaluation Finale du Cours",
    startExam: "Lancer le Module d'Examen",
    correctAnswer: "Bonne réponse ! ",
    wrongAnswer: "Mauvaise réponse. ",
    examScoreReceived: "Votre score à cet examen :",
    passExamMessage: "Félicitations ! Vous avez atteint le score requis de 70%. Votre certificat officiel de réussite a été émis !",
    failExamMessage: "Votre score est inférieur à 70%. Réétudiez les chapitres et retentez votre chance pour décrocher votre diplôme !",
    unlockCertificateBtn: "Voir mon Certificat",
    socraticAssistant: "Tuteur IA Socratique",
    socraticPromptPlaceholder: "Posez une question sur le concept de cette leçon...",
    askButton: "Demander",
    aiGeneratingQuiz: "L'intelligence artificielle compose votre examen sur-mesure...",
    themeQuizLabel: "Saisissez un thème d'étude libre (ex: Les pointeurs en C, CSS Flexbox)",
    generateQuizBtn: "Générer le Quiz par IA",
    noCertificatesTitle: "Vous n'avez pas encore validé de diplôme. Continuez à étudier et validez les examens finals pour les afficher ici !",
    recipientNameLabel: "Personnaliser le Nom d'Étude sur le Diplôme",
    chooseThemeLabel: "Sélectionner la Thématique Visuelle",
    printCertificateBtn: "Imprimer mon Certificat / Enregistrer PDF",
    professorDashboardTitle: "Console d'Administration & Statistiques",
    professorWelcome: "Bonjour Professeur ! Gérez le cursus et concevez de nouveaux cours interactifs en temps réel.",
    classStatsTitle: "Indicateurs d'Activité de la Classe",
    totalStudents: "Étudiants Inscrits",
    avgScore: "Moyenne aux Examens",
    activeStreak: "Série Active Globale",
    courseCreatorTitle: "Créateur de Cours à chaud",
    courseTitleLabel: "Titre du Cours",
    courseDescLabel: "Description du Cours",
    courseSubjectLabel: "Matière Académique",
    courseXPRewardLabel: "XP de Récompense",
    courseDiffLabel: "Niveau de Difficulté",
    chaptersHeader: "Chapitres & Contenus",
    chapterTitleLabel: "Titre du Chapitre",
    chapterContentLabel: "Contenu Pédagogique (Markdown ou formules)",
    addChapterBtn: "Ajouter un Chapitre",
    exercisePromptLabel: "Enoncé de l'exercice pour le Bac à Sable (facultatif)",
    exerciseInitialCodeLabel: "Squelette de code initial",
    exerciseExpectedOutputLabel: "Résultat attendu en console",
    examQuestionsHeader: "Questions de l'Examen Final (QCM)",
    examQuestionTextLabel: "Question",
    optionLabel: "Option",
    correctIndexLabel: "Index de la Réponse Correcte (0 à 3)",
    explanationLabel: "Explication de la réponse",
    addExamQuestionBtn: "Ajouter une Question d'Examen",
    publishCourseBtn: "Publier le Cours sur le Catalogue",
    successCoursePublished: "Le cours a été publié avec succès et est immédiatement disponible pour vos étudiants !",
    errorMissingFields: "Veuillez remplir tous les champs obligatoires, y compris au moins un chapitre et une question d'examen.",
    apiStateOnline: "Tuteur IA En ligne",
    apiStateOffline: "Tuteur IA Mode Local Sûr",
    degreeOfValidation: "Certificat de Réussite Académique",
    byEduQuest: "Décerné officiellement par l'Institut EduQuest",
    certThemePrestige: "Or Prestige",
    certThemeClassic: "Classique Académique",
    certThemeModern: "Moderne IA",
    slide: "Diapositive",
    finalScore: "Score Final",
    retry: "Recommencer",
    backToDashboard: "Retour au Dashboard",
    login: "Se connecter",
    signup: "S'inscrire",
    logout: "Se déconnecter",
    emailLabel: "Adresse e-mail",
    passwordLabel: "Mot de passe",
    usernameLabel: "Pseudonyme",
    roleLabel: "Type de compte",
    loginSuccess: "Connexion réussie ! Heureux de vous revoir.",
    signupSuccess: "Compte créé avec succès ! Bienvenue sur EduQuest.",
    invalidCredentials: "Email ou mot de passe incorrect.",
    studentOption: "Étudiant (Apprendre & Gagner XP)",
    professorOption: "Professeur (Créer des cours & Statistiques)",
    alreadyHaveAccount: "Vous avez déjà un compte ?",
    dontHaveAccount: "Pas encore de compte ?",
    signinBtn: "S'identifier"
  },
  en: {
    brandName: "EDIFY",
    studentRole: "Student",
    professorRole: "Teacher",
    themeToggle: "Change Theme",
    langSelect: "Language",
    dashboard: "Dashboard",
    catalog: "Course Catalog",
    aiPractice: "AI Quiz Generator",
    certificates: "My Certificates",
    adminConsole: "Teacher Hub",
    xpPoints: "XP Earned",
    streakDays: "Study Streak",
    quoteTitle: "Motivational Quote of the Day",
    activeProgress: "My Academic Progress",
    noCoursesYet: "No current enrolled courses. Explore our catalog to sign up!",
    resumeCourse: "Resume Study",
    completed: "Completed",
    searchPlaceholder: "Search for a chapter or keyword...",
    allSubjects: "All subjects",
    difficultyAll: "All levels",
    difficultyDebutant: "Beginner",
    difficultyIntermediaire: "Intermediate",
    difficultyAvance: "Advanced",
    allSubjectsList: {
      "Informatique": "Computer Science",
      "Mathématiques": "Mathematics",
      "Physique-Chimie": "Physics & Chemistry",
      "Management": "Management",
      "Langues": "Languages & Arts"
    },
    chapters: "Chapters",
    practiceRoom: "Interactive Code Sandbox",
    validateCode: "Run & Compile Code",
    sandboxInfo: "Solve the prompt below by editing the script. The simulated parser automatically rates your logic output.",
    sandboxSuccess: "Splendid! Your code compiles and passes all unit constraints. +50 XP granted!",
    sandboxFailure: "Compilation failure. The printed output doesn't match the expectation. Retouch your algorithm.",
    finalExam: "Final Course Assessment",
    startExam: "Launch MCQ Module",
    correctAnswer: "Correct answer! ",
    wrongAnswer: "Incorrect choice. ",
    examScoreReceived: "Your score for this exam:",
    passExamMessage: "Brilliant! You scored 70% or more. Your customized official certificate has been issued!",
    failExamMessage: "Your score was below 70%. Re-study chapters and retake your evaluation to pass!",
    unlockCertificateBtn: "View Certificate",
    socraticAssistant: "Socratic AI Tutor",
    socraticPromptPlaceholder: "Ask anything about this chapter's concepts...",
    askButton: "Inquire",
    aiGeneratingQuiz: "The AI is composing your customized question sheet...",
    themeQuizLabel: "Fill any open study topic (e.g. C pointers, CSS Flexbox grids)",
    generateQuizBtn: "Generate Custom Quiz with Gemini",
    noCertificatesTitle: "You have not validated any diplomas. Keep learning, practice coding and unlock certifications!",
    recipientNameLabel: "Personalize Pupil Name on Degree Document",
    chooseThemeLabel: "Select Visual Decor Theme",
    printCertificateBtn: "Print Certificate / Save PDF",
    professorDashboardTitle: "Administration Hub & Logs",
    professorWelcome: "Welcome Professor! Design courses, slide packs, interactive mock interpreters, and monitor school stats.",
    classStatsTitle: "Global Class Enrollment Analytics",
    totalStudents: "Enrolled Students",
    avgScore: "Average Test Score",
    activeStreak: "Average Daily Streak",
    courseCreatorTitle: "On-the-fly Course Blueprint",
    courseTitleLabel: "Course Title",
    courseDescLabel: "Course Description",
    courseSubjectLabel: "Academic Stream",
    courseXPRewardLabel: "XP Award Value",
    courseDiffLabel: "Difficulty Complexity",
    chaptersHeader: "Chapters & Syllabus",
    chapterTitleLabel: "Chapter Title",
    chapterContentLabel: "Pedagogical Material (Markdown / Math expressions)",
    addChapterBtn: "Add Chapter Lesson",
    exercisePromptLabel: "Sandbox Code Exercise prompt (optional)",
    exerciseInitialCodeLabel: "Initial boilerplate template",
    exerciseExpectedOutputLabel: "Expected console stdout",
    examQuestionsHeader: "Final MCQ Evaluation Bank",
    examQuestionTextLabel: "Question sentence",
    optionLabel: "Proposed Option",
    correctIndexLabel: "Correct Answer index (0 to 3)",
    explanationLabel: "Answer Contextual Explanation",
    addExamQuestionBtn: "Append MCQ Case",
    publishCourseBtn: "Publish Course live to Catalog",
    successCoursePublished: "Course published successfully! It has been linked straight to public student catalogs.",
    errorMissingFields: "Please write down all mandatory details, including at least 1 chapter and 1 active MCQ quest.",
    apiStateOnline: "Gemini Tutor Online",
    apiStateOffline: "Tuteur Mode Local Safe",
    degreeOfValidation: "Official Certificate of Excellence",
    byEduQuest: "Officially granted by the EduQuest Teaching Board",
    certThemePrestige: "Prestige Gold",
    certThemeClassic: "Academic Classic",
    certThemeModern: "Modern Synth AI",
    slide: "Slide",
    finalScore: "Final Score",
    retry: "Retry System",
    backToDashboard: "Return to Dashboard",
    login: "Log In",
    signup: "Sign Up",
    logout: "Log Out",
    emailLabel: "Email Address",
    passwordLabel: "Password",
    usernameLabel: "Username",
    roleLabel: "Account Type",
    loginSuccess: "Successful login! Welcome back.",
    signupSuccess: "Account created successfully! Welcome to EduQuest.",
    invalidCredentials: "Invalid email or password.",
    studentOption: "Student (Learn & Earn XP)",
    professorOption: "Professor (Create courses & Track stats)",
    alreadyHaveAccount: "Already have an account?",
    dontHaveAccount: "Don't have an account?",
    signinBtn: "Sign In"
  },
  ar: {
    brandName: "EDIFY",
    studentRole: "طالب",
    professorRole: "أستاذ",
    themeToggle: "تغيير المظهر العام",
    langSelect: "اللغة المختارة",
    dashboard: "لوحة التحكم",
    catalog: "دليل المناهج والمسارات",
    aiPractice: "مولد اختبارات الذكاء الاصطناعي",
    certificates: "شهاداتي المعتمدة",
    adminConsole: "فضاء الأستاذ",
    xpPoints: "نقاط الخبرة XP",
    streakDays: "أيام الحضور والالتزام",
    quoteTitle: "الحكمة اليومية الملهمة",
    activeProgress: "مشرع تقدمي ودروسي الحالية",
    noCoursesYet: "لا توجد مساقات مشغلة حالياً. تفضل بتصفح الدليل لبدء رحلتك!",
    resumeCourse: "استكمال التعلم والمتابعة",
    completed: "مكتمل بنجاح",
    searchPlaceholder: "ابحث عن موضوع، عنوان أو مهارة...",
    allSubjects: "جميع التخصصات المتاحة",
    difficultyAll: "كل المستويات",
    difficultyDebutant: "مبتدئ",
    difficultyIntermediaire: "متوسط",
    difficultyAvance: "متقدم",
    allSubjectsList: {
      "Informatique": "هندسة الحاسوب والبرمجة",
      "Mathématiques": "الرياضيات التطبيقية",
      "Physique-Chimie": "العلوم الفيزيائية والكيميائية",
      "Management": "إدارة الأعمال والمرونة",
      "Langues": "اللغات والاتصال الحديث"
    },
    chapters: "الفصول الدراسية متباينة الأهداف",
    practiceRoom: "مختبر البرمجة البرمجي (Sandbox)",
    validateCode: "محاكاة وتشغيل الكود",
    sandboxInfo: "قم بحل التمرين البرمجي وصياغة الدالة أدناه بشكل سليم. سيتولى المترجم الذكي موازنة النواتج تلقائياً لمنحك ميزتك.",
    sandboxSuccess: "رائع جداً! نجح برنامجك في تخطي الفحوص البرمجية المعيارية وحصلت على 50+ نقطة خبرة مضافة لمجموعك!",
    sandboxFailure: "فشل تجميع وبناء الكود. النواتج لا تماثل المتوقع. أعد تدقيق المتغيرات وشرط الحل.",
    finalExam: "مساق التقييم النهائي والأطروحة",
    startExam: "بدء وحدة الأسئلة والتقييم النهائي",
    correctAnswer: "إجابة صائبة ومثيرة! ",
    wrongAnswer: "خيار غير دقيق للأسف. ",
    examScoreReceived: "نتيجتك الإجمالية في هذا المساق العملي:",
    passExamMessage: "مبارك الفوز! حققت نسبة تفوق تجاوزت 70%. تم إصدار شهادتك الرسمية بنجاح لمجهودك الدؤوب!",
    failExamMessage: "حصلت على نسبة أقل من 70%. تفضل بمراجعة الفصول وإعادة تفقد الدروس واجتياز الامتحان لاحقاً.",
    unlockCertificateBtn: "استعراض ورؤية الشهادة الرسمية",
    socraticAssistant: "البروفيسور السقراطي المعزز بالذكاء الاصطناعي",
    socraticPromptPlaceholder: "اطرح أسئلتك بخصوص نظرية هذا الفصل البرمجي...",
    askButton: "طرح السؤال",
    aiGeneratingQuiz: "يتولى المحرك التوليدي صياغة اختبار مهيكل خصيصاً لك حالياً...",
    themeQuizLabel: "اكتب المجال الذي تريد إجراء اختبار تقييمي فوري فيه (مثال: المؤشرات في لغة C، شبكات الفلكس بوكس)",
    generateQuizBtn: "توليد الأسئلة فورياً ببرفقة جيميناي",
    noCertificatesTitle: "لم تحصل على دبلومات أو شهادات بعد. باشر دراسة المناهج وحل الاختبارات الختامية لإضافتها هنا!",
    recipientNameLabel: "تخصيص وكتابة اسم الطالب ثلاثياً في الشهادة",
    chooseThemeLabel: "انتقاء النمط البصري وسمة التكريم",
    printCertificateBtn: "طباعة الشهادة الرسمية / حفظ كـ PDF",
    professorDashboardTitle: "بوابة المتابعة وبناء المناهج الأكاديمية",
    professorWelcome: "أهلاً بك يا حضرة الأستاذ الفاضل! تحكم ببث الدروس وصياغة المسائل المعيارية المباشرة بكل سلاسة واقتدار.",
    classStatsTitle: "إحصائيات ومقاييس فصول التفاعل",
    totalStudents: "المنتسبون للمساقات",
    avgScore: "متوسط معدل العلامات",
    activeStreak: "معدل تفاعل المجموعات",
    courseCreatorTitle: "محرر وبناء الخطط والدروس الحية",
    courseTitleLabel: "عنوان المنهج",
    courseDescLabel: "شرح وتبسيط الأهداف التعليمية",
    courseSubjectLabel: "التصنيف الأكاديمي للمساق",
    courseXPRewardLabel: "جوائز نقاط الخبرة المطلقة",
    courseDiffLabel: "صعوبة المنهج التقييمية",
    chaptersHeader: "قائمة الدروس والفصول المفصلة",
    chapterTitleLabel: "عنوان الدرس البديل",
    chapterContentLabel: "المادة البيداغوجية والشروحات (تدعم التنسيقات والمعادلات)",
    addChapterBtn: "إدراج فصل دراسي جديد",
    exercisePromptLabel: "شرط تمرين البرمجة للمختبر (اختياري)",
    exerciseInitialCodeLabel: "مسار الكود المبدئي والبداية",
    exerciseExpectedOutputLabel: "الناتج المتوقع في شاشة العرض",
    examQuestionsHeader: "بنك خيارات ومحاضر تقييم الامتحان الختامي",
    examQuestionTextLabel: "سؤال التقييم",
    optionLabel: "الخيار المقترح",
    correctIndexLabel: "رقم مؤشر الإجابة الفائزة (من 0 إلى 3)",
    explanationLabel: "الشرح الأكاديمي المفصل للإجابة",
    addExamQuestionBtn: "إلحاق سؤال بالاختبار الختامي",
    publishCourseBtn: "نشر وإطلاق المساق للطلاب المباشرين",
    successCoursePublished: "تم نشر مساقك العملي بنجاح تام وتم تفعيله فوراً في أدلة تفحص الطلاب بالدليل الكامل !",
    errorMissingFields: "يرجى تعبئة كافة الحقول الأكاديمية المطلوبة والمتابعة، متضمناً على الأقل فصلاً دراسياً واحداً وسؤال تقييم ختامي.",
    apiStateOnline: "الذكاء الاصطناعي متصل وجاهز",
    apiStateOffline: "تخزين محلي مؤمن سحابياً",
    degreeOfValidation: "شهادة الامتياز الأكاديمي المكتسبة والتقدير",
    byEduQuest: "ممنوحة وموثقة رسمياً من قبل الهيئة العليا للتدريب بإيديوكويست",
    certThemePrestige: "الذهب الإمبراطوري",
    certThemeClassic: "الأكاديمي الكلاسيكي المتقن",
    certThemeModern: "الذكاء الاصطناعي السحابي الحديث",
    slide: "شريحة",
    finalScore: "النتيجة النهائية",
    retry: "إعادة الاختبار",
    backToDashboard: "العودة للوحة الرئيسية",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    logout: "تسجيل الخروج",
    emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور",
    usernameLabel: "اسم المستخدم",
    roleLabel: "نوع الحساب",
    loginSuccess: "تم تسجيل الدخول بنجاح! مرحبًا بعودتك.",
    signupSuccess: "تم إنشاء حسابك بنجاح! مرحبًا بك في إيديوكويست.",
    invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صالحة.",
    studentOption: "طالب (التعلم وكسب الخبرة)",
    professorOption: "أستاذ (إنشاء المساقات وإدارتها)",
    alreadyHaveAccount: "هل لديك حساب بالفعل؟",
    dontHaveAccount: "ليس لديك حساب بعد؟",
    signinBtn: "دخول"
  }
};
