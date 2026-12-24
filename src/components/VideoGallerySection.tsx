import VideoFacade from '@/components/VideoFacade'
import type { OfficialVideo } from '@/lib/videos'

export default function VideoGallerySection({
  videos,
  eyebrow = 'Official Installation & Commissioning Videos',
  title = 'Factory Assembly, Unboxing & Diagnostics Walkthroughs',
  description = 'All videos load on demand when you click play so page loading stays fast with zero layout shift.',
  theme = 'light',
}: {
  videos: readonly OfficialVideo[]
  eyebrow?: string
  title?: string
  description?: string
  theme?: 'light' | 'dark'
}) {
  if (videos.length === 0) return null

  const isDark = theme === 'dark'
  const gridCols = videos.length === 1 ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 md:grid-cols-2'

  return (
    <section
      aria-label={title}
      className={isDark ? 'bg-gray-950 py-16 text-white' : 'bg-white py-16 text-gray-950'}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-8 max-w-3xl">
          <p
            className={`text-xs font-bold uppercase tracking-[0.2em] ${
              isDark ? 'text-green-400' : 'text-green-700'
            }`}
          >
            {eyebrow}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <div className="h-6 w-1 rounded-full bg-green-500" />
            <h2
              className={`text-xl font-bold md:text-2xl ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              {title}
            </h2>
          </div>
          <p
            className={`mt-3 text-sm leading-6 ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            {description}
          </p>
        </div>

        <div className={`grid gap-6 ${gridCols}`}>
          {videos.map((video) => (
            <VideoFacade key={video.id} video={video} theme={theme} />
          ))}
        </div>
      </div>
    </section>
  )
}
