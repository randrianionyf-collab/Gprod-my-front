interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function PageHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-[#1E1E1E] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-[13px] text-gray-500 mt-1">
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center justify-center gap-1.5 bg-[#D9F473] hover:bg-[#cde962] active:scale-[0.99] text-[#1E1E1E] font-semibold text-xs sm:text-[13px] px-5 py-2.5 rounded-full transition-all cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <span>+</span>
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}