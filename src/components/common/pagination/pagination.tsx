"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

type PaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

function getPages(page: number, total: number) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages: (number | "...")[] = [1]

  if (page > 3) pages.push("...")

  const start = Math.max(2, page - 1)
  const end = Math.min(total - 1, page + 1)

  for (let i = start; i <= end; i++) pages.push(i)

  if (page < total - 2) pages.push("...")

  pages.push(total)

  return pages
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {getPages(page, totalPages).map((item, index) =>
        item === "..." ? (
          <span key={`dots-${index}`} className="px-1 text-zinc-500">
            ...
          </span>
        ) : (
          <button
            key={item}
            onClick={() => onPageChange(item)}
            className={`h-9 min-w-9 rounded-full px-3 text-sm font-medium ${
              item === page
                ? "bg-zinc-900 text-lime-300"
                : "bg-white text-zinc-900 hover:bg-zinc-100"
            }`}
          >
            {item}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white disabled:opacity-40"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}