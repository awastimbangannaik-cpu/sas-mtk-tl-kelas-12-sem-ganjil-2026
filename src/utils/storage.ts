import type { StudentSession } from '../types/assessment';

const STORAGE_KEY = 'lsas_mat_lanjut_pro_session_v1';

export function createInitialSession(
  studentName: string,
  studentClass: string,
): StudentSession {
  return {
    studentName: studentName.trim(),
    studentClass: studentClass.trim(),
    pgAnswers: {},
    essayAnswers: {},
    essayGrades: {},
    currentQuestionId: 1,
    isSubmitted: false,
    submittedAt: null,
    lastUpdatedAt: new Date().toISOString(),
  };
}

export function loadSession(): StudentSession | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudentSession>;
    if (
      !parsed ||
      typeof parsed.studentName !== 'string' ||
      !parsed.studentName.trim() ||
      typeof parsed.studentClass !== 'string' ||
      !parsed.studentClass.trim()
    ) {
      return null;
    }
    return {
      studentName: parsed.studentName,
      studentClass: parsed.studentClass,
      pgAnswers: parsed.pgAnswers ?? {},
      essayAnswers: parsed.essayAnswers ?? {},
      essayGrades: parsed.essayGrades ?? {},
      currentQuestionId:
        typeof parsed.currentQuestionId === 'number' &&
        parsed.currentQuestionId >= 1 &&
        parsed.currentQuestionId <= 30
          ? parsed.currentQuestionId
          : 1,
      isSubmitted: Boolean(parsed.isSubmitted),
      submittedAt: parsed.submittedAt ?? null,
      lastUpdatedAt: parsed.lastUpdatedAt ?? new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveSession(session: StudentSession): void {
  try {
    const updated: StudentSession = {
      ...session,
      lastUpdatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearSessionProgress(session: StudentSession): StudentSession {
  const reset: StudentSession = {
    studentName: session.studentName,
    studentClass: session.studentClass,
    pgAnswers: {},
    essayAnswers: {},
    essayGrades: {},
    currentQuestionId: 1,
    isSubmitted: false,
    submittedAt: null,
    lastUpdatedAt: new Date().toISOString(),
  };
  saveSession(reset);
  return reset;
}

export function logoutSession(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
