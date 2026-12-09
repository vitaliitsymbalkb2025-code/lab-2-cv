function Profile() {
  return (
    <section
      aria-labelledby="profile-title"
      className="rounded border border-gray-300 bg-white p-5 hover:border-slate-500 md:col-span-2 dark:border-gray-700 dark:bg-gray-800"
    >
      <h2 id="profile-title" className="mb-3 border-b border-gray-300 pb-1 text-xl font-semibold text-slate-700 dark:border-gray-600 dark:text-gray-100">
        Профіль
      </h2>
      <p>
        Мотивований студент напрямку «Кібербезпека» з досвідом розробки
        програмного забезпечення та адміністрування Linux. Прагну
        розвиватися як DevSecOps Engineer, автоматизувати процеси безпеки
        та створювати надійну інфраструктуру для розробки.
      </p>
    </section>
  );
}

export default Profile;
