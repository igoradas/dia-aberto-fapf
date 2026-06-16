'use client'

import { useState } from 'react'
import { CalendarDays, MapPin, Clock, X, Info, User, Instagram, ZoomIn } from 'lucide-react'

// Event types and colors
const eventTypes = {
  purple: { color: 'bg-purple-500', label: 'Dia do Graduado' },
  orange: { color: 'bg-orange-500', label: 'Workshop' },
  blue: { color: 'bg-blue-500', label: 'Dia Aberto' },
}

// June 2026 calendar data - Only days 17 and 19 have events
const june2026Events = {
  17: [
    { type: 'purple', title: 'Dia do Graduado', time: '8h45 - 12h10', location: 'Comunidade Alumni da FAFP' },
    { type: 'orange', title: 'Workshop: Inteligência Artificial na Arquitectura', time: 'Ver abaixo', location: 'Comunidade Alumni da FAFP' }
  ],
  19: [
    { type: 'blue', title: 'Dia Aberto', time: 'Todo o dia', location: 'Campus da Universidade Eduardo Mondlane' }
  ],
}

// Generate calendar grid for June 2026
const generateCalendarDays = () => {
  // June 2026 starts on Monday (day 1 is Monday)
  const days = []
  const firstDayOffset = 0 // Monday is day 0 in 0-indexed week starting Monday
  const daysInMonth = 30

  // Add empty cells for days before June 1st
  for (let i = 0; i < firstDayOffset; i++) {
    days.push(null)
  }

  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }

  return days
}

// Daily program for June 17, 2026
const dailyProgram = [
  {
    id: 1,
    title: 'Chegada e registo dos participantes',
    responsible: 'Protocolo',
    time: '8h45 – 9h10',
    location: 'Entrada do Auditório'
  },
  {
    id: 2,
    title: 'Notas introdutórias',
    responsible: 'Director da FAPF (Dr. Domingos A. Macucule, Arq)',
    time: '9h10 – 9h15',
    location: 'Auditório Gianni Ferracutti'
  },
  {
    id: 3,
    title: 'Discurso do Director da FAPF',
    subtitle: 'Desafios e Perspectivas da Faculdade',
    responsible: 'Director da FAPF (Dr. Domingos A. Macucule, Arq)',
    time: '9h15 – 9h30',
    location: 'Auditório Gianni Ferracutti'
  },
  {
    id: 4,
    title: 'Materiais e Tecnologias de Construção',
    subtitle: 'Impermeabilização de Superfícies',
    responsible: 'NEUCE',
    time: '9h30 – 10h45',
    location: 'Auditório Gianni Ferracutti',
    hasNeuceImage: true
  },
  {
    id: 5,
    title: 'Workshop: Inteligência Artificial na Arquitectura',
    subtitle: 'Desafios na Prática Profissional',
    responsible: 'Mestre Jaime Gouveia, Arq',
    time: '10h45 – 11h35',
    location: 'Comunidade Alumni da FAFP',
    hasPoster: true
  },
  {
    id: 6,
    title: 'Debate',
    responsible: 'Prof. Artur Simão, Arq',
    time: '11h35 – 11h55',
    location: 'Auditório Gianni Ferracutti'
  },
  {
    id: 7,
    title: 'Considerações finais',
    responsible: 'Prof. Artur Simão, Arq',
    time: '11h55 – 12h10',
    location: 'Auditório Gianni Ferracutti'
  },
  {
    id: 8,
    title: 'Foto de Família',
    subtitle: 'Fim do Workshop',
    responsible: 'Todos',
    time: '12h10',
    location: 'Pátio da Faculdade'
  }
]

