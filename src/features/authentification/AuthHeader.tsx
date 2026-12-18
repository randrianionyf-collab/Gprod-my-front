interface AuthHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
}

export function AuthHeader({ badge, title, subtitle }: AuthHeaderProps) {
  return (
    <header className="mb-6 sm:mb-7">
      <span className="inline-block rounded-full bg-[#e6dcff] px-3 py-1 text-xs font-semibold text-zinc-950">
        {badge}
      </span>
      <h1 className="mt-3 text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl">
        {title}
      </h1>
      <p className="mt-1 text-xs leading-relaxed text-zinc-500 sm:text-sm">
        {subtitle}
      </p>
    </header>
  );
}