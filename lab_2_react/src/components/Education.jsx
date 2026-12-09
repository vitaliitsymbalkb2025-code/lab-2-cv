function Education() {
  return (
    <section
      aria-labelledby="education-title"
      className="rounded border border-gray-300 bg-white p-5 hover:border-slate-500 dark:border-gray-700 dark:bg-gray-800"
    >
      <h2 id="education-title" className="mb-3 border-b border-gray-300 pb-1 text-xl font-semibold text-slate-700 dark:border-gray-600 dark:text-gray-100">
        Освіта
      </h2>
      <article>
        <h3 className="font-bold">Національний університет «Львівська політехніка»</h3>
        <p className="mt-1">Спеціальність «Кібербезпека».</p>
      </article>
    </section>
  );
}

export default Education;
