import { Italiana, Jost } from "next/font/google";

const display = Italiana({ weight: "400", subsets: ["latin"] });
const body = Jost({ subsets: ["latin"] });
const chatbots = [
  { name: "Brew Bloom", info: "Botpress, AI chatbot for a cafe", img: "/brew-bloom.jpg", url: "https://tinyurl.com/yptvv5zb" },
  { name: "RedBot", info: "Botpress, lead capture chatbot", img: "/redbot.png", url: "https://tinyurl.com/yxw7pz68" },
];
const projects = [
  { name: "Study Timer", info: "Next.js, TypeScript, Tailwind", img: "study-timer", url: "https://study-timer-six-fawn.vercel.app" },
  { name: "Cardle", info: "Memory game in JavaScript", img: "cardle", url: "https://cardle-three.vercel.app" },
  { name: "Luxe Clothes", info: "HTML, CSS, JavaScript", img: "luxe-clothes", url: "https://luxe-clothes.vercel.app" },
  { name: "Luxe Watches", info: "Next.js, React, Tailwind", img: "luxe-watches", url: "https://luxe-watches-nine.vercel.app" },
];

const services = [
  ["Websites", "Responsive sites and landing pages for small businesses."],
  ["Web apps", "Apps built with React and Next.js."],
  ["AI chatbots", "Chat and voice assistants with Botpress and ElevenLabs."],
];

const skills = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Git", "Vercel"];

const links = [
  ["Email", "mailto:shadansaifi1368@gmail.com"],
  ["LinkedIn", "https://linkedin.com/in/shadan-saifi-1680b9445"],
  ["GitHub", "https://github.com/shadan987"],
  ["X", "https://x.com/Shadan836"],
];

const card = "border border-white/15 bg-black";

export default function Home() {
  const title = `${display.className} uppercase tracking-wide`;

  return (
    <main className={`${body.className} min-h-screen bg-black text-white`}>
      <div className="mx-auto max-w-5xl px-5">
        {/* Hero */}
        <header className="pt-6">
          <h1
            className={`${title} bg-gradient-to-r from-[#007BA7] to-[#FF2D95] bg-clip-text text-center text-[16vw] leading-none text-transparent lg:text-[10rem]`}
          >
            Portfolio
          </h1>

          <div className="grid items-end gap-8 md:grid-cols-3">
            <p className={`${title} text-3xl text-[#007BA7] md:pb-16`}>
              Web developer and chatbot builder
            </p>

            <div className="relative flex justify-center md:-mt-16">
              <div className="aspect-square w-72 overflow-hidden rounded-full border-4 border-[#007BA7] md:w-96">
                <img
                  src="/me-bg-A.png"
                  alt="Shadan Saifi"
                 className="h-full w-full scale-[1.05] object-cover object-center"
                />
              </div>
            </div>

            <div className="md:pb-16">
              <h2 className={`${title} text-5xl text-[#FF2D95]`}>Shadan Saifi</h2>
              <p className="mt-3 text-sm font-light leading-6 opacity-80">
                I am learning and building with Next.js, React and Tailwind. I ship real
                projects and share the journey in public.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-block bg-[#FF2D95] px-6 py-3 text-sm font-medium text-white"
              >
                Contact me
              </a>
            </div>
          </div>
        </header>

        <hr className="mt-10 border-white/10" />

        {/* Services */}
        <section className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map(([name, text]) => (
            <div key={name} className={`${card} p-6`}>
              <h3 className={`${title} text-2xl text-[#FF2D95]`}>{name}</h3>
              <p className="mt-2 text-sm font-light opacity-80">{text}</p>
            </div>
          ))}
        </section>

        {/* Projects */}
        <section className="mt-16">
          <h2 className={`${title} text-5xl text-[#007BA7]`}>Projects</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className={`${card} block overflow-hidden transition hover:border-[#FF2D95]`}
              >
                <img
                  src={`/projects/${p.img}.png`}
                  alt={p.name}
                  className="h-48 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className={`${title} text-2xl`}>{p.name}</h3>
                  <p className="mt-1 text-sm font-light opacity-70">{p.info}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
        {/* AI Chatbots */}
        <section className="mt-16">
          <h2 className={`${title} text-5xl text-[#007BA7]`}>AI Chatbots</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {chatbots.map((c) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className={`${card} block overflow-hidden transition hover:border-[#FF2D95]`}
              >
                <img src={c.img} alt={c.name} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <h3 className={`${title} text-2xl`}>{c.name}</h3>
                  <p className="mt-1 text-sm font-light opacity-70">{c.info}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
        {/* Skills */}
        <section className="mt-16">
          <h2 className={`${title} text-5xl text-[#FF2D95]`}>Skills</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {skills.map((s) => (
              <span key={s} className={`${card} px-5 py-2 text-sm font-light`}>
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 pb-16">
          <h2 className={`${title} text-5xl text-[#007BA7]`}>Contact</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {links.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`${card} px-6 py-3 text-sm transition hover:border-[#FF2D95]`}
              >
                {name}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}