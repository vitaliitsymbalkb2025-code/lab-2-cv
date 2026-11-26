function Header() {
  return (
    <header className="bg-slate-700 px-4 py-7 text-center text-white">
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
