const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Program', href: '/program.html' },
  { label: 'Partners', href: '/partners.html' },
  { label: 'Team', href: '/team.html' },
  { label: 'Impact', href: '#impact' },
  { label: 'Contact', href: '/contact.html' },
];

const disciplines = [
  { title: 'Software & AI', icon: 'AI', blurb: 'ML, LLMs, robotics, data systems, UI/UX.' },
  { title: 'Ecology', icon: 'ECO', blurb: 'Biodiversity, water, climate resilience.' },
  { title: 'Engineering', icon: 'ENG', blurb: 'Mechanics, electronics, energy prototypes.' },
  { title: 'Education', icon: 'EDU', blurb: 'Learning design, assessment, classroom tech.' },
  { title: 'Business & Economics', icon: 'BIZ', blurb: 'Social impact, markets, entrepreneurship.' },
  { title: 'Diplomacy & Politics', icon: 'DIP', blurb: 'Policy labs, negotiation, civic projects.' },
  { title: 'Other', icon: 'NEW', blurb: 'Bring your own question with mentor guidance.' },
];

const goals = [
  {
    title: 'Develop Research Skills',
    copy: 'Workshops, journal clubs, and mentor roundtables sharpen the way students think and test ideas.',
  },
  {
    title: 'Solve Real Industry Problems',
    copy: 'Teams tackle briefs from professors and partner companies, shipping prototypes and reports.',
  },
  {
    title: 'Build Community',
    copy: 'House-style teams, late-night debates, and alumni network keep collaboration alive beyond camp.',
  },
];

const stats = [
  { label: 'Total participants', value: '420+', accent: 'text-amber-300' },
  { label: 'Regions represented', value: '14', accent: 'text-emerald-300' },
  { label: 'Projects delivered', value: '96', accent: 'text-sky-300' },
  { label: 'Partner orgs', value: '22', accent: 'text-rose-200' },
];

const timeline = [
  { season: 'Autumn 2025', note: 'Funding & sponsorship applications' },
  { season: 'Winter 2026', note: 'Application portal opens' },
  { season: 'Spring 2026', note: 'Online mentor classes & case study' },
  { season: 'June/July 2026', note: 'Remote project work in teams' },
  { season: 'August 2026', note: 'One-week immersive camp at Renaissance Camp' },
];

