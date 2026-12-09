import { useEffect, useState } from 'react';
import { VARIANT } from '../config';

function Reviews() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getComments() {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        setComments(data);
      } catch (err) {
        console.error(err);
        setError('Не вдалося завантажити відгуки.');
      } finally {
        setLoading(false);
      }
    }

    getComments();
  }, []);

  return (
    <section
      aria-labelledby="reviews-title"
      className="rounded border border-gray-300 bg-white p-5 hover:border-slate-500 md:col-span-2 dark:border-gray-700 dark:bg-gray-800"
    >
      <h2
        id="reviews-title"
        className="mb-3 border-b border-gray-300 pb-1 text-xl font-semibold text-slate-700 dark:border-gray-600 dark:text-gray-100"
      >
        Відгуки роботодавців
      </h2>

      {loading && <p>Завантаження відгуків…</p>}
      {error && <p className="text-red-600">{error}</p>}

      <div className="grid gap-3 sm:grid-cols-2">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="border-l-4 border-slate-600 bg-gray-50 p-3 dark:border-orange-400 dark:bg-gray-700"
          >
            <h3 className="font-bold capitalize">{comment.name}</h3>
            <a
              className="mb-1 block text-sm text-blue-700 hover:underline dark:text-blue-300"
              href={`mailto:${comment.email}`}
            >
              {comment.email}
            </a>
            <p>{comment.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
