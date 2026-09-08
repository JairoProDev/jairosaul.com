import Link from 'next/link';
import {
  Code,
  Lightbulb,
  BookOpen,
  MessageCircle,
  ExternalLink,
  Brain,
  Zap,
  Globe,
  Boxes,
  Rocket,
} from 'lucide-react';
import { Navigation } from '@/components/layout/Navigation';
import NeuralParticles from '@/components/ui/NeuralParticles';
import { DNAHelix, Minibrain } from '@/components/ui/NeuralCircuits';
import ProfileImage from '@/components/ui/ProfileImage';
import NeuralBackground from '@/components/ui/NeuralBackground';
import ThemedButton from '@/components/ui/ThemedButton';
import ThemedCard from '@/components/ui/ThemedCard';
import { FeaturedProjectsMiniList, FeaturedProjectsSection } from '@/components/projects/FeaturedProjects';
import { getShowcaseProjects } from '@/lib/projects';

export default function HomePage() {
  const showcaseCount = getShowcaseProjects().length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cortex-900 via-cortex-800 to-cortex-900 relative overflow-hidden">
      <NeuralBackground theme="hybrid" intensity="medium" />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-500/5 via-transparent to-emerald-500/5" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.08) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.08) 0%, transparent 50%)`,
        }}
      />

      <NeuralParticles />
      <Navigation />

      {/* Hero */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <DNAHelix className="absolute top-10 right-10 opacity-50 hover:opacity-90 transition-opacity duration-300 hidden md:block" />
            <Minibrain className="absolute top-20 left-10 opacity-40 hover:opacity-80 transition-opacity duration-300 hidden md:block" />

            <div className="relative bg-gradient-to-br from-slate-800/20 via-slate-700/10 to-slate-600/20 backdrop-blur-xl border border-slate-500/20 rounded-3xl p-8 lg:py-10 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-3xl pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-tl from-emerald-500/10 via-transparent to-acetylcholine-500/10 rounded-3xl pointer-events-none" />

              <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div className="flex justify-center lg:justify-start">
                  <div className="relative">
                    <div className="absolute inset-0 scale-150 pointer-events-none" aria-hidden>
                      <svg width="200" height="200" viewBox="0 0 200 200" className="opacity-30">
                        <defs>
                          <radialGradient id="neuralGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                            <stop offset="50%" stopColor="#10b981" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="transparent" />
                          </radialGradient>
                        </defs>
                        <circle cx="100" cy="100" r="80" fill="url(#neuralGlow)" className="animate-pulse" />
                      </svg>
                    </div>

                    <div className="relative w-64 h-64 lg:w-80 lg:h-80 flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-br from-slate-400 via-slate-300 to-slate-500 rounded-full p-1 shadow-2xl">
                        <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-full p-1">
                          <ProfileImage
                            alt="Jairo Saul Salas Quiñones"
                            className="w-full h-full object-cover rounded-full shadow-inner"
                          />
                        </div>
                      </div>
                      <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-br from-acetylcholine-400 to-acetylcholine-600 rounded-full animate-pulse shadow-lg" />
                      <div
                        className="absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full animate-pulse shadow-lg"
                        style={{ animationDelay: '1s' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="text-center lg:text-left space-y-6">
                  <div>
                    <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                      <span className="bg-gradient-to-r from-acetylcholine-400 to-emerald-400 bg-clip-text text-transparent">
                        Ing.
                      </span>{' '}
                      <span className="bg-gradient-to-br from-white via-slate-200 to-slate-300 bg-clip-text text-transparent">
                        Jairo Saul Salas Quiñones
                      </span>
                    </h1>

                    <p className="text-base md:text-lg text-slate-300 mb-3 max-w-xl mx-auto lg:mx-0">
                      Technical founder from <span className="text-emerald-400 font-medium">LATAM</span>, building for
                      the world — ADIS, Vectorify, and systems that compound.
                    </p>

                    <div className="text-base md:text-lg leading-relaxed space-y-2">
                      <div className="flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-1">
                        <span className="bg-gradient-to-r from-acetylcholine-400 to-acetylcholine-500 bg-clip-text text-transparent font-semibold">
                          Startup Technical Founder
                        </span>
                        <span className="bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent font-semibold">
                          Business Developer
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-1">
                        <span className="bg-gradient-to-r from-slate-200 to-white bg-clip-text text-transparent font-medium">
                          FullStack Software Engineer
                        </span>
                        <span className="bg-gradient-to-r from-acetylcholine-400 to-emerald-400 bg-clip-text text-transparent font-semibold">
                          Scientific Content Creator
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <ThemedButton href="/projects" variant="neural" size="lg" icon={<Code className="h-5 w-5" />}>
                      Ver Proyectos
                    </ThemedButton>
                    <ThemedButton href="/sobre-mi" variant="genetic" size="lg" icon={<Rocket className="h-5 w-5" />}>
                      Sobre mí
                    </ThemedButton>
                  </div>

                  <div className="flex space-x-4 justify-center lg:justify-start pt-2">
                    {[
                      {
                        href: 'https://www.linkedin.com/in/jairosaulprodev/',
                        label: 'LinkedIn',
                        icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
                      },
                      {
                        href: 'https://github.com/JairoProDev',
                        label: 'GitHub',
                        icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
                      },
                      {
                        href: 'https://x.com/jairoprodev',
                        label: 'X',
                        icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
                      },
                      {
                        href: 'https://www.youtube.com/@jairosaulprodev',
                        label: 'YouTube',
                        icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
                      },
                      {
                        href: 'https://www.instagram.com/jairosaulprodev/',
                        label: 'Instagram',
                        icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
                      },
                    ].map((social) => (
                      <a
                        key={social.href}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="p-3 bg-gradient-to-br from-slate-700/50 to-slate-800/50 hover:from-slate-600/60 hover:to-slate-700/60 backdrop-blur-sm border border-slate-600/30 hover:border-slate-400/50 rounded-full transition-all duration-300 group shadow-lg hover:shadow-xl"
                      >
                        <svg
                          className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden
                        >
                          <path d={social.icon} />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Building now */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 relative z-10" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 320px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">Building now</h2>
            <p className="text-cortex-200 max-w-2xl mx-auto text-sm md:text-base">
              Productos activos — red profesional LATAM y un PDE para fundadores.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://adis.lat"
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-slate-500/20 bg-gradient-to-br from-slate-800/40 to-slate-700/20 p-6 hover:border-acetylcholine-500/50 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <Globe className="h-5 w-5 text-acetylcholine-400" />
                <h3 className="font-serif text-xl font-bold text-white group-hover:text-acetylcholine-300">ADIS</h3>
              </div>
              <p className="text-sm text-slate-300 mb-3">
                Red profesional pública LATAM — perfiles, discovery y Conectadis live.
              </p>
              <span className="text-acetylcholine-400 text-sm inline-flex items-center">
                adis.lat <ExternalLink className="w-3 h-3 ml-1" />
              </span>
            </a>
            <Link
              href="/projects"
              className="group block rounded-2xl border border-slate-500/20 bg-gradient-to-br from-slate-800/40 to-slate-700/20 p-6 hover:border-emerald-500/50 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <Rocket className="h-5 w-5 text-emerald-400" />
                <h3 className="font-serif text-xl font-bold text-white group-hover:text-emerald-300">Vectorify</h3>
              </div>
              <p className="text-sm text-slate-300 mb-3">
                Project Development Environment — estrategia, ejecución e IA en un solo workspace.
              </p>
              <span className="text-emerald-400 text-sm inline-flex items-center">
                Ver en proyectos <ExternalLink className="w-3 h-3 ml-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Filosofía compacta — sin WebGL en home */}
      <section className="py-12 px-4 sm:px-6 lg:px-8" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 480px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <ThemedCard
              variant="neural"
              icon={<Code className="w-5 h-5" />}
              title="Proyectos Activos"
              description="Startups y aplicaciones en desarrollo"
              className="fade-in"
            >
              <FeaturedProjectsMiniList />
            </ThemedCard>

            <ThemedCard
              variant="genetic"
              icon={<Zap className="w-5 h-5" />}
              title="Sistema de Pensamiento"
              description="Filosofía para excelencia personal y profesional"
              className="fade-in"
            >
              <div className="space-y-1 text-cortex-200">
                <p className="text-xs">
                  <span className="text-emerald-400 font-medium">ProDev</span> — Excelencia
                </p>
                <p className="text-xs">
                  <span className="text-acetylcholine-400 font-medium">GrowHack</span> — Superación
                </p>
                <p className="text-xs">
                  <span className="text-cyber-400 font-medium">Antifragilidad</span> — Resiliencia
                </p>
              </div>
            </ThemedCard>

            <ThemedCard
              variant="robotic"
              icon={<Brain className="w-5 h-5" />}
              title="Estudio 3D"
              description="Experiencias inmersivas fuera del home"
              className="fade-in"
            >
              <div className="space-y-2 text-cortex-200 text-xs">
                <Link href="/cortex" className="block text-cyber-400 hover:text-cyber-300">
                  Brain 3D →
                </Link>
                <Link href="/workspace-3d" className="block text-acetylcholine-400 hover:text-acetylcholine-300">
                  Workspaces 3D →
                </Link>
              </div>
            </ThemedCard>

            <ThemedCard
              variant="hybrid"
              icon={<Globe className="w-5 h-5" />}
              title="Impacto Global"
              description="LATAM → World"
              className="fade-in"
            >
              <div className="space-y-1 text-cortex-200 text-xs">
                <p>
                  <span className="text-purple-400 font-medium">Innovación</span> — Tecnología
                </p>
                <p>
                  <span className="text-pink-400 font-medium">Educación</span> — Futuro
                </p>
                <p>
                  <span className="text-indigo-400 font-medium">Comunidad</span> — Crecimiento
                </p>
              </div>
            </ThemedCard>
          </div>
        </div>
      </section>

      {/* Qué encontrar */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 520px' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 fade-in">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">¿Qué puedes encontrar aquí?</h2>
            <p className="text-base md:text-lg text-cortex-200 max-w-3xl mx-auto">
              Proyectos, filosofía y experiencias — sin cargar 3D pesado en la portada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group fade-in bg-cortex-800/30 backdrop-blur-sm border border-cortex-700 rounded-xl p-6 hover:border-acetylcholine-500 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-acetylcholine-500 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Proyectos</h3>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                    {showcaseCount} en vitrina
                  </span>
                </div>
              </div>
              <p className="text-cortex-300 text-sm mb-4">ADIS, Vectorify y más productos en desarrollo.</p>
              <Link href="/projects" className="text-acetylcholine-400 text-sm hover:text-acetylcholine-300 flex items-center">
                Ver proyectos <ExternalLink className="w-3 h-3 ml-1" />
              </Link>
            </div>

            <div className="group fade-in bg-cortex-800/30 backdrop-blur-sm border border-cortex-700 rounded-xl p-6 hover:border-emerald-500 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Pensamiento</h3>
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">Filosofía</span>
                </div>
              </div>
              <p className="text-cortex-300 text-sm mb-4">Manifiestos ProDev y GrowHack.</p>
              <Link href="/manifiesto" className="text-emerald-400 text-sm hover:text-emerald-300 flex items-center">
                Leer manifiestos <ExternalLink className="w-3 h-3 ml-1" />
              </Link>
            </div>

            <div className="group fade-in bg-cortex-800/30 backdrop-blur-sm border border-cortex-700 rounded-xl p-6 hover:border-cyber-500 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-cyber-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Brain 3D</h3>
                  <span className="px-2 py-1 bg-cyber-500/20 text-cyber-400 text-xs rounded-full">Interactivo</span>
                </div>
              </div>
              <p className="text-cortex-300 text-sm mb-4">Cerebro interactivo y conexiones neuronales.</p>
              <Link href="/cortex" className="text-cyber-400 text-sm hover:text-cyber-300 flex items-center">
                Explorar Brain 3D <ExternalLink className="w-3 h-3 ml-1" />
              </Link>
            </div>

            <div className="group fade-in bg-cortex-800/30 backdrop-blur-sm border border-cortex-700 rounded-xl p-6 hover:border-purple-500 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                  <Boxes className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Workspaces 3D</h3>
                  <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">Founder · Coder · Lab</span>
                </div>
              </div>
              <p className="text-cortex-300 text-sm mb-4">
                Cuatro salas inmersivas — ahora en su propia experiencia a pantalla completa.
              </p>
              <Link href="/workspace-3d" className="text-purple-400 text-sm hover:text-purple-300 flex items-center">
                Abrir Workspace 3D <ExternalLink className="w-3 h-3 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 640px' }}>
        <FeaturedProjectsSection />
      </div>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900/50 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <div className="bg-gradient-to-br from-slate-800/30 to-slate-700/20 backdrop-blur-xl border border-slate-500/20 rounded-3xl p-12 shadow-2xl fade-in">
            <h2 className="font-serif text-3xl md:text-4xl font-bold bg-gradient-to-br from-white to-slate-300 bg-clip-text text-transparent mb-6">
              ¿Listo para construir juntos?
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Si aspiras a la excelencia y quieres crear productos que importen — desde LATAM hacia el mundo — hablemos.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/contacto"
                className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-acetylcholine-500 via-emerald-500 to-cyber-500 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
              >
                <MessageCircle className="mr-3 h-6 w-6 relative z-10" />
                <span className="relative z-10">Contactar</span>
              </Link>

              <Link
                href="/manifiesto"
                className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-slate-700 to-slate-600 text-white rounded-xl font-semibold border border-slate-500/50 hover:border-slate-400/70 transition-all duration-300 transform hover:scale-105"
              >
                <BookOpen className="mr-3 h-6 w-6" />
                <span>Leer Manifiestos</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
