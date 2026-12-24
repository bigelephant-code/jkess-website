'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import type { OfficialVideo } from '@/lib/videos'
import { trackEvent } from '@/lib/analytics'

export default function VideoFacade({
  video,
  theme = 'light',
}: {
  video: OfficialVideo
  theme?: 'light' | 'dark'
}) {
  const [playing, setPlaying] = useState(false)
  const isDark = theme === 'dark'

  const handlePlay = () => {
    setPlaying(true)
    trackEvent('video_play', {
      video_id: video.id,
      video_title: video.title,
      video_duration: video.duration,
    })
  }

  return (
    <article
      className={`overflow-hidden rounded-2xl border ${
        isDark
          ? 'border-white/10 bg-white/[0.04] text-white'
          : 'border-gray-200 bg-white text-gray-950 shadow-sm'
      }`}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#0a0f0d]">
        {playing ? (
          <video
            src={video.contentUrl}
            poster={video.thumbnailUrl}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="h-full w-full bg-black object-contain"
          >
            Your browser does not support embedded MP4 playback.
          </video>
        ) : (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Play video: ${video.title} (${video.durationLabel})`}
            className="group relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
          >
            <Image
              src={video.thumbnailUrl}
              alt={video.title}
              fill
              sizes="(max-width: 768px) calc(100vw - 2rem), 580px"
              className="object-cover transition duration-300 group-hover:scale-[1.02]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition group-hover:from-black/80" />
            <span className="absolute top-3 right-3 rounded-full bg-black/80 px-2.5 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-sm">
              {video.durationLabel}
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-black shadow-lg shadow-black/40 transition duration-200 group-hover:scale-110 group-hover:bg-green-400">
                <Play size={26} className="ml-1 fill-current" />
              </span>
            </div>
            <span className="absolute bottom-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-green-300 backdrop-blur-sm">
              Official JKESS Video · Click to Play
            </span>
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="flex flex-wrap gap-1.5">
          {video.models.map((model) => (
            <span
              key={model}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                isDark
                  ? 'border border-white/10 bg-white/5 text-green-300'
                  : 'border border-green-200 bg-green-50 text-green-800'
              }`}
            >
              {model}
            </span>
          ))}
        </div>
        <h3
          className={`mt-3 text-base font-bold leading-6 ${
            isDark ? 'text-white' : 'text-gray-950'
          }`}
        >
          {video.title}
        </h3>
        <p
          className={`mt-2 text-xs leading-5 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          {video.caption}
        </p>
      </div>
    </article>
  )
}
