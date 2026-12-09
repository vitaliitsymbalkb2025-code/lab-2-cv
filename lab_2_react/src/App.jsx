import { useEffect, useState } from 'react';
import ContactForm from './components/ContactForm';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Profile from './components/Profile';
import Reviews from './components/Reviews';
import Skills from './components/Skills';

function getThemeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState('light');

  // автоматичне перемикання при початковому завантаженні
  useEffect(() => {
    setTheme(getThemeByTime());
  }, []);

  // застосовуємо клас dark до <html>, щоб працював варіант dark: з Tailwind
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 dark:bg-gray-900 dark:text-gray-200">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="mx-auto my-6 grid max-w-4xl gap-4 px-3 md:grid-cols-2">
        <Profile />
        <Experience />
        <Education />
        <Skills />
        <Reviews />
      </main>
      <Footer />
      <ContactForm />
    </div>
  );
}

export default App;
