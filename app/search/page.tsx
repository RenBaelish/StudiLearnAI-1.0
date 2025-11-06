
"use client"

import { useEffect, useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Search } from "lucide-react"
import type { SearchResult } from "../api/search/route"

export default function SearchPageWrapper() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <SearchPage />
    </Suspense>
  )
}

function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""

  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (query) {
      setLoading(true)

      fetch(`/api/search?q=${encodeURIComponent(query)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.results) {
            setResults(data.results)
          }
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      setLoading(false)
      setResults([])
    }
  }, [query])

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold mb-1">
        Hasil Pencarian
      </h1>
      <p className="text-muted-foreground mb-6 sm:mb-8">
        Menampilkan hasil untuk: <span className="text-purple-400 font-medium">"{query}"</span>
      </p>

      {loading && <LoadingSpinner />}

      {!loading && results.length > 0 && (
        <div className="space-y-5">
          {results.map((result, index) => (
            <div key={index} className="bg-muted/30 border border-border/40 rounded-lg p-4 transition hover:border-purple-600/50">
              <Link href={result.url}>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-base sm:text-lg font-semibold text-purple-400 hover:underline">
                    {result.title}
                  </h3>
                  <span className="text-xs bg-purple-600/20 text-purple-300 px-2.5 py-1 rounded-full">
                    {result.course}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {result.snippet}
                </p>
              </Link>
            </div>
          ))}
        </div>
      )}

      {!loading && results.length === 0 && (
        <div className="text-center text-muted-foreground py-16">
          <Search size={48} className="mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">Tidak Ada Hasil</h3>
          <p>Maaf, kami tidak menemukan materi yang cocok dengan pencarian Anda.</p>
        </div>
      )}
    </div>
  )
}

function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-16">
      <svg
        className="w-8 h-8 text-purple-600 animate-spin"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  )
}
