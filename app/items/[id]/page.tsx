'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ItemResponse } from '@/lib/types'
import FileViewer from '@/components/FileViewer'

export default function ItemDetailPage() {
  const params = useParams()
  const router = useRouter()
  const itemId = params.id as string

  const [item, setItem] = useState<ItemResponse['data'] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchItem = async () => {
      setLoading(true)
      setError(null)

      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL
        if (!apiUrl) {
          throw new Error('API URL not configured')
        }

        const response = await fetch(`${apiUrl}/items/${itemId}`)

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Item not found')
          }
          throw new Error(`Failed to fetch item: ${response.status}`)
        }

        const data: ItemResponse = await response.json()
        setItem(data.data)
      } catch (err) {
        console.error('Fetch error:', err)
        setError(err instanceof Error ? err.message : 'Failed to load item')
      } finally {
        setLoading(false)
      }
    }

    if (itemId) {
      fetchItem()
    }
  }, [itemId])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading item...</p>
        </div>
      </div>
    )
  }

  if (error || !item) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-lg mb-4">
            <p className="font-medium">Error</p>
            <p className="text-sm">{error || 'Item not found'}</p>
          </div>
          <Link
            href="/browse"
            className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Browse
          </Link>
        </div>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
          >
            <span>←</span> Back
          </button>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6">
            <h1 className="text-3xl font-bold mb-2">{item.title}</h1>
            <div className="flex items-center gap-4 text-sm text-blue-100">
              <span>By {item.uploader.name || item.uploader.email}</span>
              <span>•</span>
              <span>Uploaded {formatDate(item.created_at)}</span>
            </div>
          </div>

          {/* File Viewer */}
          <div className="p-8">
            <FileViewer item={item} />
          </div>

          {/* Metadata */}
          <div className="px-8 pb-8 space-y-6">
            {/* Description */}
            {item.description && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Description
                </h2>
                <p className="text-gray-700 whitespace-pre-wrap">
                  {item.description}
                </p>
              </div>
            )}

            {/* Category */}
            {item.category && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Category
                </h2>
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                  {item.category}
                </span>
              </div>
            )}

            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Collections */}
            {item.collections && item.collections.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Collections
                </h2>
                <div className="space-y-2">
                  {item.collections.map((collection) => (
                    <div
                      key={collection.id}
                      className="border border-gray-200 rounded-lg p-3"
                    >
                      <h3 className="font-medium text-gray-900">
                        {collection.name}
                      </h3>
                      {collection.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {collection.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* File Details */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                File Details
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">File Type</dt>
                  <dd className="text-sm text-gray-900 mt-1">{item.file_type}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">File URL</dt>
                  <dd className="text-sm text-gray-900 mt-1 truncate">
                    <a
                      href={item.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800"
                    >
                      View Original
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Created</dt>
                  <dd className="text-sm text-gray-900 mt-1">
                    {formatDate(item.created_at)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Last Updated</dt>
                  <dd className="text-sm text-gray-900 mt-1">
                    {formatDate(item.updated_at)}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Uploader Info */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                Uploader
              </h2>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                  {(item.uploader.name || item.uploader.email).charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {item.uploader.name || 'Anonymous'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.uploader.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Download Button */}
            <div className="pt-4 border-t border-gray-200">
              <a
                href={item.file_url}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Download File
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
