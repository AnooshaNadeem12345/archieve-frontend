'use client'

import { Item } from '@/lib/types'

interface FileViewerProps {
  item: Item
}

export default function FileViewer({ item }: FileViewerProps) {
  const { file_url, file_type, title } = item

  // PDF files
  if (file_type === 'application/pdf' || file_url.toLowerCase().endsWith('.pdf')) {
    return (
      <div className="w-full h-[600px] bg-gray-100 rounded-lg overflow-hidden">
        <iframe
          src={file_url}
          title={title}
          className="w-full h-full border-0"
        />
      </div>
    )
  }

  // Video files
  if (file_type.startsWith('video/')) {
    return (
      <div className="w-full bg-black rounded-lg overflow-hidden">
        <video
          src={file_url}
          controls
          className="w-full max-h-[600px]"
          preload="metadata"
        >
          Your browser does not support the video tag.
        </video>
      </div>
    )
  }

  // Audio files
  if (file_type.startsWith('audio/')) {
    return (
      <div className="w-full bg-gray-100 rounded-lg p-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-6xl">🎵</span>
            <p className="text-gray-600 mt-2">Audio File</p>
          </div>
          <audio
            src={file_url}
            controls
            className="w-full"
            preload="metadata"
          >
            Your browser does not support the audio tag.
          </audio>
        </div>
      </div>
    )
  }

  // Image files
  if (file_type.startsWith('image/')) {
    return (
      <div className="w-full bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
        <img
          src={file_url}
          alt={title}
          className="max-w-full max-h-[600px] object-contain"
        />
      </div>
    )
  }

  // Text files (plain text, markdown, code, etc.)
  if (file_type.startsWith('text/')) {
    return (
      <div className="w-full h-[600px] bg-gray-100 rounded-lg overflow-hidden">
        <iframe
          src={file_url}
          title={title}
          className="w-full h-full border-0 bg-white"
        />
      </div>
    )
  }

  // Fallback for other file types - provide download link
  return (
    <div className="w-full bg-gray-100 rounded-lg p-12 text-center">
      <div className="max-w-md mx-auto">
        <span className="text-6xl">📎</span>
        <h3 className="text-xl font-semibold text-gray-900 mt-4 mb-2">
          Preview Not Available
        </h3>
        <p className="text-gray-600 mb-6">
          This file type cannot be previewed in the browser.
        </p>
        <p className="text-sm text-gray-500 mb-4">
          File type: {file_type}
        </p>
        <a
          href={file_url}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Download File
        </a>
      </div>
    </div>
  )
}
