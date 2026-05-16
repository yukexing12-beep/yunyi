export default function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-xl shadow-blue-950/20 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-white/[0.08]">
      {Icon && (
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/12 text-cyan-200 ring-1 ring-cyan-200/20">
          <Icon className="h-7 w-7" />
        </div>
      )}

      <h3 className="text-xl font-black text-white">{title}</h3>

      <p className="mt-4 text-sm leading-7 text-slate-300">{desc}</p>
    </div>
  );
}