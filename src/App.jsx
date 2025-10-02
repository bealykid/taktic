import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Mail, Play, ExternalLink } from 'lucide-react'
import './App.css'
import heroBgCropped from './assets/hero-bg-cropped.png'
import featuredWorkBgNew from './assets/featured-work-bg-new.png'
import steveBealPhoto from './assets/steve-beal.jpg'
import mannyFernandezPhoto from './assets/manny-fernandez.jpg'
import zacharyTaubPhoto from './assets/zachary-taub.jpg'

function App() {
  const [videoModal, setVideoModal] = useState(null)

  const openVideoModal = (videoId) => {
    setVideoModal(videoId)
  }

  const closeVideoModal = () => {
    setVideoModal(null)
  }

  const featuredProjects = [
    {
      id: 1,
      vimeoId: '1092519595',
      title: 'Revolutionary Virtual Production',
      client: 'BODYARMOR x ANITTA',
      description: '100+ branded assets delivered in a single 5-hour shoot. We combined cutting-edge LED wall technology with real-time content creation to launch BODYARMOR\'s Latin America campaign at a fraction of traditional production costs.',
      metrics: '100+ assets | 5-hour shoot day | 10x cost efficiency',
      thumbnail: `https://vumbnail.com/1092519595.jpg`
    },
    {
      id: 2,
      vimeoId: '1092631421',
      title: 'Hybrid Live Experience',
      client: 'GREY GOOSE "IN BLOOM"',
      description: 'Transformed a product launch into a multi-sensory cultural event featuring Kehlani and SZA at NYC\'s Pier 17. We pioneered immersive AR elements visible only on livestream — including CGI geese over the NYC skyline — while creating a nature-inspired wonderland for thousands of fans.',
      metrics: '77M impressions | 47M views | 10.5M live viewers',
      thumbnail: `https://vumbnail.com/1092631421.jpg`
    },
    {
      id: 3,
      vimeoId: '1092634742',
      title: 'Global Facility Launch',
      client: 'NEW BALANCE x JACK HARLOW',
      description: 'Unveiled New Balance\'s state-of-the-art multi-sport facility through an exclusive Jack Harlow performance. We merged sports, music, and culture into a hybrid live+streaming event that reached millions worldwide.',
      metrics: '22.8M impressions | 18.3M views | 10M watch minutes',
      thumbnail: `https://vumbnail.com/1092634742.jpg`
    },
    {
      id: 4,
      vimeoId: '1092532295',
      title: 'Integrated Content Strategy',
      client: 'CBS FIRE COUNTRY',
      description: 'During the writers\' strike, we kept CBS\'s hit show top-of-mind by producing intimate performances from the show\'s country artists in Nashville woods. Shot entirely off-grid with custom power infrastructure, we created cross-platform content that seamlessly integrated into YouTube premiere replays.',
      metrics: 'Zero production downtime | Cross-platform reach | Strike-proof content',
      thumbnail: `https://vumbnail.com/1092532295.jpg`
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-yellow-400">TakTic</div>
          <div className="hidden md:flex space-x-8">
            <button className="text-white/70 hover:text-white transition-colors">Services</button>
            <button className="text-white/70 hover:text-white transition-colors">About</button>
            <button className="text-white/70 hover:text-white transition-colors">Contact</button>
          </div>
          <Button className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold px-6 py-2 rounded-full">
            Let's Talk
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{ backgroundImage: `url(${heroBgCropped})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          <div className="text-6xl md:text-8xl font-bold text-yellow-400 mb-8">TakTic</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Creative Studio.
            <br />
            <span className="text-yellow-400">AI-Accelerated.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-3xl mx-auto">
            Cinema-grade content at social speed
          </p>
          <p className="text-lg text-white/60 mb-12 max-w-4xl mx-auto">
            We combine enterprise-grade creative with AI-powered production to deliver content that performs - faster, smarter, and at scale.
          </p>
          <Button 
            onClick={() => openVideoModal('main-reel')}
            className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold px-8 py-4 rounded-full text-lg flex items-center gap-2 mx-auto"
          >
            <Play className="w-5 h-5" />
            Watch the Reel
          </Button>
        </div>
      </section>

      {/* Our Secret Sauce */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-yellow-400">Our Secret Sauce</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 p-8 rounded-2xl border border-white/10 hover:border-yellow-400/30 transition-all duration-300">
              <div className="w-16 h-16 bg-yellow-400/20 rounded-xl flex items-center justify-center mb-6">
                <div className="text-yellow-400 text-2xl">⚡</div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">AI-Accelerated Production</h3>
              <p className="text-white/70 leading-relaxed">
                Cinema-quality output at social speed. We leverage cutting-edge AI to deliver in days what used to take weeks, without compromising on quality or brand integrity.
              </p>
            </div>
            <div className="bg-gray-800/50 p-8 rounded-2xl border border-white/10 hover:border-yellow-400/30 transition-all duration-300">
              <div className="w-16 h-16 bg-yellow-400/20 rounded-xl flex items-center justify-center mb-6">
                <div className="text-yellow-400 text-2xl">🎯</div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Platform-Native Approach</h3>
              <p className="text-white/70 leading-relaxed">
                Built for TikTok, YouTube, Instagram — not retrofitted broadcast. Every pixel optimized for engagement, every frame crafted for the platform it lives on.
              </p>
            </div>
            <div className="bg-gray-800/50 p-8 rounded-2xl border border-white/10 hover:border-yellow-400/30 transition-all duration-300">
              <div className="w-16 h-16 bg-yellow-400/20 rounded-xl flex items-center justify-center mb-6">
                <div className="text-yellow-400 text-2xl">🔥</div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">Creator-Speed Excellence</h3>
              <p className="text-white/70 leading-relaxed">
                Fortune 500 polish, startup hustle. We move fast without sacrificing quality or brand integrity, delivering enterprise-grade results at startup speed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-yellow-400">What We Do</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-900/50 p-6 rounded-xl border border-white/10 hover:border-yellow-400/30 transition-all duration-300">
              <h3 className="text-xl font-bold mb-3 text-yellow-400">Branded Content</h3>
              <p className="text-white/60 text-sm">Campaigns, sizzles, and originals that captivate</p>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-xl border border-white/10 hover:border-yellow-400/30 transition-all duration-300">
              <h3 className="text-xl font-bold mb-3 text-yellow-400">Social-First Creative</h3>
              <p className="text-white/60 text-sm">Native content for TikTok, Instagram, YouTube</p>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-xl border border-white/10 hover:border-yellow-400/30 transition-all duration-300">
              <h3 className="text-xl font-bold mb-3 text-yellow-400">Live + Experiential</h3>
              <p className="text-white/60 text-sm">Real-time capture and activation</p>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-xl border border-white/10 hover:border-yellow-400/30 transition-all duration-300">
              <h3 className="text-xl font-bold mb-3 text-yellow-400">AI-Powered Editing</h3>
              <p className="text-white/60 text-sm">Smart repurposing and optimization at scale</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${featuredWorkBgNew})` }}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-yellow-400">Featured Work</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <div key={project.id} className="bg-gray-900/50 rounded-2xl overflow-hidden border border-white/10 hover:border-yellow-400/30 transition-all duration-300 group">
                <div className="relative aspect-video bg-gray-800 overflow-hidden">
                  <img 
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="absolute inset-0 bg-gray-700 flex items-center justify-center cursor-pointer group-hover:bg-gray-600 transition-colors"
                    style={{ display: 'none' }}
                    onClick={() => openVideoModal(project.vimeoId)}
                  >
                    <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-black ml-1" />
                    </div>
                  </div>
                  <div 
                    className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => openVideoModal(project.vimeoId)}
                  >
                    <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-black ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-yellow-400 font-semibold mb-2 uppercase tracking-wider">
                    {project.client}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {project.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="text-yellow-400 text-sm font-semibold">
                    {project.metrics}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Team */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-yellow-400">The Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-6 rounded-2xl overflow-hidden bg-gray-800">
                <img 
                  src={steveBealPhoto} 
                  alt="Steve Beal" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-yellow-400">Steve Beal</h3>
              <p className="text-white/60 text-sm uppercase tracking-wider mb-4">AI Strategist / Creator Lead</p>
              <p className="text-white/70 leading-relaxed">
                Steve's creative leadership has driven content seen by millions worldwide, blending traditional media expertise with the evolving creator economy. His award-winning work and industry recognition reflect a career-long commitment to visual storytelling at the highest level.
              </p>
            </div>
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-6 rounded-2xl overflow-hidden bg-gray-800">
                <img 
                  src={mannyFernandezPhoto} 
                  alt="Manny Fernández" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-yellow-400">Manny Fernández</h3>
              <p className="text-white/60 text-sm uppercase tracking-wider mb-4">AI Strategist / Executive Producer</p>
              <p className="text-white/70 leading-relaxed">
                Manny brings 25+ years of production expertise to the intersection of creative storytelling and emerging technology. His journey spans major clients like ESPN, Disney, and Verizon, where he's pioneered workflows that became industry standards.
              </p>
            </div>
            <div className="text-center">
              <div className="w-48 h-48 mx-auto mb-6 rounded-2xl overflow-hidden bg-gray-800">
                <img 
                  src={zacharyTaubPhoto} 
                  alt="Zachary Taub" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-yellow-400">Zachary Taub</h3>
              <p className="text-white/60 text-sm uppercase tracking-wider mb-4">Creative Director</p>
              <p className="text-white/70 leading-relaxed">
                Blending artistry with authenticity, each frame captures the essence of movement, emotion, and storytelling in its purest form. With a refined cinematic approach, real moments are transformed into timeless visuals that inspire and resonate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${heroBgCropped})` }}
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">50M+</div>
              <div className="text-white/60 uppercase tracking-wider text-sm">Views Generated</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">10x</div>
              <div className="text-white/60 uppercase tracking-wider text-sm">Faster Delivery</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">3-5x</div>
              <div className="text-white/60 uppercase tracking-wider text-sm">ROI Average</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform duration-300">100+</div>
              <div className="text-white/60 uppercase tracking-wider text-sm">Brands Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-sm font-semibold text-yellow-400 uppercase tracking-wider mb-8">Trusted By</h2>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 text-white/60">
              {['Grey Goose', 'Bacardi', 'CBS', 'New Balance', 'Southwest', 'Anheuser-Busch', 'Boston Celtics', 'Body Armor', 'Norwegian Cruise Line'].map((brand) => (
                <div key={brand} className="text-lg font-semibold hover:text-white transition-colors">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Build What's Next.</h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            Ready to accelerate your creative? Let's discuss how we can help you deliver content that performs.
          </p>
          <Button className="bg-yellow-400 text-black hover:bg-yellow-300 font-semibold px-12 py-6 rounded-full text-lg flex items-center gap-2 mx-auto">
            <Mail className="w-5 h-5" />
            Start a Conversation
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="text-2xl font-bold text-yellow-400">TakTic</div>
          </div>
          <p className="text-white/40 text-sm">© 2025 TakTic. Creative Studio. AI-Accelerated.</p>
        </div>
      </footer>

      {/* Video Modal */}
      {videoModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl aspect-video">
            <button
              onClick={closeVideoModal}
              className="absolute -top-12 right-0 text-white hover:text-yellow-400 text-xl"
            >
              ✕ Close
            </button>
            <iframe
              src={`https://player.vimeo.com/video/${videoModal}?autoplay=1&dnt=1&quality=1080p`}
              className="w-full h-full rounded-lg"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
