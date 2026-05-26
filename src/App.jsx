import { useState } from "react";

const heroImage =
  "https://images.unsplash.com/photo-1652858672796-960164bd632b?auto=format&fit=crop&fm=jpg&q=80&w=1400";

const impactStats = [
  { value: "1860", label: "Indian Society Act" },
  { value: "3 ways", label: "money, skill, time" },
  { value: "1 goal", label: "women empowered" },
];

const donationAmounts = ["500", "1000", "2500", "5000"];

function Header({ currentPage, onNavigate }) {
  const isDonatePage = currentPage === "donate";

  return (
    <header className="sticky top-0 z-50 border-b border-rose-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <button
          onClick={() => onNavigate("home")}
          className="text-left"
          aria-label="Go to home page"
        >
          <span className="block text-lg font-bold text-slate-950">
            She Can Foundation
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-rose-500">
            Govt. registered NGO
          </span>
        </button>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <button
            onClick={() => onNavigate("home")}
            className="transition hover:text-rose-600"
          >
            Home
          </button>
          <a className="transition hover:text-rose-600" href="#about">
            Our Story
          </a>
          <a className="transition hover:text-rose-600" href="#programs">
            Our Work
          </a>
        </nav>

        <button
          onClick={() => onNavigate("donate")}
          className={`rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition ${
            isDonatePage
              ? "bg-slate-950 text-white hover:bg-slate-800"
              : "bg-rose-600 text-white hover:bg-rose-700"
          }`}
        >
          Join Us
        </button>
      </div>
    </header>
  );
}

function HomePage({ onNavigate }) {
  return (
    <main>
      <section className="bg-[#fff8f5]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-rose-600">
              NGO registered under the Indian Society Act, 1860
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Together We Can Change
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              She Can Foundation is dedicated to empowering women and building a
              more equal society through support, resources, training, and local
              action.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onNavigate("donate")}
                className="rounded-full bg-rose-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-700"
              >
                Join Us
              </button>
              <a
                href="#programs"
                className="rounded-full border border-slate-200 bg-white px-7 py-3.5 text-center text-base font-semibold text-slate-800 transition hover:border-rose-200 hover:text-rose-700"
              >
                Our Story
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {impactStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-rose-100 bg-white p-4 shadow-sm"
                >
                  <p className="text-2xl font-bold text-slate-950">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src={heroImage}
              alt="NGO volunteers supporting a community"
              className="h-[420px] w-full rounded-lg object-cover shadow-2xl shadow-rose-100 sm:h-[520px]"
            />
            <div className="absolute bottom-5 left-5 max-w-xs rounded-lg bg-white/95 p-5 shadow-xl">
              <p className="text-sm font-semibold text-slate-950">
                Help with what you can.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your money, skills, or time can support women who need
                education, care, guidance, and opportunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-600">
              About us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
              Global Vision, Local Action
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-slate-600">
            <p>
              We work with communities, volunteers, and local partners to create
              programs that are practical, sustainable, and focused on women's
              progress.
            </p>
            <p>
              Through awareness, training, and direct support, we help women
              access confidence, opportunity, and a stronger path forward.
            </p>
          </div>
        </div>
      </section>

      <section id="programs" className="bg-slate-950 px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-300">
              Join our team
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Be part of a mission that creates real impact.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["Education", "Support learning opportunities that help women and students continue growing."],
              ["Health", "Stand with women who need care, dignity, and community support during difficult times."],
              ["Crisis Support", "Contribute time, ideas, and skills to help women overcome barriers."],
            ].map(([title, description]) => (
              <article
                key={title}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-6"
              >
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function DonatePage({ onNavigate }) {
  const [selectedAmount, setSelectedAmount] = useState("1000");

  return (
    <main className="bg-[#fff8f5] px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <section>
          <button
            onClick={() => onNavigate("home")}
            className="mb-8 text-sm font-semibold text-rose-700 transition hover:text-rose-900"
          >
            Back to home
          </button>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-600">
            Donate now
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
            Your support helps build a more equitable society.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            We do not ask for much. Give what you can through money, skill, or
            time, and help women get the resources and encouragement they need.
          </p>

          <div className="mt-8 rounded-lg bg-white p-6 shadow-sm ring-1 ring-rose-100">
            <h2 className="text-xl font-bold text-slate-950">
              What your support can make possible
            </h2>
            <div className="mt-5 space-y-4 text-slate-600">
              <p>Rs. 500 can help with basic learning and awareness material.</p>
              <p>Rs. 1,000 can support training and community sessions.</p>
              <p>Rs. 2,500 can strengthen outreach, mentoring, and direct aid.</p>
            </div>
          </div>
        </section>

        <section className="rounded-lg bg-white p-6 shadow-xl shadow-rose-100 ring-1 ring-rose-100 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-950">
            Support She Can Foundation
          </h2>
          <p className="mt-2 text-slate-500">
            Choose an amount and join the mission today.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            {donationAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => setSelectedAmount(amount)}
                className={`rounded-lg border px-4 py-4 text-lg font-bold transition ${
                  selectedAmount === amount
                    ? "border-rose-600 bg-rose-50 text-rose-700"
                    : "border-slate-200 bg-white text-slate-800 hover:border-rose-300"
                }`}
              >
                Rs. {amount}
              </button>
            ))}
          </div>

          <form className="mt-7 space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700" htmlFor="name">
                Full name
              </label>
              <input
                id="name"
                className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-rose-500 focus:ring-4 focus:ring-rose-100"
                placeholder="Your name"
                type="text"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-rose-500 focus:ring-4 focus:ring-rose-100"
                placeholder="you@example.com"
                type="email"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                className="mt-2 min-h-28 w-full resize-none rounded-lg border border-slate-200 px-4 py-3 outline-none transition focus:border-rose-500 focus:ring-4 focus:ring-rose-100"
                placeholder="Add a note of support"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-full bg-rose-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-700"
            >
              Donate Rs. {selectedAmount}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="bg-white px-5 py-10 text-slate-600 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-bold text-slate-950">She Can Foundation</p>
          <p className="mt-2 max-w-md leading-7">
            Registered under the Indian Society Act, 1860, and committed to
            empowering women through support, resources, and training.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate("home")}
            className="rounded-full border border-slate-200 px-5 py-2.5 font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-700"
          >
            Home
          </button>
          <button
            onClick={() => onNavigate("donate")}
            className="rounded-full bg-slate-950 px-5 py-2.5 font-semibold text-white transition hover:bg-slate-800"
          >
            Donate
          </button>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl text-sm text-slate-400">
        Email: president@shecanfoundation.org | Contact: +91-8283841830
      </p>
    </footer>
  );
}

export default function SheCanFoundation() {
  const [page, setPage] = useState("home");

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      <Header currentPage={page} onNavigate={navigate} />
      {page === "home" ? (
        <HomePage onNavigate={navigate} />
      ) : (
        <DonatePage onNavigate={navigate} />
      )}
      <Footer onNavigate={navigate} />
    </div>
  );
}