const impact = [
  { label: 'Participant growth per year', bar: 78 },
  { label: 'Regions represented', bar: 65 },
  { label: 'Projects reaching prototype', bar: 72 },
  { label: 'Female participation', bar: 54 },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(226,149,120,0.08),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(14,165,233,0.08),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(34,197,94,0.08),transparent_32%)]" />
      <header className="sticky top-0 z-30 backdrop-blur-lg bg-slate-950/80 border-b border-white/5">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-3">
            <img
              src="/photo/2.png"
              alt="Hogwarts Summer School logo"
              className="h-12 w-auto object-contain"
            />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-200">NewUU</p>
              <p className="font-semibold text-white">Hogwarts Summer School</p>
            </div>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-amber-200 transition-colors">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#apply"
            className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-300"
          >
            Apply now
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section
          id="home"
          className="relative overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(8,11,24,0.7) 0%, rgba(8,11,24,0.9) 55%, rgba(8,11,24,0.95) 100%), url('/photo/IMG_9011.HEIC')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(248,180,0,0.08),transparent_35%),radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.1),transparent_30%)] mix-blend-screen" />
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 pb-20 pt-16 lg:flex-row lg:items-center">
            <div className="lg:w-3/5">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100">
                Summer 2026 Applications
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_0_6px_rgba(52,211,153,0.25)]" />
              </p>
              <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
                Hogwarts Summer School of Research 2025
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-slate-200">
                Where young minds turn curiosity into real research and innovation. A playful, rigorous bridge
                between Hogwarts magic and New Uzbekistan University academics.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#apply"
                  className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-amber-500/40 transition hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  Apply as Student
                </a>
                <a
                  href="#partners"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-amber-300 hover:text-amber-200"
                >
                  Partner with Us
                </a>
              </div>
              <div className="mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className={`text-2xl font-semibold ${item.accent}`}>{item.value}</p>
                    <p className="text-xs text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative lg:w-2/5">
              <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-amber-400/40 blur-3xl" />
              <div className="absolute -right-4 bottom-10 h-28 w-28 rounded-full bg-emerald-400/30 blur-3xl" />
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl shadow-amber-500/10">
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <iframe
                    title="Program snapshot"
                    src="https://www.youtube.com/embed/yHFwAvrkfCE?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1&controls=1&loop=1&playlist=yHFwAvrkfCE&vq=hd1080"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-none ring-1 ring-white/10" />
                </div>
                <div className="p-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Program Snapshot</p>
                  <div className="mt-3 grid grid-cols-1 gap-3 text-sm text-slate-200">
                    <p>Duration: 12 weeks online + 1 immersive week at Renaissance Camp.</p>
                    <p>Eligible: Grades 9-11 and university students across all majors.</p>
                    <p>Formats: Research, prototyping, policy labs, startup sprints.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Program Snapshot */}
        <section className="border-t border-white/5 bg-slate-900/40">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Program Tracks</p>
                <h2 className="font-display text-3xl text-white sm:text-4xl">Disciplines & focus areas</h2>
                <p className="mt-4 max-w-2xl text-slate-200">
                  Choose your house-style team and dive into research, design, or engineering sprints. Mentors help you
                  scope a question, gather data, and ship a tangible artifact.
                </p>
              </div>
              <div className="rounded-full border border-amber-300/30 bg-white/5 px-5 py-3 text-sm text-amber-100">
                Applications open Winter 2026
              </div>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {disciplines.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-amber-200/60 hover:shadow-amber-500/20"
                >
                  <div className="flex items-start justify-between">
                    <div className="text-2xl">{item.icon}</div>
                    <span className="text-xs uppercase tracking-[0.2em] text-amber-100 opacity-0 transition group-hover:opacity-100">
                      Explore
                    </span>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-white">{item.title}</p>
                  <p className="mt-2 text-sm text-slate-300">{item.blurb}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Goals */}
        <section className="border-t border-white/5 bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Goals</p>
                <h2 className="font-display text-3xl text-white sm:text-4xl">Why this program exists</h2>
              </div>
              <p className="max-w-3xl text-slate-200">
                Hogwarts Summer School connects curiosity with practice. Students learn to ask sharper questions, solve
                real problems from companies, and belong to a creative, research-driven community.
              </p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {goals.map((goal) => (
                <div
                  key={goal.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/30"
                >
                  <p className="text-lg font-semibold text-white">{goal.title}</p>
                  <p className="mt-3 text-sm text-slate-300">{goal.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Timeline */}
        <section className="border-t border-white/5 bg-gradient-to-br from-slate-950 via-slate-900/70 to-slate-950" id="about">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Story</p>
                <h2 className="font-display text-3xl text-white sm:text-4xl">How Hogwarts Summer School began</h2>
                <p className="text-slate-200">
                  New Uzbekistan University launched Hogwarts Summer School to let young scientists blend imagination
                  with rigorous research. Faculty mentors, partner labs, and dedicated organizers design a playful yet
                  serious journey that starts online and culminates at Renaissance Camp.
                </p>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
                  <p className="font-semibold text-amber-100">Main Initiator & Support</p>
                  <ul className="mt-3 space-y-2 list-disc list-inside">
                    <li>NUU professors and mentors lead workshops and feedback sessions.</li>
                    <li>University provides platform, advertising, transport, and accommodation.</li>
                    <li>Administrative support covers logistics, budget transparency, and safety.</li>
                  </ul>
                  <div className="mt-4 flex gap-3">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">NUU</span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">Partner Labs</span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">Sponsors</span>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Timeline</p>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
                  <div className="flex flex-col gap-4">
                    {timeline.map((item, idx) => (
                      <div key={item.season} className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300/30 to-emerald-300/20 text-sm font-semibold text-amber-100">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-white">{item.season}</p>
                          <p className="text-sm text-slate-300">{item.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-slate-200">
                  <p className="text-lg font-semibold text-white">What makes it "Hogwarts"?</p>
                  <ul className="mt-3 space-y-2 list-disc list-inside">
                    <li>House-style teams and friendly competitions.</li>
                    <li>Quidditch-inspired games and simulation challenges.</li>
                    <li>Magical evenings: lanterns, campfire stories, star-gazing.</li>
                    <li>Creativity-first: students remix spells of science with research rigor.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* Statistics */}
        <section className="border-t border-white/5 bg-slate-900/40" id="impact">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Statistics & Impact</p>
                <h2 className="font-display text-3xl text-white sm:text-4xl">Impact dashboard</h2>
                <p className="text-slate-200">Simple embedded dashboard; link out to the live stats site if available.</p>
              </div>
              <a className="text-sm text-amber-200 hover:text-amber-100" href="#">
                View external dashboard &rarr;
              </a>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20">
                <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Animated counters</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  {stats.map((item) => (
                    <div key={item.label} className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                      <p className={`text-2xl font-semibold ${item.accent}`}>{item.value}</p>
                      <p className="text-xs text-slate-300">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/20">
                <p className="text-sm uppercase tracking-[0.2em] text-amber-200">Visualized impact</p>
                <div className="mt-4 space-y-4">
                  {impact.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>{item.label}</span>
                        <span>{item.bar}%</span>
                      </div>
                      <div className="mt-2 h-2 rounded-full bg-slate-800">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-amber-300 to-emerald-300"
                          style={{ width: `${item.bar}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-slate-300">
                  Dashboard is under continuous development; more charts to follow.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
