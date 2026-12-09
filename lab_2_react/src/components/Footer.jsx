import { useEffect, useState } from 'react';

function Footer() {
  const [storageItems, setStorageItems] = useState([]);

  useEffect(() => {
    // зчитуємо системну інформацію під час монтування та зберігаємо в localStorage
    localStorage.setItem('userAgent', navigator.userAgent);
    localStorage.setItem('platform', navigator.platform);
    localStorage.setItem('language', navigator.language);

    // отримуємо всі дані з localStorage
    const items = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      items.push({ key, value: localStorage.getItem(key) });
    }
    setStorageItems(items);
  }, []);

  return (
    <footer className="border-t border-gray-300 py-4 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
      <p>&copy; 2026 Цимбал Віталій Юрійович</p>
      <div className="mx-auto mt-3 max-w-4xl px-3 text-left">
        <h3 className="mb-1 font-bold text-gray-700 dark:text-gray-200">Інформація з localStorage</h3>
        <ul className="space-y-1 break-words">
          {storageItems.map((item) => (
            <li key={item.key}>
              <b>{item.key}:</b> {item.value}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
