export default function SectionTitle({ smallTitle, title, desc }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-cyan-300">
        {smallTitle}
      </p>

      <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
        {title}
      </h2>

      <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">
        {desc}
      </p>
    </div>
  );
}