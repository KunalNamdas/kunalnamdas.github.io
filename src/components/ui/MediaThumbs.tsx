/* eslint-disable @next/next/no-img-element -- static export: images are pre-optimised webp in /public/media */
import type { MediaImage } from '@/config/site'
import { cn } from '@/lib/utils'

/**
 * Clickable thumbnails: each opens the full image in a new tab.
 * `fit="cover"` crops to a fixed frame (photos); `contain` shows the whole image (screenshots).
 */
export function MediaThumbs({
  images,
  className,
  aspect = 'aspect-[4/3]',
  fit = 'cover',
}: {
  images: MediaImage[]
  className?: string
  aspect?: string
  fit?: 'cover' | 'contain'
}) {
  return (
    <div className={cn('grid gap-2', images.length > 1 && 'grid-cols-2', className)}>
      {images.map((img) => (
        <a
          key={img.src}
          href={img.src}
          target="_blank"
          rel="noopener"
          className={cn(
            'group/thumb border-line bg-bg-2 relative block overflow-hidden rounded-xl border',
            aspect,
          )}
        >
          <img
            src={img.src}
            alt={img.alt}
            width={img.w}
            height={img.h}
            loading="lazy"
            decoding="async"
            style={img.pos ? { objectPosition: img.pos } : undefined}
            className={cn(
              'h-full w-full transition-transform duration-500 group-hover/thumb:scale-[1.04]',
              fit === 'cover' ? 'object-cover object-top' : 'object-contain',
            )}
          />
          <span className="bg-bg-0/80 text-text-1 absolute right-2 bottom-2 rounded-md px-2 py-1 font-mono text-[0.6rem] opacity-0 transition-opacity group-hover/thumb:opacity-100">
            View full size ↗
          </span>
        </a>
      ))}
    </div>
  )
}
