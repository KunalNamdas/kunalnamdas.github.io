'use client'

import { useState } from 'react'
import { videoTestimonial as v } from '@/data/reviews'
import { cn } from '@/lib/utils'

/**
 * Client video testimonial. Nothing is downloaded until the visitor presses play
 * (the file is 60 MB), so the page stays fast.
 */
export function VideoTestimonial({ className }: { className?: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <figure className={cn('border-line bg-bg-0 overflow-hidden rounded-2xl border', className)}>
      <div className="relative aspect-video bg-black">
        {playing ? (
          <video
            src={v.src}
            controls
            autoPlay
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-contain"
            aria-label={`${v.title}: ${v.name}, ${v.role}`}
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex w-full flex-col items-center justify-center gap-5 overflow-hidden text-center"
            aria-label={`Play the video testimonial from ${v.name}, ${v.role}`}
          >
            <span
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.28),transparent_65%)]"
            />
            <span
              aria-hidden
              className="absolute inset-0 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)] opacity-30"
            />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-red-600 shadow-[0_0_60px_rgba(239,68,68,0.6)] transition-transform duration-300 group-hover:scale-110 md:h-24 md:w-24">
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-red-600/40" />
              <svg viewBox="0 0 24 24" className="relative ml-1 h-9 w-9 fill-white" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="relative">
              <span className="block font-mono text-[0.65rem] tracking-[0.25em] text-red-400 uppercase">
                ▶ Client video · 2:17
              </span>
              <span className="text-text-0 mt-2 block text-xl font-semibold md:text-2xl">{v.name}</span>
              <span className="text-text-1 block text-sm">{v.role}</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="text-text-2 flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs">
        <span>
          <span className="text-text-0 font-semibold">{v.name}</span>, {v.role}, on working with Kunal
        </span>
        <span className="font-mono">Video testimonial</span>
      </figcaption>
    </figure>
  )
}
