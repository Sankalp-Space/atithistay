import { useEffect, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { animate, stagger } from 'animejs'
import {
  BedDouble,
  CalendarDays,
  ChevronRight,
  Compass,
  ExternalLink,
  Heart,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  Phone,
  Sparkles,
  Trees,
  Users,
  X,
} from 'lucide-react'

import { Button } from './components/ui/button'

type NavItem = {
  to: string
  label: string
}

type StayCard = {
  title: string
  guests: string
  copy: string
  image: string
}

type PlaceCard = {
  title: string
  location: string
  summary: string
  bestFor: string
  link: string
  image: string
}

type GalleryItem = {
  title: string
  image: string
}

type Faq = {
  question: string
  answer: string
}

type EnquiryFormData = {
  fullName: string
  phone: string
  email: string
  checkIn: string
  nights: string
  guests: string
  roomType: string
  notes: string
}

const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3476.3256621151395!2d79.10681417552894!3d29.39002787525965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390a152ea14ec089%3A0xe55357de136b8ce4!2sAtithi%20Stays!5e0!3m2!1sen!2sin!4v1772214223714!5m2!1sen!2sin'

const images = {
  heroView:
    'https://images.unsplash.com/photo-1752318080833-d140879ac045?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmFpbml0YWwlMjBsYWtlfGVufDB8fHx8MTc2OTE1OTU4OHww&ixlib=rb-4.1.0&q=60&w=3000',
  heroRoom:
    'https://images.unsplash.com/photo-1761470371217-a4de0ff0e8df?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  family:
    'https://images.unsplash.com/photo-1577896849786-738ed6c78bd3?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmFtaWx5JTIwdmFjYXRpb258ZW58MHx8fHwxNzY5MTYxNjQ5fDA&ixlib=rb-4.1.0&q=60&w=3000',
  suiteOne:
    'https://images.unsplash.com/photo-1760573776062-7d2a7baeb49d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  suiteTwo:
    'https://images.unsplash.com/photo-1748074024960-e1bf2f4e5647?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  suiteThree:
    'https://images.unsplash.com/photo-1768077710231-f3a256362553?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  foodOne:
    'https://images.unsplash.com/photo-1711153419402-336ee48f2138?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  foodTwo:
    'https://images.unsplash.com/photo-1742281257707-0c7f7e5ca9c6?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  corbettNature:
    'https://images.unsplash.com/photo-1745405797061-9c0ffd94a905?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  homestayExterior:
    'https://images.unsplash.com/photo-1749413067982-864986af07db?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  mountainStay:
    'https://images.unsplash.com/photo-1752981030189-219174cda537?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  templeRitual:
    'https://images.unsplash.com/photo-1700765020008-7fd77c847f8a?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
}

const navItems: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/stays', label: 'Stays' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

const stays: StayCard[] = [
  {
    title: 'Forest View Suite',
    guests: '2 guests | 1 king bed',
    copy: 'Panoramic windows, handcrafted decor, and a private balcony looking into tree lines.',
    image: images.suiteOne,
  },
  {
    title: 'Family Courtyard Suite',
    guests: '4 guests | 2 bedrooms',
    copy: 'Spacious for families with a sit-out courtyard, soft lighting, and warm wooden finishes.',
    image: images.suiteTwo,
  },
  {
    title: 'Long Stay Studio',
    guests: '3 guests | work + relax setup',
    copy: 'Designed for longer stays with fast Wi-Fi, writing corner, and calm morning light.',
    image: images.suiteThree,
  },
]

const nearbyPlaces: PlaceCard[] = [
  {
    title: 'Jim Corbett National Park',
    location: 'Ramnagar',
    summary:
      "India's first national park with tiger reserve landscapes, safari zones, and rich birdlife.",
    bestFor: 'Jeep safari, wildlife, birding',
    link: 'https://corbettonline.uk.gov.in/',
    image: images.corbettNature,
  },
  {
    title: 'Garjiya Devi Temple',
    location: 'Near Kosi River',
    summary: 'A peaceful temple set on a large rock island in the river with scenic surroundings.',
    bestFor: 'Spiritual visits and sunset river views',
    link: 'https://nainital.nic.in/tourist-place/garjiya-devi-temple/',
    image: images.templeRitual,
  },
  {
    title: 'Nainital & Bhimtal',
    location: 'Kumaon Hills',
    summary: 'Classic lake-town drives, boating, market walks, and cool weather escapes.',
    bestFor: 'Day trips, boating, cafes',
    link: 'https://nainital.nic.in/tourist-place/nainital/',
    image: images.heroView,
  },
  {
    title: 'Mukteshwar',
    location: 'Nainital District',
    summary: 'Mountain viewpoints, orchard roads, and fresh air for slower nature-first travel.',
    bestFor: 'Sunrise drives and valley views',
    link: 'https://nainital.nic.in/tourist-place/mukteshwar/',
    image: images.mountainStay,
  },
]

const gallery: GalleryItem[] = [
  { title: 'Sunset View Deck', image: images.heroView },
  { title: 'Warm Family Dining', image: images.foodOne },
  { title: 'Courtyard Evenings', image: images.homestayExterior },
  { title: 'Suite Interior', image: images.suiteTwo },
  { title: 'Local Thali', image: images.foodTwo },
  { title: 'Nature Trails', image: images.corbettNature },
  { title: 'Mountain Stay Vibes', image: images.mountainStay },
  { title: 'Calm Reading Corner', image: images.suiteThree },
]

const faqs: Faq[] = [
  {
    question: 'Is Atithi Stays family-friendly for long visits?',
    answer:
      'Yes. The property is designed for families with spacious suites, home-style meals, and calm open spaces.',
  },
  {
    question: 'Can you help with safari and local sightseeing planning?',
    answer:
      'Yes. We can guide guests on safari timings, nearby day-trip spots, and local experiences around Corbett and Nainital district.',
  },
  {
    question: 'Can Instagram posts and Google reviews be integrated here?',
    answer:
      'Yes. Instagram public posts can be embedded directly. Google reviews are best integrated via Places API through a secure backend.',
  },
]

const initialEnquiryForm: EnquiryFormData = {
  fullName: '',
  phone: '',
  email: '',
  checkIn: '',
  nights: '1',
  guests: '2',
  roomType: 'Forest View Suite',
  notes: '',
}

function InteractiveCard({ className, children }: { className?: string; children: ReactNode }) {
  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100

    const rotateY = (x - 50) / 8
    const rotateX = (50 - y) / 8

    target.style.setProperty('--mx', `${x}%`)
    target.style.setProperty('--my', `${y}%`)
    target.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`
  }

  const handleLeave = (event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget
    target.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
  }

  return (
    <article className={`interactive-card ${className ?? ''}`} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {children}
    </article>
  )
}

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return null
}

function BookingEnquiryModal({
  isOpen,
  source,
  onClose,
}: {
  isOpen: boolean
  source: string
  onClose: () => void
}) {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState<EnquiryFormData>(initialEnquiryForm)

  useEffect(() => {
    if (!isOpen) return

    const onEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onEsc)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onEsc)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) {
      setFormData(initialEnquiryForm)
      setIsSubmitted(false)
    }
  }, [isOpen])

  if (!isOpen) return null

  const setField = <K extends keyof EnquiryFormData>(key: K, value: EnquiryFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const message = [
      `New enquiry from ${formData.fullName}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email}`,
      `Check-in: ${formData.checkIn}`,
      `Nights: ${formData.nights}`,
      `Guests: ${formData.guests}`,
      `Room: ${formData.roomType}`,
      `Source: ${source}`,
      `Notes: ${formData.notes || 'N/A'}`,
    ].join('\n')

    window.open(`https://wa.me/919936664571?text=${encodeURIComponent(message)}`, '_blank', 'noreferrer')
    setIsSubmitted(true)
  }

  return (
    <div className="enquiry-overlay" onClick={onClose}>
      <div className="enquiry-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true">
        <button className="enquiry-close" type="button" aria-label="Close enquiry form" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="enquiry-header">
          <p className="eyebrow">Book Your Stay</p>
          <h3>Quick Enquiry</h3>
          <p>
            Share your details and we will assist with room options and best rates. Source: <strong>{source}</strong>
          </p>
        </div>

        {isSubmitted ? (
          <div className="enquiry-success">
            <h4>Thanks, enquiry drafted successfully.</h4>
            <p>Our WhatsApp chat opened in a new tab. Send the pre-filled message and we will get back quickly.</p>
            <Button onClick={onClose}>Close</Button>
          </div>
        ) : (
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input
                required
                type="text"
                value={formData.fullName}
                onChange={(event) => setField('fullName', event.target.value)}
              />
            </label>
            <label>
              Phone Number
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(event) => setField('phone', event.target.value)}
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                value={formData.email}
                onChange={(event) => setField('email', event.target.value)}
              />
            </label>
            <label>
              Check-in Date
              <input
                required
                type="date"
                value={formData.checkIn}
                onChange={(event) => setField('checkIn', event.target.value)}
              />
            </label>
            <label>
              Nights
              <input
                required
                min={1}
                max={30}
                type="number"
                value={formData.nights}
                onChange={(event) => setField('nights', event.target.value)}
              />
            </label>
            <label>
              Guests
              <input
                required
                min={1}
                max={12}
                type="number"
                value={formData.guests}
                onChange={(event) => setField('guests', event.target.value)}
              />
            </label>
            <label>
              Preferred Room
              <select value={formData.roomType} onChange={(event) => setField('roomType', event.target.value)}>
                <option>Forest View Suite</option>
                <option>Family Courtyard Suite</option>
                <option>Long Stay Studio</option>
              </select>
            </label>
            <label className="full-width">
              Extra Notes
              <textarea
                rows={4}
                value={formData.notes}
                onChange={(event) => setField('notes', event.target.value)}
                placeholder="Kids age, meal preference, safari interest, etc."
              />
            </label>

            <div className="enquiry-actions full-width">
              <Button type="submit">Send Enquiry</Button>
              <Button type="button" variant="ghost" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

function useRevealAnimations(pathname: string) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    animate('.hero-kicker, .hero-title, .hero-copy, .hero-actions', {
      y: [28, 0],
      opacity: [0, 1],
      delay: stagger(120),
      ease: 'outExpo',
      duration: 900,
    })

    animate('.hero-visual img', {
      scale: [1.07, 1],
      opacity: [0, 1],
      ease: 'outExpo',
      duration: 1200,
    })

    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    nodes.forEach((node) => {
      node.style.opacity = '0'
      node.style.transform = 'translateY(28px)'
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          animate(entry.target as HTMLElement, {
            y: [28, 0],
            opacity: [0, 1],
            ease: 'outExpo',
            duration: 900,
          })
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.18 },
    )

    nodes.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [pathname])
}

