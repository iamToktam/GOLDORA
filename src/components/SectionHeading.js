export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className = "",
}) {
  return (
    <div
      className={`flex flex-col gap-7 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-champagne-dark">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.025em] text-ink sm:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted-dark">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
