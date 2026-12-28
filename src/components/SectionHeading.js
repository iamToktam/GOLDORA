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
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            <p className="eyebrow text-champagne-dark">{eyebrow}</p>
          </div>
        ) : null}
        <h2 className="mt-5 font-serif text-ink section-title">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-xl text-muted-dark text-[15px] sm:text-base leading-[1.9]">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