function HomePage({ onBookClick }: { onBookClick: (source: string) => void }) {
  return (
    <>
      <section className="page-hero home-hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="hero-kicker">Atithi Stays | Jim Corbett</p>
            <h1 className="hero-title">A Nature-First Family Stay Crafted For Slow, Meaningful Holidays</h1>
            <p className="hero-copy">
              Cozy suites, homemade meals, and peaceful open spaces near the forest. Built for families, long stays,
              and simple moments together.
            </p>
            <div className="hero-actions">
              <Button onClick={() => onBookClick('Home Hero Book Button')}>Book Your Stay</Button>
              <Button variant="ghost" onClick={() => onBookClick('Home Explore Rooms Button')}>
                Explore Rooms
              </Button>
            </div>
          </div>
          <div className="hero-visual">
            <img src={images.heroView} alt="Nature and lake view near Atithi Stays" loading="eager" />
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Why Families Choose Us</p>
            <h2>Comfort of Home, Calm of Nature</h2>
          </div>
          <div className="intro-grid">
            <InteractiveCard data-reveal>
              <img src={images.heroRoom} alt="Warm room with natural light" loading="lazy" />
              <div className="card-body">
                <h3>Warm, Spacious Rooms</h3>
                <p>Designed for comfort with balcony sit-outs and restful interiors.</p>
              </div>
            </InteractiveCard>
            <InteractiveCard data-reveal>
              <img src={images.foodOne} alt="Home cooked meal at homestay" loading="lazy" />
              <div className="card-body">
                <h3>Homemade Food</h3>
                <p>Fresh local meals prepared with care for kids and adults alike.</p>
              </div>
            </InteractiveCard>
            <InteractiveCard data-reveal>
              <img src={images.family} alt="Family spending quality time" loading="lazy" />
              <div className="card-body">
                <h3>Family-Friendly Setup</h3>
                <p>Open lawns, relaxed pace, and enough space for everyone to unwind.</p>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </section>

      <section className="split-feature">
        <div className="container split-grid">
          <div className="split-image" data-reveal>
            <img src={images.homestayExterior} alt="Homestay exterior surrounded by green space" loading="lazy" />
          </div>
          <div className="split-copy" data-reveal>
            <p className="eyebrow">Designed For Long Stays</p>
            <h2>Your Base For Corbett, Hills, And Family Time</h2>
            <p>
              Stay close to safari routes, hill-town drives, and local spiritual spots while enjoying a peaceful retreat
              each evening. Atithi is made for people who value space, warmth, and nature.
            </p>
            <ul>
              <li>
                <CalendarDays size={18} /> Flexible booking for short and long stays
              </li>
              <li>
                <Users size={18} /> Comfortable for couples, families, and group getaways
              </li>
              <li>
                <Trees size={18} /> Quiet natural setting with easy local access
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

function StaysPage({ onBookClick }: { onBookClick: (source: string) => void }) {
  return (
    <>
      <section className="page-hero stays-hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="hero-kicker">Stay Options</p>
            <h1 className="hero-title">Simple, Modern Suites With A Warm Nature-Inspired Feel</h1>
            <p className="hero-copy">Every room is built to balance relaxation, privacy, and practical comfort.</p>
            <div className="hero-actions">
              <Button onClick={() => onBookClick('Stays Check Availability Button')}>Check Availability</Button>
            </div>
          </div>
          <div className="hero-visual">
            <img src={images.suiteOne} alt="Suite at Atithi Stays" loading="eager" />
          </div>
        </div>
      </section>

      <section className="stays-list">
        <div className="container cards-grid three-col">
          {stays.map((stay) => (
            <InteractiveCard key={stay.title} data-reveal>
              <img src={stay.image} alt={stay.title} loading="lazy" />
              <div className="card-body">
                <p className="mini">{stay.guests}</p>
                <h3>{stay.title}</h3>
                <p>{stay.copy}</p>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </section>

      <section className="amenities">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Amenities</p>
            <h2>Everything Needed For A Comfortable Family Stay</h2>
          </div>
          <div className="amenity-grid">
            <div className="amenity" data-reveal>
              <BedDouble size={20} /> Premium bedding and spacious layouts
            </div>
            <div className="amenity" data-reveal>
              <Sparkles size={20} /> Daily housekeeping and clean common spaces
            </div>
            <div className="amenity" data-reveal>
              <Compass size={20} /> Local sightseeing and safari guidance
            </div>
            <div className="amenity" data-reveal>
              <Heart size={20} /> Home-style hospitality with personal assistance
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function ExperiencesPage() {
  return (
    <>
      <section className="page-hero experiences-hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="hero-kicker">Experiences Around Atithi</p>
            <h1 className="hero-title">Wildlife, Lakes, Temples, And Mountain Roads</h1>
            <p className="hero-copy">Plan easy day trips from Atithi Stays and return to a calm evening retreat.</p>
          </div>
          <div className="hero-visual">
            <img src={images.corbettNature} alt="Forest nature near Jim Corbett" loading="eager" />
          </div>
        </div>
      </section>

      <section className="places">
        <div className="container cards-grid two-col">
          {nearbyPlaces.map((place) => (
            <InteractiveCard key={place.title} className="place-card" data-reveal>
              <img src={place.image} alt={place.title} loading="lazy" />
              <div className="card-body">
                <p className="mini">{place.location}</p>
                <h3>{place.title}</h3>
                <p>{place.summary}</p>
                <p className="best-for">Best for: {place.bestFor}</p>
                <a href={place.link} target="_blank" rel="noreferrer" className="inline-link">
                  Official info <ExternalLink size={15} />
                </a>
              </div>
            </InteractiveCard>
          ))}
        </div>
      </section>

      <section className="food-strip">
        <div className="container food-grid">
          <div data-reveal>
            <p className="eyebrow">Local Taste</p>
            <h2>Meals That Feel Personal, Not Commercial</h2>
            <p>
              Enjoy regional flavors, comforting staples, and balanced meal options suitable for families and longer
              stays.
            </p>
          </div>
          <div className="food-images" data-reveal>
            <img src={images.foodOne} alt="Traditional Indian meal platter" loading="lazy" />
            <img src={images.foodTwo} alt="Indian thali with multiple dishes" loading="lazy" />
          </div>
        </div>
      </section>
    </>
  )
}

function GalleryPage() {
  return (
    <>
      <section className="page-hero gallery-hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="hero-kicker">Gallery</p>
            <h1 className="hero-title">Moments From Rooms, Courtyard, Food, And Nearby Nature</h1>
            <p className="hero-copy">A quick visual feel of the Atithi experience.</p>
          </div>
          <div className="hero-visual">
            <img src={images.mountainStay} alt="Mountain stay ambiance" loading="eager" />
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container masonry-grid">
          {gallery.map((item) => (
            <figure key={item.title} className="masonry-item" data-reveal>
              <img src={item.image} alt={item.title} loading="lazy" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="social-section">
        <div className="container social-grid">
          <div className="social-card" data-reveal>
            <h3>Instagram</h3>
            <p>Instagram posts can be embedded directly once you share the post URLs.</p>
            <a href="https://instagram.com/atithistays" target="_blank" rel="noreferrer" className="inline-link">
              Visit @atithistays <ExternalLink size={15} />
            </a>
          </div>
          <div className="social-card" data-reveal>
            <h3>Google Reviews</h3>
            <p>We can pull live ratings and reviews using Google Places API through a secure backend.</p>
            <a href="https://maps.app.goo.gl/wtcZ7kjXXiWrQV1u5" target="_blank" rel="noreferrer" className="inline-link">
              Read reviews <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function ContactPage({ onBookClick }: { onBookClick: (source: string) => void }) {
  return (
    <>
      <section className="page-hero contact-hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="hero-kicker">Contact</p>
            <h1 className="hero-title">Plan Your Family Stay At Atithi</h1>
            <p className="hero-copy">Reach out for room availability, long stay pricing, and local itinerary support.</p>
            <div className="hero-actions">
              <Button onClick={() => onBookClick('Contact Hero CTA Button')}>Book / Enquire</Button>
            </div>
          </div>
          <div className="hero-visual">
            <img src={images.homestayExterior} alt="Atithi Stays property view" loading="eager" />
          </div>
        </div>
      </section>

      <section className="contact-content">
        <div className="container contact-layout">
          <div className="contact-cards" data-reveal>
            <a href="tel:+919936664571" className="contact-pill">
              <Phone size={18} /> +91 99366 64571
            </a>
            <a href="mailto:atithistays1@gmail.com" className="contact-pill">
              <Mail size={18} /> atithistays1@gmail.com
            </a>
            <a href="https://wa.me/919936664571" target="_blank" rel="noreferrer" className="contact-pill">
              <MessageCircle size={18} /> WhatsApp Chat
            </a>
            <a href="https://maps.app.goo.gl/wtcZ7kjXXiWrQV1u5" target="_blank" rel="noreferrer" className="contact-pill">
              <MapPin size={18} /> Open On Google Maps
            </a>
          </div>

          <div className="faq-block" data-reveal>
            <h3>Frequently Asked Questions</h3>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-copy" data-reveal>
          <p className="eyebrow">Atithi Stays</p>
          <h3>Calm Stays Near Corbett, Built For Family Time</h3>
          <p>
            Modern comfort, nature-focused surroundings, and warm hosting for meaningful travel.
          </p>
          <a href="https://maps.app.goo.gl/wtcZ7kjXXiWrQV1u5" target="_blank" rel="noreferrer" className="inline-link">
            Open map location <ChevronRight size={15} />
          </a>
        </div>
        <div className="footer-map" data-reveal>
          <iframe
            src={mapEmbedUrl}
            width="600"
            height="450"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            title="Atithi Stays Google map"
          />
        </div>
      </div>
      <p className="copyright">Atithi Stays | Nature, comfort, and family memories.</p>
    </footer>
  )
}

function App() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false)
  const [enquirySource, setEnquirySource] = useState('Website')

  useRevealAnimations(location.pathname)

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const openEnquiry = (source: string) => {
    setEnquirySource(source)
    setIsEnquiryOpen(true)
  }

  return (
    <div className="app-shell">
      <ScrollToTop />

      <header className="site-header">
        <div className="container header-inner">
          <NavLink to="/" className="brand">
            <Mountain size={18} />
            <span>Atithi Stays</span>
          </NavLink>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            className="mobile-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            type="button"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileOpen ? (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className="mobile-item">
                {item.label}
              </NavLink>
            ))}
          </nav>
        ) : null}
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage onBookClick={openEnquiry} />} />
          <Route path="/stays" element={<StaysPage onBookClick={openEnquiry} />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage onBookClick={openEnquiry} />} />
        </Routes>
      </main>

      <BookingEnquiryModal
        isOpen={isEnquiryOpen}
        source={enquirySource}
        onClose={() => setIsEnquiryOpen(false)}
      />

      <Footer />
    </div>
  )
}

export default App
