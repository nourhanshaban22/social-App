import React from 'react'

export default function PostCardskeleton() {
  return (
    <div className="post-card bg-white p-8 rounded-xl shadow-lg space-y-4 animate-pulse">
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-200 rounded-full" />
          <div className="px-2 flex flex-col">
            <div className="w-32 h-4 bg-gray-200 rounded-md mb-2" />
            <div className="w-20 h-3 bg-gray-200 rounded-md" />
          </div>
        </div>
        <div className="w-6 h-6 bg-gray-200 rounded-md" />
      </header>

      <figure className="post-info">
        <figcaption className="mb-4">
          <div className="w-full h-4 bg-gray-200 rounded-md mb-2" />
          <div className="w-5/6 h-4 bg-gray-200 rounded-md mb-2" />
          <div className="w-3/4 h-4 bg-gray-200 rounded-md" />
        </figcaption>

        <div className="-mx-8">
          <div className="block w-full h-100 bg-gray-200 rounded-lg" />
        </div>
      </figure>

      <div className="reaction flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-gray-200 rounded-full" />
            <div className="w-8 h-8 bg-gray-200 rounded-full" />
          </div>
          <div className="w-20 h-4 bg-gray-200 rounded-md" />
        </div>
        <div className="w-16 h-4 bg-gray-200 rounded-md" />
      </div>

      <div className="action-btns -mx-8 flex justify-center gap-6 text-lg text-gray-700 border-y border-gray-400/30 p-2">
        <div className="w-24 h-9 bg-gray-200 rounded-lg" />
        <div className="w-24 h-9 bg-gray-200 rounded-lg" />
        <div className="w-24 h-9 bg-gray-200 rounded-lg" />
      </div>

      <section className="comments space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full" />
            <div className="flex-1">
              <div className="w-32 h-4 bg-gray-200 rounded-md mb-2" />
              <div className="w-full h-3 bg-gray-200 rounded-md" />
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}