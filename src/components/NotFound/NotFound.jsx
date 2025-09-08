import React from "react";
import { Helmet } from "react-helmet";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Page Not Found</title>
      </Helmet>

      <section className="basic-sec flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 text-center px-4">
        <div className="basic-container">
          <h1 className="text-8xl font-extrabold text-gray-800 dark:text-white tracking-widest">
            404
          </h1>
          <p className="mt-4 text-2xl font-semibold text-gray-600 dark:text-gray-300">
            Oops! Page not found
          </p>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            The page you’re looking for doesn’t exist or has been moved.
          </p>

          <a
            href="/"
            className="mt-8 inline-block bg-sky-500 hover:bg-sky-700 text-white px-6 py-3 rounded-md shadow-md transition duration-300"
          >
            Go Home
          </a>
        </div>
      </section>
    </>
  );
}
