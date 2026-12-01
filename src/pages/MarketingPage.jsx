import {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  HeartHandshake,
  LockKeyhole,
  Pill,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

function Brand({ inverse = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="CarePill Rx home">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
        <Pill size={22} strokeWidth={2.2} />
      </span>
      <span className={`text-xl font-bold tracking-tight ${inverse ? "text-white" : "text-slate-900"}`}>
        CarePill<span className="text-emerald-700">Rx</span>
      </span>
    </Link>
  );
}

const features = [
  {
    icon: CalendarDays,
    title: "A steadier daily routine",
    description:
      "See a simple schedule layout designed to make everyday medication routines easier to follow.",
  },
  {
    icon: ClipboardList,
    title: "One clear overview",
    description:
      "Explore a sample inventory view for prescriptions and supplements, organized in one place.",
  },
  {
    icon: HeartHandshake,
    title: "Built around real life",
    description:
      "Readable layouts and accessibility controls help make the experience more comfortable to use.",
  },
];

export default function MarketingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Brand />
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#how-it-works" className="transition hover:text-emerald-800">How it works</a>
            <a href="#privacy" className="transition hover:text-emerald-800">Privacy</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:inline-flex"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900"
            >
              Create account <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="overflow-hidden bg-[#f1f7f4]">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
            <div className="relative z-10 max-w-2xl">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-900">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                A simpler medication routine
              </span>
              <h1 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.55rem]">
                Feel more in control of your{" "}
                <span className="text-emerald-800">daily care.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
                CarePill Rx brings a clear medication routine preview and
                helpful organization tools together in one calm, easy-to-use
                place.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-emerald-900"
                >
                  Get started <ArrowRight size={17} />
                </Link>
                <a
                  href="#how-it-works"
                  className="rounded-full px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
                >
                  Explore the experience
                </a>
              </div>
              <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
                <LockKeyhole size={16} className="text-emerald-800" />
                Sign-in uses Firebase Authentication when configured.
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[530px]">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#dcece3]" />
              <div className="absolute -bottom-9 -left-7 h-36 w-36 rounded-full border-[24px] border-[#e1eee7]" />
              <div className="relative rounded-[30px] border border-white bg-white p-5 shadow-[0_30px_90px_-40px_rgba(20,65,48,0.35)] sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.13em] text-emerald-800">
                      Your day at a glance
                    </p>
                    <h2 className="mt-1 text-xl font-semibold text-slate-900">Daily routine</h2>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
                    <CalendarDays size={21} />
                  </div>
                </div>
                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl bg-[#f6f9f7] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-700">Morning</span>
                      <span className="text-xs text-slate-400">8:00 AM</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm shadow-slate-900/[0.03]">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                        <Pill size={19} />
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800">Daily medication</p>
                        <p className="mt-0.5 text-xs text-slate-500">Sample schedule item</p>
                      </div>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                        <Check size={14} />
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-100 p-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <ShieldCheck size={19} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">A more organized view</p>
                      <p className="mt-0.5 text-xs text-slate-500">Explore the dashboard after sign-in</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-center text-[11px] font-medium text-slate-400">
                  Preview illustration · Not a medical record
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">Made to feel manageable</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              A clearer view of your routine
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Thoughtful tools help bring everyday organization into focus—without making the experience feel complicated.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_12px_35px_-28px_rgba(15,23,42,0.24)]">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${index === 1 ? "bg-blue-50 text-blue-800" : "bg-emerald-50 text-emerald-800"}`}>
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="privacy" className="bg-[#f5f8f6]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:items-center lg:py-20">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-800 shadow-sm">
                <ShieldCheck size={23} />
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950">
                Trust starts with clarity.
              </h2>
            </div>
            <div className="rounded-3xl border border-emerald-100 bg-white p-6 sm:p-8">
              <p className="text-base leading-7 text-slate-700">
                Your account uses Firebase Authentication for sign-in. This
                preview is configured to store medication entries in your
                signed-in account when SQL Connect is available, but does not
                connect to a pharmacy or care provider. Please avoid entering
                real health information.
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-500">
                CarePill Rx does not represent that this application is
                HIPAA-compliant. Privacy and security requirements depend on
                the complete service, its configuration, and operational
                safeguards.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between">
          <Brand />
          <p className="max-w-xl text-xs leading-5 text-slate-500">
            CarePill Rx is an organizational preview, not medical advice or a
            substitute for care from a qualified professional.
          </p>
          <Link to="/login" className="text-sm font-semibold text-emerald-800 hover:text-emerald-950">
            Sign in
          </Link>
        </div>
      </footer>
    </div>
  );
}