export default function Home() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [showDayDetails, setShowDayDetails] = useState(false)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)
  const [lightboxTitle, setLightboxTitle] = useState<string>('')

  const calendarDays = generateCalendarDays()

  const handleDayClick = (day: number | null) => {
    if (day && june2026Events[day]) {
      setSelectedDay(day)
      setShowDayDetails(true)
    }
  }

  const openLightbox = (imageSrc: string, title: string) => {
    setLightboxImage(imageSrc)
    setLightboxTitle(title)
  }

  const closeLightbox = () => {
    setLightboxImage(null)
    setLightboxTitle('')
  }

  return (
    <div className="min-h-screen bg-black relative overflow-x-hidden">
      {/* Background Image with Blur */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("/background.jpg")',
            filter: 'blur(8px)',
            transform: 'scale(1.05)',
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="pt-8 pb-6 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-white/80 text-sm md:text-base font-medium mb-1">Nossa agenda</h2>
                <h1 className="text-white text-5xl md:text-7xl font-bold">Junho</h1>
              </div>
              <div className="text-right">
                <div className="text-white text-2xl md:text-3xl font-bold">FAFP</div>
                <div className="text-white/70 text-xs md:text-sm">UEM - 2026</div>
              </div>
            </div>
          </div>
        </header>

        {/* Calendar Section */}
        <main className="flex-1 px-4 md:px-8 pb-8">
          <div className="max-w-4xl mx-auto">
            {/* Calendar Card with Glassmorphism */}
            <div className="rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl p-6 md:p-8">
              {/* Weekday Headers */}
              <div className="grid grid-cols-7 gap-2 md:gap-4 mb-4">
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, index) => (
                  <div
                    key={index}
                    className="text-center text-white/60 text-sm md:text-base font-medium py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2 md:gap-4">
                {calendarDays.map((day, index) => {
                  const hasEvents = day && june2026Events[day]
                  const isSelected = selectedDay === day

                  return (
                    <div
                      key={index}
                      onClick={() => handleDayClick(day)}
                      className={`
                        aspect-square rounded-xl flex flex-col items-center justify-center cursor-pointer
                        transition-all duration-200 relative overflow-hidden
                        ${hasEvents
                          ? 'bg-white/10 hover:bg-white/20 border border-white/10'
                          : 'bg-transparent'
                        }
                        ${isSelected ? 'bg-white/20 border-2 border-white/30' : ''}
                        ${!day ? 'cursor-default' : ''}
                      `}
                    >
                      {day && (
                        <>
                          <span className="text-white font-bold text-lg md:text-xl z-10">
                            {day}
                          </span>
                          {hasEvents && (
                            <div className="flex gap-1 mt-1 z-10">
                              {june2026Events[day]?.slice(0, 3).map((event, eventIndex) => (
                                <div
                                  key={eventIndex}
                                  className={`w-1.5 h-1.5 rounded-full ${eventTypes[event.type as keyof typeof eventTypes].color}`}
                                />
                              ))}
                              {june2026Events[day] && june2026Events[day].length > 3 && (
                                <span className="text-white/60 text-xs">+</span>
                              )}
                            </div>
                          )}
                          {/* Colored background tint based on first event */}
                          {hasEvents && (
                            <div
                              className={`
                                absolute inset-0 opacity-20
                                ${eventTypes[june2026Events[day]![0].type as keyof typeof eventTypes].color}
                              `}
                            />
                          )}
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="mt-8 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 p-6">
              <h3 className="text-white font-semibold mb-4 text-lg">Esses você já conhece:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(eventTypes).map(([key, type]) => (
                  <div key={key} className="flex items-center gap-3">
                    <div className={`w-12 h-1 rounded-full ${type.color}`} />
                    <span className="text-white/80 text-sm">{type.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Main Poster Section */}
            <div className="mt-8 relative group max-w-2xl mx-auto">
              <div
                onClick={() => openLightbox('/poster-dia-graduado-2.png', 'Poster Dia do Graduado')}
                className="cursor-pointer"
              >
                <img
                  src="/poster-dia-graduado-2.png"
                  alt="Poster Dia do Graduado"
                  className="w-full h-auto rounded-2xl shadow-2xl hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-2xl transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 p-3 rounded-full">
                    <ZoomIn size={32} className="text-black" />
                  </div>
                </div>
              </div>
            </div>

            {/* Daily Agenda Section - 17 June 2026 */}
            <div className="mt-8 rounded-2xl bg-[#1A1A1A] border border-white/10 overflow-hidden">
              <div className="p-6 md:p-8">
                {/* Section Title */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-3 h-3 bg-green-500" />
                  <h3 className="text-white text-2xl md:text-3xl font-bold">Programa do Dia</h3>
                </div>

                {/* Day Block - 17 June 2026 */}
                <div className="flex gap-6">
                  {/* Date Block */}
                  <div className="flex-shrink-0 relative">
                    <div className="bg-blue-500 px-4 py-2 rounded-lg text-center">
                      <span className="text-white font-bold">Qui</span>
                    </div>
                    <div className="mt-3 text-white text-5xl font-bold">17</div>
                    <div className="text-white/60 text-sm mt-1">Junho, 2026</div>

                    {/* Vertical Line */}
                    <div className="absolute left-16 md:left-20 top-32 w-0.5 h-[calc(100%-8rem)] bg-blue-500" />
                  </div>

                  {/* Events List */}
                  <div className="flex-1 space-y-4">
                    {dailyProgram.map((event, index) => (
                      <div
                        key={event.id}
                        className={`
                          relative pl-6 pb-4
                          ${index < dailyProgram.length - 1 ? 'border-b border-white/10' : ''}
                        `}
                      >
                        {event.hasNeuceImage && (
                          <div className="mb-4 relative group">
                            <div
                              onClick={() => openLightbox('/neuce-poster.jpeg', 'NEUCE - Materiais e Tecnologias de Construção')}
                              className="cursor-pointer"
                            >
                              <img
                                src="/neuce-poster.jpeg"
                                alt="NEUCE - Materiais e Tecnologias de Construção"
                                className="w-48 h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition-transform duration-200"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-xl transition-all duration-200 flex items-center justify-center">
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white/90 p-2 rounded-full">
                                  <ZoomIn size={24} className="text-black" />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        {event.hasPoster && (
                          <div className="mb-4 relative group">
                            <div
                              onClick={() => openLightbox('/dia-graduado-poster.png', 'Dia do Graduado Poster')}
                              className="cursor-pointer"
                            >
                              <img
                                src="/dia-graduado-poster.png"
                                alt="Dia do Graduado Poster"
                                className="w-48 h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition-transform duration-200"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-xl transition-all duration-200 flex items-center justify-center">
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white/90 p-2 rounded-full">
                                  <ZoomIn size={24} className="text-black" />
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        <h4 className="text-white text-xl font-semibold mb-1">
                          {event.title}
                        </h4>
                        {event.subtitle && (
                          <p className="text-white/60 text-sm mb-2">{event.subtitle}</p>
                        )}
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-1">
                          <User size={14} />
                          <span>{event.responsible}</span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-2 text-white/60">
                            <Clock size={14} />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-white/60">
                            <MapPin size={14} />
                            <span>{event.location}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="mt-8 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 bg-blue-500/20 p-3 rounded-full">
                  <MapPin className="text-blue-400" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Localização</h4>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Rua da Argélia nr 385 (MUSEU)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-auto py-6 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/60 text-sm text-center md:text-left">
                © 2026 FAFP - Universidade Eduardo Mondlane
              </p>
              <a
                href="https://www.instagram.com/arquitrave_uem?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm"
              >
                <span>+ INFO</span>
                <Instagram size={16} />
                <span>@arquitrave_uem</span>
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Modal for Day Details */}
      {showDayDetails && selectedDay && june2026Events[selectedDay] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setShowDayDetails(false)}
        >
          <div
            className="bg-[#1A1A1A] border border-white/20 rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-white text-3xl font-bold">{selectedDay}</h3>
                <p className="text-white/60">Junho 2026</p>
              </div>
              <button
                onClick={() => setShowDayDetails(false)}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4">
              {june2026Events[selectedDay]?.map((event, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 rounded-full ${eventTypes[event.type as keyof typeof eventTypes].color}`} />
                    <span className="text-white/60 text-xs uppercase">
                      {eventTypes[event.type as keyof typeof eventTypes].label}
                    </span>
                  </div>
                  <h4 className="text-white font-semibold">{event.title}</h4>
                  {event.time && (
                    <div className="flex items-center gap-2 text-white/60 text-sm mt-2">
                      <Clock size={14} />
                      <span>{event.time}</span>
                    </div>
                  )}
                  {event.location && (
                    <div className="flex items-center gap-2 text-white/60 text-sm mt-1">
                      <MapPin size={14} />
                      <span>{event.location}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Image Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm overflow-hidden"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-7xl w-full max-h-screen flex flex-col items-center overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeLightbox}
              className="sticky top-0 right-0 text-white/80 hover:text-white transition-colors z-10 bg-black/50 p-2 rounded-full"
            >
              <X size={32} />
            </button>
            <h3 className="text-white text-xl md:text-2xl font-semibold mb-4 text-center pt-4">
              {lightboxTitle}
            </h3>
            <div className="flex justify-center w-full pb-8">
              <img
                src={lightboxImage}
                alt={lightboxTitle}
                className="max-w-full h-auto object-contain rounded-lg shadow-2xl"
              />
            </div>
            <p className="text-white/60 text-sm mt-4 mb-8 text-center pb-4">
              Clique fora da imagem para fechar
            </p>
          </div>
        </div>
      )}
    </div>
  )
}