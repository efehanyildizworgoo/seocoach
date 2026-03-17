export default function LogoBar() {
  const logos = [
    "Forbes",
    "Entrepreneur",
    "Inc.",
    "Bloomberg",
    "TechCrunch",
    "Hürriyet",
  ];

  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs text-gray-400 uppercase tracking-widest mb-6 font-medium">
          Medyada Yer Aldık
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16">
          {logos.map((name) => (
            <span
              key={name}
              className="text-gray-300 font-bold text-lg sm:text-xl tracking-tight select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
