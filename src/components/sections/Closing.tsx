import { ArrowUpRight, ExternalLink, Play } from 'lucide-react'
import { useState } from 'react'
import { SYSTEM_URL, VIDEO_URL } from '../../config'
import { food, systemPreview } from '../../data/media'
import { systemRoles } from '../../data/project'
import { Dialog } from '../ui/Dialog'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

function videoEmbed(url: string): { type: 'iframe' | 'video'; src: string } {
  const youtube = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/,
  )
  if (youtube) {
    return { type: 'iframe', src: `https://www.youtube.com/embed/${youtube[1]}` }
  }
  const vimeo = url.match(/vimeo\.com\/(\d+)/)
  if (vimeo) {
    return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}` }
  }
  return { type: 'video', src: url }
}

export function Closing() {
  const [videoOpen, setVideoOpen] = useState(false)
  const hasVideo = Boolean(VIDEO_URL.trim())
  const embed = hasVideo ? videoEmbed(VIDEO_URL) : null

  return (
    <section id="cierre" className="section section-dark">
      <div className="container">
        <SectionHeader
          index="06"
          eyebrow="06 · Cierre"
          title={
            <>
              El sistema, la demostración
              <br />
              y el <em>siguiente paso.</em>
            </>
          }
          lede="Un proyecto académico se vuelve real cuando se puede abrir, usar y discutir. Aquí están las dos piezas que cierran la presentación: la demostración en video y el sistema web publicado."
        />

        <div className="closing-grid">
          <Reveal className="closing-card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Video de presentación</p>
                <h3 className="mt-3">La demostración.</h3>
              </div>
              <span className="badge badge-gold">06A</span>
            </div>
            <p>
              Recorrido guiado por el portal del cliente, la reserva, la comanda de
              cocina, el cobro y los reportes. El enlace se configura en una sola
              variable para reemplazarlo sin tocar los componentes.
            </p>

            <div className="video-poster">
              <img
                src={food.chef.src}
                srcSet={food.chef.srcSet}
                sizes="(min-width: 900px) 560px, 100vw"
                alt={food.chef.alt}
                width={900}
                height={600}
                loading="lazy"
                decoding="async"
              />
              <button
                type="button"
                className="video-play"
                onClick={() => setVideoOpen(true)}
                aria-label={hasVideo ? 'Reproducir video de presentación' : 'Ver estado del video'}
              >
                <span>
                  <Play size={24} fill="currentColor" />
                </span>
              </button>
              <span className="video-status">
                {hasVideo ? 'Video disponible' : 'Video · próximamente'}
              </span>
            </div>

            <div className="closing-actions">
              <button type="button" className="btn btn-paper" onClick={() => setVideoOpen(true)}>
                {hasVideo ? 'Reproducir video' : 'Ver estado del video'}
              </button>
              <code className="self-center font-mono text-[9px] text-[var(--muted-light)]">
                VIDEO_URL · src/config.ts
              </code>
            </div>
          </Reveal>

          <Reveal delay={100} className="closing-card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Sistema en vivo</p>
                <h3 className="mt-3">El producto.</h3>
              </div>
              <span className="badge badge-gold">06B</span>
            </div>
            <p>
              Portal de Popular Cocina Boliviana: carta, acceso del personal y
              paneles por rol. Implementado con React, Vite, Supabase y Render.
            </p>

            <div className="system-preview">
              <div className="browser-bar">
                <i />
                <i />
                <i />
                <span>popular-vite.onrender.com</span>
              </div>
              <span className="system-status">
                <i /> En línea
              </span>
              <img
                src={systemPreview.src}
                srcSet={systemPreview.srcSet}
                sizes="(min-width: 900px) 560px, 100vw"
                alt={systemPreview.alt}
                width={1440}
                height={900}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="role-list">
              {systemRoles.map((role) => (
                <div key={role.role}>
                  <strong>{role.role}</strong>
                  <span>{role.detail}</span>
                </div>
              ))}
            </div>

            <div className="closing-actions">
              <a className="btn btn-paper" href={SYSTEM_URL} target="_blank" rel="noreferrer">
                Abrir sistema en vivo <ExternalLink size={14} />
              </a>
              <a
                className="btn btn-outline"
                href={SYSTEM_URL}
                target="_blank"
                rel="noreferrer"
              >
                Ver portal <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <Dialog
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title={hasVideo ? 'Video de presentación' : 'Video de presentación · próximamente'}
        subtitle={hasVideo ? 'Demostración del sistema' : 'Pendiente de publicación'}
        size={hasVideo ? 'wide' : 'default'}
        className={hasVideo ? 'max-w-5xl' : ''}
      >
        {hasVideo && embed ? (
          embed.type === 'iframe' ? (
            <div className="aspect-video w-full overflow-hidden border border-[var(--line)] bg-black">
              <iframe
                src={embed.src}
                title="Video de presentación del proyecto"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <video controls className="w-full border border-[var(--line)]" src={embed.src}>
              Tu navegador no soporta video HTML5.
            </video>
          )
        ) : (
          <div className="border border-dashed border-[var(--line-strong)] p-8 text-center">
            <Play size={28} className="mx-auto text-[var(--terracotta-ink)]" />
            <p className="mt-4 font-display text-[1.7rem]">
              El video aún no está publicado.
            </p>
            <p className="mx-auto mt-3 max-w-md text-[13px] leading-relaxed text-[var(--muted)]">
              La tarjeta ya está preparada. Cuando tengas el enlace de YouTube,
              Vimeo o un MP4, edita <code>VIDEO_URL</code> en{' '}
              <code>src/config.ts</code> y el reproductor se activará sin cambios
              adicionales.
            </p>
          </div>
        )}
      </Dialog>
    </section>
  )
}
