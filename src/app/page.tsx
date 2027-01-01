'use client'

import { useState, useEffect } from 'react'
import Hero from '@/components/Hero'
import Link from 'next/link'
import VideoRow from '@/components/VideoRow'
import VideoModal from '@/components/VideoModal'
import Services from '@/components/Services'
import Showreel from '@/components/Showreel'
import PremieraLiveFamily from '@/components/PremieraLiveFamily'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { VideoData } from '@/types/video'
import { isMobile, getYouTubeUrl } from '@/lib/utils'

interface Video {
  id: string
  title: string
}

const companySchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoProductionCompany',
  '@id': 'https://www.filmproductionbahrain.com/#video-production-company',
  name: 'Film Production Bahrain',
  alternateName: 'Premiera Live',
  url: 'https://www.filmproductionbahrain.com',
  logo: 'https://www.filmproductionbahrain.com/logo-white.png',
  image: 'https://www.filmproductionbahrain.com/og-image.jpg',
  description:
    'Film production company in Bahrain producing corporate films, brand films, documentaries, TV commercials, event videos and music videos, covering scripting, filming and post-production.',
  parentOrganization: {
    '@id': 'https://www.filmproductionbahrain.com/#organization',
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'BH',
    addressLocality: 'Manama',
    addressRegion: 'Capital Governorate',
  },
  telephone: '+973-3900-7750',
  email: 'ceo@bahrainnights.com',
  sameAs: ['https://www.instagram.com/hdvideos'],
  areaServed: [
    { '@type': 'Country', name: 'Bahrain' },
    { '@type': 'Country', name: 'Saudi Arabia' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Qatar' },
    { '@type': 'Country', name: 'Kuwait' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Video Production Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Video Production', url: 'https://www.filmproductionbahrain.com/video-production-bahrain' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Film Production', url: 'https://www.filmproductionbahrain.com/film-production-bahrain' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate Video', url: 'https://www.filmproductionbahrain.com/corporate-video-production' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Production', url: 'https://www.filmproductionbahrain.com/commercial-production' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Event Videography', url: 'https://www.filmproductionbahrain.com/event-videography' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Music Videos', url: 'https://www.filmproductionbahrain.com/music-video-production' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Real Estate Tours', url: 'https://www.filmproductionbahrain.com/real-estate-video-tours' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Restaurant Videos', url: 'https://www.filmproductionbahrain.com/food-and-restaurant-video' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Films', url: 'https://www.filmproductionbahrain.com/wedding-videography' } },
    ],
  },
}

const homeServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Film Production Bahrain',
  provider: {
    '@id': 'https://www.filmproductionbahrain.com/#video-production-company',
  },
  areaServed: { '@type': 'Country', name: 'Bahrain' },
  description:
    'Video production company in Bahrain shooting corporate films, brand films, documentaries, TV commercials and event coverage with a local crew based in Manama.',
}

