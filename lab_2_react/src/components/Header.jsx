function Header({ theme, onToggleTheme }) {
  return (
    <header className="relative bg-slate-700 px-4 py-7 text-center text-white dark:bg-gray-950">
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label="Перемкнути тему"
        className="mb-3 rounded border border-gray-300 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-gray-100 sm:absolute sm:top-3 sm:right-3 sm:mb-0 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
      >
        {theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема'}
      </button>
      <h1 className="mb-1 text-2xl font-bold md:text-3xl">Цимбал Віталій Юрійович</h1>
      <p className="text-lg italic text-gray-200">DevSecOps Engineer</p>
      <address className="mt-3 flex flex-col items-center gap-1 text-sm not-italic text-gray-300 sm:flex-row sm:justify-center sm:gap-5">
        <span>м. Львів</span>
        <a className="hover:text-orange-300 hover:underline" href="tel:+380507792118">+380 50 779 21 18</a>
        <a className="underline hover:text-orange-300" href="mailto:vitalii.tsymbal.kb.2025@lpnu.ua">
          vitalii.tsymbal.kb.2025@lpnu.ua
        </a>
      </address>
    </header>
  );
}

export default Header;
