export default function PageHero({ label, title, desc }) {
  return (
    <section className="relative px-5 pt-20 pb-10 md:pt-28 md:pb-14">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-cyan-300">
            {label}
          </p>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
            {title}
          </h1>

          <p className="mt-6 text-base leading-8 text-slate-300 md:text-lg">
            {desc}
          </p>
        </div>
      </div>
    </section>
  );
}