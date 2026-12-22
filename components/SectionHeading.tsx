export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}>
      {eyebrow && (
        <p
          className={`text-xs tracking-[0.25em] uppercase mb-3 ${
            light ? "text-[var(--gold-light)]" : "text-[var(--gold)]"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif-display text-3xl md:text-5xl leading-tight ${
          light ? "text-white" : "text-[var(--navy)]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-sm md:text-base ${
            light ? "text-white/70" : "text-neutral-600"
          }`}
        >
          {subtitle}
        </p>
      )}
      {align === "left" && <div className="gold-rule mt-5" />}
    </div>
  );
}