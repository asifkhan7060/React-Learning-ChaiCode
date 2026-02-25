import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* HERO SECTION */}
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        {/* Text Content */}
        <div className="flex-1 space-y-6 text-center lg:text-left">
          <p className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
            New • Available for all devices
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Download Now
            <span className="mt-2 block text-3xl font-semibold text-gray-700 sm:text-4xl">
              Lorem Ipsum for Productivity
            </span>
          </h1>

          <p className="mx-auto max-w-xl text-base text-gray-600 sm:text-lg lg:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Download
            our app to manage your tasks, stay organized, and boost your
            productivity from anywhere.
          </p>

          <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-orange-700 hover:shadow-lg"
            >
              <svg
                width="22"
                height="22"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
              >
                <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
              </svg>
              Download now
            </Link>

            <button className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 shadow-sm transition hover:border-gray-400 hover:bg-gray-100">
              Learn more
            </button>
          </div>

          <div className="flex justify-center gap-6 text-xs text-gray-500 sm:justify-start">
            <span>No credit card required</span>
            <span>•</span>
            <span>Works on mobile & desktop</span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative flex flex-1 justify-center">
          <div className="absolute inset-0 -z-10 mx-auto max-w-sm rounded-full bg-orange-400/20 blur-3xl" />
          <img
            className="w-64 sm:w-80 lg:w-96 drop-shadow-2xl"
            src="https://i.ibb.co/5BCcDYB/Remote2.png"
            alt="Remote work illustration"
          />
        </div>
      </section>

      {/* SECOND SECTION */}
      <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid place-items-center">
          <img
            className="w-40 sm:w-60 lg:w-72"
            src="https://i.ibb.co/2M7rtLk/Remote1.png"
            alt="Additional illustration"
          />
        </div>

        <h2 className="py-10 text-center text-2xl font-semibold text-gray-900 sm:text-4xl">
          Lorem Ipsum Yojo
        </h2>

        <p className="mx-auto max-w-2xl text-center text-sm text-gray-600 sm:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
          facilisi. Suspendisse potenti. Praesent eget risus vitae massa semper
          aliquam quis mattis quam.
        </p>
      </section>
    </div>
  );
}





