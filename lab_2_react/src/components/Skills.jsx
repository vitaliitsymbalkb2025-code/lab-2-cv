const skillGroups = [
  {
    title: 'Безпека та мережі',
    skills: ['Wireshark і Cisco Packet Tracer', 'Kali Linux', 'Розуміння вебвразливостей SQLi та XSS', 'Стандарт ISO/IEC 27001'],
  },
  {
    title: 'Інфраструктура та операційні системи',
    skills: ['Адміністрування Linux', 'Docker і VirtualBox', 'Автоматизація Bash/Zsh'],
  },
  {
    title: 'Розробка та інструменти',
    skills: ['TypeScript, Node.js, Python, C#, React', 'MySQL і SQLite', 'VS Code/Cursor, Ollama, LM Studio, Obsidian'],
  },
  {
    title: 'Soft skills',
    skills: ['Організація роботи та комунікація', 'Траблшутинг', 'Досвід старости групи'],
  },
];

function Skills() {
  return (
    <section
      aria-labelledby="skills-title"
      className="rounded border border-gray-300 bg-white p-5 hover:border-slate-500 md:col-span-2 dark:border-gray-700 dark:bg-gray-800"
    >
      <h2 id="skills-title" className="mb-3 border-b border-gray-300 pb-1 text-xl font-semibold text-slate-700 dark:border-gray-600 dark:text-gray-100">
        Навички
      </h2>
      <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-1 font-bold">{group.title}</h3>
            <ul className="list-disc pl-5">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
