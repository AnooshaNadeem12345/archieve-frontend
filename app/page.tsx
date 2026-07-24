'use client'
// import { Analytics } from "@vercel/analytics/next"
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Item } from '@/lib/types'

export default function HomePage() {
  const [recentItems, setRecentItems] = useState<Item[]>([])
  const [totalItems, setTotalItems] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecentItems = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL
        if (!apiUrl) return

        const response = await fetch(`${apiUrl}/items?per_page=6`)
        if (response.ok) {
          const data = await response.json()
          setRecentItems(data.data || [])
          setTotalItems(data.meta?.total || 0)
        }
      } catch (error) {
        console.error('Failed to fetch recent items:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRecentItems()
  }, [])

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return '🖼️'
    if (fileType.startsWith('video/')) return '🎬'
    if (fileType.startsWith('audio/')) return '🎵'
    if (fileType.includes('pdf')) return '📄'
    return '📎'
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Digital Archive
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Preserve, organize, and share your digital collection. Upload files, create collections, and explore archived content with powerful search capabilities.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/browse"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium shadow-lg hover:shadow-xl"
            >
              Browse Archive
            </Link>
            <Link
              href="/upload"
              className="px-8 py-3 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-lg font-medium"
            >
              Upload Files
            </Link>
          </div>

          {/* Stats */}
          {!loading && totalItems > 0 && (
            <div className="mt-12 flex justify-center gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600">{totalItems}</div>
                <div className="text-sm text-gray-600 mt-1">Items Archived</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Full-Text Search
            </h3>
            <p className="text-gray-600">
              Advanced PostgreSQL full-text search across titles and descriptions with relevance ranking.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">📂</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Collections
            </h3>
            <p className="text-gray-600">
              Organize items into collections for easy browsing and sharing with others.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">🏷️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Tags & Categories
            </h3>
            <p className="text-gray-600">
              Flexible tagging system and categories help you find exactly what you need.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">🎬</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Media Viewer
            </h3>
            <p className="text-gray-600">
              Built-in viewers for PDFs, images, videos, and audio files. Preview files without downloading.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">☁️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Cloud Storage
            </h3>
            <p className="text-gray-600">
              Secure file storage powered by Supabase with automatic CDN distribution.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-4">🔐</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Secure Access
            </h3>
            <p className="text-gray-600">
              Authentication powered by Supabase Auth ensures your content stays protected.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Items Section */}
      {!loading && recentItems.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Recently Added
            </h2>
            <Link
              href="/browse"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentItems.map((item) => (
              <Link
                key={item.id}
                href={`/items/${item.id}`}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                {/* Thumbnail */}
                <div className="aspect-video bg-gray-100 flex items-center justify-center text-5xl">
                  {item.file_type.startsWith('image/') ? (
                    <img
                      src={item.file_url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{getFileIcon(item.file_type)}</span>
                  )}
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 line-clamp-2 mb-2">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            Digital Archive MVP - Built with Next.js, Laravel, and Supabase
          </p>
        </div>
      </footer>
    </div>
  )
}
