function Experience() {
  return (
    <section
      aria-labelledby="experience-title"
      className="rounded border border-gray-300 bg-white p-5 hover:border-slate-500 dark:border-gray-700 dark:bg-gray-800"
    >
      <h2 id="experience-title" className="mb-3 border-b border-gray-300 pb-1 text-xl font-semibold text-slate-700 dark:border-gray-600 dark:text-gray-100">
        Досвід роботи
      </h2>
      <article>
        <h3 className="font-bold">Фріланс — розробка сайтів для бізнесу</h3>
        <p className="mt-1">Розробка та підтримка вебрішень для потреб малого бізнесу.</p>
      </article>
    </section>
  );
}

export default Experience;