const fallbackData: VideoData = {
  mainVideos: [
    { id: 'ne15w87EA4Q', title: 'Luxury Resort | Brand Film', order: 1 },
    { id: 'F2Mw7tngDXY', title: 'Corporate Profile | Finance', order: 2 },
    { id: 'V_KYSgqXGLE', title: 'Product Launch | Commercial', order: 3 },
    { id: 'fxhFx-VGxXg', title: 'CEO Interview | Corporate', order: 4 },
    { id: 'EAIhJ6V6ALw', title: 'Annual Gala | Event Highlight', order: 5 },
    { id: 'Uanc4fHO7h8', title: 'Heritage Story | Documentary', order: 6 },
    { id: 'nBkEOeIk5sw', title: 'Lifestyle Campaign | Fashion', order: 7 },
    { id: 'ZEzXKAJonkw', title: 'Company Vision | Brand Story', order: 8 },
    { id: 'OTH6HiqY7v0', title: 'Real Estate | Property Tour', order: 9 },
    { id: 'UHt7uhUsOqI', title: 'Tech Startup | Profile Film', order: 10 },
    { id: '9D3mbt5LI8M', title: 'Hospitality | Hotel Promo', order: 11 },
  ],
  shortVideos: [
    { id: 'SurvKFufnm0', title: 'Social Reel | Restaurant', order: 1 },
    { id: 'jlLbdcOu758', title: 'Behind the Scenes | BTS', order: 2 },
    { id: '1lWQjCAnA8g', title: 'Product Teaser | Launch', order: 3 },
    { id: 'VkkpE2-TQaI', title: 'Instagram Story | Retail', order: 4 },
    { id: 'I3cFaJpgaqY', title: 'Event Recap | Conference', order: 5 },
    { id: 'slqlSihBWoU', title: 'Quick Promo | Brand', order: 6 },
    { id: 'doOcRmaAo40', title: 'Testimonial Clip | Client', order: 7 },
    { id: '6UPsb8en72Y', title: 'TikTok Ad | Campaign', order: 8 },
  ],
  headerVideo: '/header-video.mp4'
}

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [isShort, setIsShort] = useState(false)
  const [videoData, setVideoData] = useState<VideoData>(fallbackData)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch('/api/videos')
        if (response.ok) {
          const data = await response.json()
          setVideoData(data)
        }
      } catch (error) {
        console.error('Error fetching videos:', error)
      }
    }
    fetchVideos()
  }, [])

  const handleVideoClick = (video: Video, short: boolean = false) => {
    if (isMobile()) {
      window.open(getYouTubeUrl(video.id, short), '_blank', 'noopener,noreferrer')
      return
    }
    setSelectedVideo(video)
    setIsShort(short)
  }

  const handleCloseModal = () => {
    setSelectedVideo(null)
    setIsShort(false)
  }

  const mainVideos = [...videoData.mainVideos].sort((a, b) => a.order - b.order)
  const shortVideos = [...videoData.shortVideos].sort((a, b) => a.order - b.order)

  return (
    <main className="min-h-screen bg-film-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(companySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeServiceSchema) }}
      />

      {/* Hero Section */}
      <Hero headerVideo={videoData.headerVideo} />

      {/* Video Portfolio */}
      <section id="work" className="pt-8 pb-16">
        <VideoRow
          title="Our Work"
          videos={mainVideos}
          onVideoClick={(video) => handleVideoClick(video, false)}
        />
        <VideoRow
          title="Short Films"
          videos={shortVideos}
          onVideoClick={(video) => handleVideoClick(video, true)}
          isShorts={true}
        />
      </section>

      <section className="bg-film-dark px-6 py-16 md:py-24" aria-labelledby="production-brief">
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-2">
          <div>
            <p className="heading-display text-film-gold tracking-widest mb-4">For producers and agencies</p>
            <h2 id="production-brief" className="font-display text-white text-4xl md:text-5xl mb-6">
              Filming in Bahrain from abroad
            </h2>
            <p className="text-film-light/80 leading-relaxed mb-6">
              Need an interview in Manama for a film being edited overseas? Send us a frame from your
              existing footage. We can match the camera angle, lighting and background, then record
              the interview and supporting shots for your editor.
            </p>
            <Link href="/film-production-bahrain" className="text-film-gold underline underline-offset-4">
              Plan your Bahrain shoot →
            </Link>
          </div>
          <div className="space-y-6 text-film-light/80 leading-relaxed">
            <div>
              <h3 className="text-xl text-white mb-2">Interviews and company profiles</h3>
              <p>Our kit includes four Sony α7S III cameras and prime lenses. For a{' '}
                <Link href="/corporate-video-production" className="text-film-gold hover:underline">corporate film</Link>
                {' '}or <Link href="/documentary-film-production" className="text-film-gold hover:underline">documentary</Link>,
                choose camera originals for your team or a finished edit with voice-over.</p>
            </div>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-xl text-white mb-2">Exhibitions and live events</h3>
              <p>At the Bahrain Coffee Festival, two videographers worked alongside photographers and editors
                over five days. For your event, share the programme so we can plan around talks,
                stand visits and interviews that happen at the same time.</p>
              <div className="mt-4 flex flex-wrap gap-5 text-film-gold">
                <a href="https://www.youtube.com/watch?v=2GzlGqk-wdw" className="hover:underline">Watch an exhibition film ↗</a>
                <Link href="/event-videography" className="hover:underline">Event coverage →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <Services />

      {/* Showreel Section */}
      <Showreel />

      {/* Premiera Live Family Section */}
      <PremieraLiveFamily />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* Video Modal */}
      <VideoModal
        isOpen={!!selectedVideo}
        onClose={handleCloseModal}
        videoId={selectedVideo?.id || ''}
        title={selectedVideo?.title || ''}
        isShort={isShort}
      />
    </main>
  )
}
