import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

import { OnboardingPage }    from './pages/auth/OnboardingPage.jsx';
import { DashboardPage }     from './pages/dashboard/DashboardPage.jsx';
import { WorkoutPage }       from './pages/workout/WorkoutPage.jsx';
import { NutritionPage }     from './pages/nutrition/NutritionPage.jsx';
import { SupplementsPage }   from './pages/supplements/SupplementsPage.jsx';
import { ProgressPage }      from './pages/progress/ProgressPage.jsx';
import { AICoachPage }       from './pages/ai/AICoachPage.jsx';
import { ProfilePage }       from './pages/profile/ProfilePage.jsx';
import { AppLayout }         from './layouts/AppLayout.jsx';
import { PageLoader }        from './components/common/Loader.jsx';

import { useUserStore }      from './store/userStore.js';
import { useProgressStore }  from './store/progressStore.js';
import { useThemeStore }     from './store/themeStore.js';
import { generateMetrics }   from './utils/fitnessCalculator.js';

export default function App() {
  const [activePage, setActivePage]   = useState('dashboard');
  const [appReady, setAppReady]       = useState(false);

  const { profile, metrics, xp, streak, totalWorkouts,
          setProfile, addXP, incrementStreak, incrementWorkouts,
          updateProfile } = useUserStore();
  const { tasks, toggleTask }         = useProgressStore();
  const { current: theme, setTheme }  = useThemeStore();

  // Boot — apply saved theme, tiny delay for fonts
  useEffect(() => {
    setTheme(theme);
    const t = setTimeout(() => setAppReady(true), 600);
    return () => clearTimeout(t);
  }, []);

  const handleOnboardingComplete = (formData) => {
    setProfile(formData);
    setActivePage('dashboard');
  };

  const handleToggleTask = (taskId) => {
    const wasDone = tasks[taskId];
    toggleTask(taskId);
    if (!wasDone) addXP({ water:30, workout:50, protein:40, sleep:30, steps:30 }[taskId] || 20);
  };

  const computedMetrics = metrics || (profile.onboardingComplete ? generateMetrics(profile) : null);

  if (!appReady) return <PageLoader messages={['Initializing GYMOS AI…']} />;

  // Not onboarded yet
  if (!profile.onboardingComplete) {
    return (
      <>
        <Toaster position="top-center" toastOptions={{ style: { background: '#16161f', color: '#f0f0f8', border: '1px solid rgba(255,255,255,0.08)', fontSize: '13px' } }} />
        <OnboardingPage onComplete={handleOnboardingComplete} />
      </>
    );
  }

  const pageProps = { profile, metrics: computedMetrics, xp, streak, totalWorkouts };

  const pages = {
    dashboard:   <DashboardPage   {...pageProps} tasks={tasks} onToggleTask={handleToggleTask} onNavigate={setActivePage} />,
    workout:     <WorkoutPage     {...pageProps} onAddXP={addXP} onIncrementWorkouts={incrementWorkouts} />,
    nutrition:   <NutritionPage   {...pageProps} />,
    supplements: <SupplementsPage {...pageProps} />,
    progress:    <ProgressPage    {...pageProps} />,
    ai:          <AICoachPage     {...pageProps} />,
    profile:     <ProfilePage     {...pageProps} onThemeChange={setTheme} currentTheme={theme} />,
  };

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: { background: '#16161f', color: '#f0f0f8', border: '1px solid rgba(255,255,255,0.08)', fontSize: '13px' },
          success: { iconTheme: { primary: '#00e676', secondary: '#000' } },
        }}
      />
      <AppLayout activePage={activePage} onNavigate={setActivePage} xp={xp} streak={streak}>
        {pages[activePage] || pages.dashboard}
      </AppLayout>
    </>
  );
}
