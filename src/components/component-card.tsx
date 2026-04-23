type ComponentCardProps = {
  name: string;
  status: string;
  description: string;
  tags: string[];
};

export function ComponentCard({
  name,
  status,
  description,
  tags,
}: ComponentCardProps) {
  return (
    <article className="rounded-3xl border border-black/10 bg-white p-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-xl font-semibold text-stone-950">{name}</h4>
        <span className="rounded-full bg-stone-950 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-100">
          {status}
        </span>
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">
        {description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#efe2cf] px-3 py-1 text-xs text-stone-700"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
