import { useEffect, useState } from 'react';
import type {
  AppScreen,
  EssayGradeRecord,
  OptionLetter,
  StudentSession,
} from './types/assessment';
import {
  clearSessionProgress,
  createInitialSession,
  loadSession,
  logoutSession,
  saveSession,
} from './utils/storage';
import { LoginView } from './components/LoginView';
import { DashboardView } from './components/DashboardView';
import { ExamView } from './components/ExamView';
import { ResultsView } from './components/ResultsView';

export default function App() {
  const [session, setSession] = useState<StudentSession | null>(() => {
    const existing = loadSession();
    if (existing) return existing;

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        const demo = createInitialSession('Siswa Latihan', 'XII IPA 1');
        saveSession(demo);
        return demo;
      }
    }
    return null;
  });

  const [screen, setScreen] = useState<AppScreen>(() => {
    const existing = loadSession();
    if (existing) {
      return existing.isSubmitted ? 'results' : 'dashboard';
    }
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'exam';
      }
    }
    return 'login';
  });

  useEffect(() => {
    if (session) {
      saveSession(session);
    }
  }, [session]);

  const handleLogin = (studentName: string, studentClass: string) => {
    const next = createInitialSession(studentName, studentClass);
    saveSession(next);
    setSession(next);
    setScreen('dashboard');
  };

  const handleSelectPG = (questionId: number, option: OptionLetter) => {
    setSession((prev) => {
      if (!prev || prev.isSubmitted) return prev;
      return {
        ...prev,
        pgAnswers: { ...prev.pgAnswers, [questionId]: option },
      };
    });
  };

  const handleChangeEssay = (questionId: number, text: string) => {
    setSession((prev) => {
      if (!prev || prev.isSubmitted) return prev;
      return {
        ...prev,
        essayAnswers: { ...prev.essayAnswers, [questionId]: text },
      };
    });
  };

  const handleNavigateQuestion = (questionId: number) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        currentQuestionId: questionId,
      };
    });
  };

  const handleSubmitExam = () => {
    setSession((prev) => {
      if (!prev) return prev;
      const initialGrades: Record<number, EssayGradeRecord> = {
        ...prev.essayGrades,
      };
      for (let id = 26; id <= 30; id++) {
        if (!initialGrades[id]) {
          initialGrades[id] = {
            status: (prev.essayAnswers[id] ?? '').trim()
              ? 'perlu_diperiksa'
              : 'belum_dinilai',
            criteriaScores: {},
          };
        }
      }
      return {
        ...prev,
        essayGrades: initialGrades,
        isSubmitted: true,
        submittedAt: new Date().toISOString(),
      };
    });
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateEssayGrade = (
    questionId: number,
    grade: EssayGradeRecord,
  ) => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        essayGrades: {
          ...prev.essayGrades,
          [questionId]: grade,
        },
      };
    });
  };

  const handleResetProgress = () => {
    setSession((prev) => {
      if (!prev) return prev;
      return clearSessionProgress(prev);
    });
    setScreen('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchStudent = () => {
    logoutSession();
    setSession(null);
    setScreen('login');
  };

  if (!session || screen === 'login') {
    return <LoginView onLogin={handleLogin} />;
  }

  if (screen === 'dashboard') {
    return (
      <DashboardView
        session={session}
        onStartOrContinue={() => {
          setScreen('exam');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onViewResults={() => {
          setScreen('results');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onResetProgress={handleResetProgress}
        onSwitchStudent={handleSwitchStudent}
      />
    );
  }

  if (screen === 'results' || session.isSubmitted) {
    return (
      <ResultsView
        session={session}
        onUpdateEssayGrade={handleUpdateEssayGrade}
        onGoDashboard={() => {
          setScreen('dashboard');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onResetProgress={handleResetProgress}
      />
    );
  }

  return (
    <ExamView
      session={session}
      onSelectPG={handleSelectPG}
      onChangeEssay={handleChangeEssay}
      onNavigateQuestion={handleNavigateQuestion}
      onSubmitExam={handleSubmitExam}
      onGoDashboard={() => {
        setScreen('dashboard');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      onResetProgress={handleResetProgress}
    />
  );
}
