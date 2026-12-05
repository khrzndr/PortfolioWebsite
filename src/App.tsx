import { useState } from "react";
import profilePhoto from "./assets/khryss-bayan.png";
import nexLogo from "./assets/nex-logo-blue.png";

const skills = [
  { label: "Programming", items: ["JavaScript", "Python", "C#"] },
  { label: "Web", items: ["HTML", "CSS", "React"] },
  { label: "Mobile", items: ["React Native", "Expo"] },
  { label: "Creative & tools", items: ["GitHub", "Figma", "Unity", "VS Code"] },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-4 w-4 ${diagonal ? "-rotate-45" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  );
}

function NexPreview() {
  return (
    <div className="relative flex h-full min-h-[430px] items-center justify-center overflow-hidden bg-[#dfe9fa] px-5 pb-0 pt-8 md:min-h-[570px] md:px-10 md:pt-12">
      <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-[#95c4ff]/55 blur-3xl" />
      <div className="absolute -bottom-28 right-0 h-96 w-96 rounded-full bg-white/80 blur-3xl" />

      <div className="relative flex w-full max-w-[610px] items-end justify-center gap-3 md:gap-6">
        {/* Routes screen, reproduced from the repository's commuter UI */}
        <div className="relative z-10 h-[365px] w-[184px] overflow-hidden rounded-[25px] border-[5px] border-[#13233d] bg-[#f7f8fc] shadow-[0_24px_60px_rgba(28,61,117,0.24)] md:h-[480px] md:w-[240px] md:rounded-[32px] md:border-[7px]">
          <div className="mx-auto mt-2 h-1.5 w-12 rounded-full bg-[#13233d] md:h-2 md:w-16" />
          <div className="px-3 pt-5 md:px-4 md:pt-7">
            <img alt="NEX" className="mb-4 h-auto w-14 object-contain md:mb-6 md:w-20" src={nexLogo} />
            <h4 className="text-[13px] font-extrabold tracking-[-0.025em] text-[#0f172a] md:text-[17px]">Where are you heading?</h4>
            <p className="mt-1 text-[6px] leading-[1.5] text-[#64748b] md:text-[8px]">Select a route to view real-time bus locations and schedules.</p>
            <div className="mt-3 rounded-[10px] border border-[#e2e8f0] bg-white p-2.5 md:mt-4 md:rounded-[14px] md:p-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-white md:h-9 md:w-9">
                  <svg aria-hidden="true" className="h-3.5 w-3.5 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24">
                    <path d="M6 17h12M7 17V7.5C7 5.5 8.5 4 10.5 4h3C15.5 4 17 5.5 17 7.5V17M7 10h10M9 20v-3m6 3v-3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
                  </svg>
                </span>
                <div>
                  <p className="text-[7px] font-bold leading-tight text-[#0f172a] md:text-[9px]">Alfonso → PITX</p>
                  <p className="mt-0.5 text-[5px] font-bold uppercase tracking-wide text-[#64748b] md:text-[6px]">NEX Express</p>
                </div>
              </div>
              <p className="mb-1 mt-3 text-[5px] font-bold tracking-wide text-[#475569] md:text-[6px]">OPERATING HOURS</p>
              <div className="rounded-md bg-[#eef2ff] py-2 text-center text-[6px] font-medium text-[#1e293b] md:text-[8px]">4:00 AM — 10:00 PM</div>
              <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-md bg-[#2563eb] py-2 text-[6px] font-semibold text-white md:text-[8px]">
                <svg aria-hidden="true" className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24"><path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2V6zm5-2v14m6-12v14" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" /></svg>
                View Live Map
              </div>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-around border-t border-[#e3e9f2] bg-white text-[#66666b] md:h-16">
            <span className="text-[8px] md:text-[10px]">Map</span>
            <span className="font-bold text-[#0050c8]">●<small className="ml-1 text-[8px] md:text-[10px]">Routes</small></span>
            <span className="text-[8px] md:text-[10px]">Reports</span>
          </div>
        </div>

        {/* Live Map screen with the repository's filter, marker and bottom-sheet patterns */}
        <div className="relative h-[405px] w-[204px] overflow-hidden rounded-[27px] border-[5px] border-[#13233d] bg-[#e2f1e7] shadow-[0_28px_70px_rgba(28,61,117,0.28)] md:h-[535px] md:w-[268px] md:rounded-[34px] md:border-[7px]">
          <div className="absolute inset-0">
            <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 270 535">
              <rect fill="#e5eee6" height="535" width="270" />
              <path d="M-30 88c80 35 88 110 170 128s111 81 156 125M54-20c12 102 90 117 103 205s-57 160-13 370" fill="none" stroke="#ccd9ce" strokeWidth="27" />
              <path d="M-30 88c80 35 88 110 170 128s111 81 156 125M54-20c12 102 90 117 103 205s-57 160-13 370" fill="none" stroke="#fff" strokeWidth="16" />
              <path d="M32 470c35-83 108-107 95-183s63-122 119-169" fill="none" stroke="#9dc1ff" strokeLinecap="round" strokeWidth="5" />
              <circle cx="127" cy="287" fill="#2563eb" r="7" stroke="white" strokeWidth="3" />
              <circle cx="210" cy="154" fill="white" r="6" stroke="#94a3b8" strokeWidth="2" />
            </svg>
          </div>
          <div className="absolute left-3 right-3 top-5 flex items-center justify-between rounded-full bg-white px-3 py-2 shadow-md md:top-7 md:px-4 md:py-2.5">
            <div>
              <p className="text-[5px] font-semibold uppercase tracking-wider text-[#64748b] md:text-[6px]">Route</p>
              <p className="text-[7px] font-bold text-[#0f172a] md:text-[9px]">Alfonso — PITX</p>
            </div>
            <span className="text-[8px] text-[#2563eb]">⌄</span>
          </div>
          <div className="absolute left-[42%] top-[37%] flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0a6cff] to-[#4fa3ff] text-white shadow-lg md:h-11 md:w-11">
            <svg aria-hidden="true" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24">
              <path d="M6 17h12M7 17V7.5C7 5.5 8.5 4 10.5 4h3C15.5 4 17 5.5 17 7.5V17M7 10h10M9 20v-3m6 3v-3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 rounded-t-[22px] bg-white px-4 pb-14 pt-3 shadow-[0_-8px_25px_rgba(15,23,42,0.12)] md:rounded-t-[28px] md:px-5 md:pb-20 md:pt-4">
            <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-[#cbd5e1]" />
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[6px] font-bold uppercase tracking-wider text-[#64748b] md:text-[7px]">Bus 102 · Live</p>
                <p className="mt-1 text-[13px] font-extrabold text-[#0f172a] md:text-[17px]">Arriving in 8 min</p>
              </div>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eaf1fd] text-[#0b5fd9] md:h-9 md:w-9">♢</span>
            </div>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full bg-[#eef2ff] px-2 py-1 text-[6px] font-semibold text-[#2563eb] md:text-[7px]">On route</span>
              <span className="rounded-full bg-[#f1f5f9] px-2 py-1 text-[6px] text-[#64748b] md:text-[7px]">Updated now</span>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex h-11 items-center justify-around border-t border-[#e3e9f2] bg-white text-[7px] text-[#66666b] md:h-15 md:text-[9px]">
            <span className="font-bold text-[#0050c8]">● Live Map</span><span>Routes</span><span>Reports</span><span>Account</span>
          </div>
        </div>
      </div>
      <span className="absolute bottom-4 left-5 text-[8px] font-bold uppercase tracking-[0.18em] text-[#1d4f91]/50 md:left-7 md:text-[9px]">
        Actual UI direction · NEX mobile app
      </span>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#f2f1eb] text-[#19211d] selection:bg-[#d3ff62] selection:text-[#183c32]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#19211d]/10 bg-[#f2f1eb]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
          <a className="text-lg font-bold tracking-[-0.05em]" href="#top" onClick={closeMenu}>
            KB<span className="text-[#4d6e5f]">.</span>
          </a>
          <nav className="hidden items-center gap-9 text-[10px] font-bold uppercase tracking-[0.16em] md:flex">
            <a className="link-line" href="#about">About</a>
            <a className="link-line" href="#skills">Skills</a>
            <a className="link-line" href="#work">Projects</a>
            <a className="link-line" href="#education">Education</a>
          </nav>
          <div className="flex items-center gap-3">
            <a className="hidden items-center gap-2 rounded-full bg-[#19211d] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-transform hover:-translate-y-0.5 sm:flex" href="#contact">
              Contact me <Arrow diagonal />
            </a>
            <button
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#19211d]/20 md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              <span className="relative h-3.5 w-4">
                <span className={`absolute left-0 top-1 h-px w-4 bg-current transition-transform ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
                <span className={`absolute bottom-1 left-0 h-px w-4 bg-current transition-transform ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#19211d]/10 bg-[#f2f1eb] px-5 py-8 text-2xl font-semibold md:hidden">
            {["About", "Skills", "Work", "Education", "Contact"].map((item) => (
              <a className="block border-b border-[#19211d]/10 py-3" href={`#${item.toLowerCase()}`} key={item} onClick={closeMenu}>
                {item}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="mx-auto grid min-h-svh max-w-[1440px] content-center px-5 pb-10 pt-28 md:px-10 lg:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4d6e5f]">
                <span className="h-2 w-2 rounded-full bg-[#6d907f]" />
                IT Student · STI College Tagaytay
              </p>
              <h1 className="max-w-[920px] text-[clamp(3.7rem,8.5vw,8rem)] font-medium leading-[0.87] tracking-[-0.065em]">
                Hi, I’m Khryss.
                <br />
                <span className="font-serif font-normal italic text-[#4d6e5f]">I build useful things.</span>
              </h1>
              <p className="mt-8 max-w-xl text-sm leading-7 text-[#19211d]/65 md:text-base">
                An aspiring IT professional interested in networking and development, creating practical systems and learning new technologies through academic and personal projects.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a className="flex items-center gap-3 rounded-full bg-[#19211d] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-transform hover:-translate-y-0.5" href="#work">
                  View my projects <Arrow />
                </a>
                <a className="flex items-center gap-3 rounded-full border border-[#19211d]/25 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors hover:bg-white" href="#contact">
                  Contact me
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[410px]">
              <div className="absolute -inset-5 rotate-3 rounded-[48%_48%_20%_48%] border border-[#4d6e5f]/25" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[48%_48%_20%_48%] bg-[#dce6d3]">
                <img alt="Khryss Andrei Bayan smiling" className="h-full w-full object-cover object-[48%_40%]" src={profilePhoto} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#183c32]/20 to-transparent" />
              </div>
              <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#4d6e5f]">Currently</p>
                <p className="mt-1 text-sm font-semibold">BS Information Technology</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#19211d]/10 px-5 py-24 md:px-10 md:py-32 lg:px-16" id="about">
          <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-[0.55fr_1.45fr]">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4d6e5f]">01 / About me</p>
            <div>
              <h2 className="max-w-4xl text-[clamp(2.5rem,5vw,5rem)] leading-[1.02] tracking-[-0.05em]">
                Curious about how technology can make everyday life{" "}
                <span className="font-serif italic text-[#4d6e5f]">work better.</span>
              </h2>
              <div className="mt-12 grid gap-6 border-t border-[#19211d]/15 pt-6 text-sm leading-7 text-[#19211d]/65 md:grid-cols-2">
                <p>I’m an Information Technology student at STI College Tagaytay with an interest in software development, networking, and thoughtful problem-solving.</p>
                <p>I enjoy turning ideas into working systems, learning through hands-on projects, and steadily expanding the tools I can use to solve real-world needs.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#183c32] px-5 py-24 text-[#f2f1eb] md:px-10 md:py-32 lg:px-16" id="skills">
          <div className="mx-auto max-w-[1312px]">
            <div className="mb-14 flex items-end justify-between border-b border-white/20 pb-6">
              <div>
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d3ff62]">02 / Toolkit</p>
                <h2 className="text-4xl tracking-[-0.045em] md:text-6xl">Skills I’m building</h2>
              </div>
              <span className="hidden font-serif text-4xl italic text-white/30 md:block">Learn. Make. Repeat.</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((group, index) => (
                <div className="border-b border-white/15 py-7 sm:border-r sm:px-7 sm:first:pl-0 lg:border-b-0" key={group.label}>
                  <p className="mb-10 text-[10px] font-bold uppercase tracking-[0.17em] text-white/40">0{index + 1} · {group.label}</p>
                  <ul className="space-y-3 text-xl tracking-[-0.025em]">
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-24 md:px-10 md:py-32 lg:px-16" id="work">
          <div className="mx-auto max-w-[1312px]">
            <div className="mb-14 md:mb-20">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4d6e5f]">03 / Selected projects</p>
              <h2 className="text-4xl tracking-[-0.05em] md:text-6xl">Learning by making.</h2>
            </div>
            <article className="group grid gap-7 border-t border-[#19211d]/20 pt-7 lg:grid-cols-[1.55fr_0.65fr] lg:gap-12">
              <NexPreview />
              <div className="flex flex-col">
                <div className="flex justify-between text-[9px] font-bold uppercase tracking-[0.17em] text-[#19211d]/45">
                  <span>01 · Capstone</span><span>In progress</span>
                </div>
                <div className="my-auto py-10">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#4d6e5f]">React Native · Expo · Firebase</p>
                  <h3 className="mb-5 text-5xl tracking-[-0.05em]">NEX</h3>
                  <p className="text-sm leading-7 text-[#19211d]/65">A mobile-based bus tracking application designed to help commuters track buses, view estimated arrival times, and access useful commuter features.</p>
                </div>
                <span className="flex items-center justify-between border-b border-[#19211d]/25 pb-3 text-[10px] font-bold uppercase tracking-[0.16em]">
                  Academic capstone project <span className="text-[#19211d]/45">Private repository</span>
                </span>
              </div>
            </article>
            <article className="mt-20 grid gap-7 border-t border-[#19211d]/20 pt-7 lg:grid-cols-[1fr_1fr]">
              <div className="relative min-h-[360px] overflow-hidden bg-[#c9d4df] p-8 md:min-h-[440px]">
                <div className="absolute left-[15%] top-[15%] h-[70%] w-[70%] border border-[#25344c]/30" />
                <div className="absolute left-[32%] top-[24%] h-[55%] w-[38%] bg-[#25344c] shadow-[18px_18px_0_#e2ff76]">
                  <div className="absolute inset-x-7 bottom-7 text-[#f2f1eb]">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">Unity study</span>
                    <p className="mt-2 font-serif text-4xl italic">First person.</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col lg:pl-8">
                <div className="flex justify-between text-[9px] font-bold uppercase tracking-[0.17em] text-[#19211d]/45"><span>02 · Game development</span><span>In progress</span></div>
                <div className="my-auto py-10">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#4d6e5f]">Unity · C#</p>
                  <h3 className="mb-5 text-4xl tracking-[-0.05em] md:text-5xl">First-Person Game</h3>
                  <p className="max-w-lg text-sm leading-7 text-[#19211d]/65">An academic game development project exploring first-person movement, mouse-look controls, and interactive gameplay.</p>
                </div>
                <span className="border-b border-[#19211d]/25 pb-3 text-[10px] font-bold uppercase tracking-[0.16em]">Academic project</span>
              </div>
            </article>
          </div>
        </section>

        <section className="bg-[#dce6d3] px-5 py-24 md:px-10 md:py-28 lg:px-16" id="education">
          <div className="mx-auto grid max-w-[1312px] gap-10 lg:grid-cols-[0.6fr_1.4fr]">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4d6e5f]">04 / Education</p>
            <div className="border-t border-[#19211d]/20 pt-6">
              <div className="flex flex-col justify-between gap-8 md:flex-row">
                <div>
                  <h2 className="max-w-2xl text-3xl tracking-[-0.04em] md:text-5xl">Bachelor of Science in Information Technology</h2>
                  <p className="mt-5 text-sm text-[#19211d]/60">STI College Tagaytay</p>
                </div>
                <p className="shrink-0 font-serif text-3xl italic text-[#4d6e5f]">Expected 2027</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#19211d] px-5 pb-8 pt-24 text-[#f2f1eb] md:px-10 md:pt-32 lg:px-16" id="contact">
        <div className="mx-auto max-w-[1312px]">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d3ff62]">Internships · Projects · Collaboration</p>
          <a className="group flex items-end justify-between border-b border-white/20 pb-9" href="mailto:khayebayan@gmail.com">
            <span className="max-w-5xl text-[clamp(3rem,7vw,7.5rem)] leading-[0.95] tracking-[-0.06em]">Let’s start a conversation.</span>
            <span className="mb-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d3ff62] text-[#19211d] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:h-16 md:w-16"><Arrow diagonal /></span>
          </a>
          <div className="flex flex-wrap justify-between gap-6 pt-7 text-[9px] font-bold uppercase tracking-[0.16em] text-white/60">
            <span>© 2025 Khryss Andrei Bayan</span>
            <div className="flex gap-6">
              <a className="link-line" href="mailto:khayebayan@gmail.com">Email</a>
              <a className="link-line" href="https://github.com/khrzndr" rel="noreferrer" target="_blank">GitHub</a>
            </div>
            <a className="text-white" href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
