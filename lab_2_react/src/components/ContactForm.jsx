import { useEffect, useState } from 'react';
import { FORMSPREE_ENDPOINT } from '../config';

const MODAL_DELAY_MS = 60000;

const inputClass =
  'rounded border border-gray-300 px-2 py-1.5 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), MODAL_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    isOpen && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3"
        onClick={(event) => event.target === event.currentTarget && setIsOpen(false)}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
          className="w-full max-w-md rounded-md bg-white p-5 dark:bg-gray-800 dark:text-gray-100"
        >
          <h2 id="contact-title" className="mb-3 text-xl font-semibold">
            Зворотний зв&apos;язок
          </h2>
          <form action={FORMSPREE_ENDPOINT} method="POST" className="flex flex-col gap-3 text-sm">
            <label className="flex flex-col gap-1">
              Ім&apos;я
              <input className={inputClass} type="text" name="name" required />
            </label>
            <label className="flex flex-col gap-1">
              Email
              <input className={inputClass} type="email" name="email" required />
            </label>
            <label className="flex flex-col gap-1">
              Номер телефону
              <input className={inputClass} type="tel" name="phone" placeholder="+380..." required />
            </label>
            <label className="flex flex-col gap-1">
              Повідомлення
              <textarea className={inputClass} name="message" rows="4" required />
            </label>
            <div className="flex gap-2">
              <button type="submit" className="flex-1 rounded bg-slate-700 py-2 text-white hover:bg-orange-500">
                Надіслати
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 rounded border border-gray-400 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Закрити
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  );
}

export default ContactForm;
