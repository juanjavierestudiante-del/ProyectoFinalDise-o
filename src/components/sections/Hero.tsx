import type { CSSProperties } from 'react'
import { cover } from '../../data/project'
import { food } from '../../data/media'

export function Hero() {
  return (
    <section
      id="caratula"
      className="hero grain"
      aria-labelledby="hero-title"
      style={{ '--hero-position': food.hero.position } as CSSProperties}
    >
      <div className="hero-media">
        <img
          src={food.hero.src}
          srcSet={food.hero.srcSet}
          sizes="(min-width: 1200px) 1400px, 100vw"
          alt={food.hero.alt}
          width={1600}
          height={2400}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-top">
          <div className="hero-institution">
            <img src="/brand/umsa-logo.png" alt="Escudo de la Universidad Mayor de San Andrés" width={54} height={54} />
            <p>
              <strong>{cover.university}</strong>
              <br />
              {cover.faculty}
              <br />
              {cover.career}
            </p>
          </div>
          <div className="hero-mark">
            Análisis y Diseño de Sistemas
            <span>Gestión {cover.year}</span>
          </div>
        </div>

        <div className="hero-main">
          <p className="hero-kicker">Proyecto universitario · {cover.subject}</p>
          <h1 id="hero-title" className="display-lg hero-title">
            Sistema Web de Gestión
            <br />
            de <em>Pedidos y Reservas</em>
          </h1>
          <p className="hero-subtitle">
            {cover.subtitle}. {cover.tagline}
          </p>

          <dl className="hero-meta">
            <div>
              <dt>Materia</dt>
              <dd>{cover.subject}</dd>
            </div>
            <div>
              <dt>Docente</dt>
              <dd>{cover.teacher}</dd>
            </div>
            <div>
              <dt>Gestión</dt>
              <dd>{cover.year}</dd>
            </div>
            <div>
              <dt>Sede</dt>
              <dd>{cover.address}</dd>
            </div>
          </dl>
        </div>

        <div className="hero-bottom">
          <div className="hero-members" aria-label="Integrantes del proyecto">
            {cover.members.map((member) => (
              <span key={member}>{member}</span>
            ))}
          </div>
          <span className="hero-scroll">
            <i aria-hidden="true" /> Desliza para entrar
          </span>
        </div>
      </div>
    </section>
  )
}
