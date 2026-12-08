import { lazy, Suspense, type CSSProperties, type ReactNode } from 'react'
import type { Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Dialog } from './Dialog'

const ReactMarkdown = lazy(() => import('react-markdown'))

type DetailModalProps = {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  markdown: string
  sourceUrl?: string
  sourceLabel?: string
  size?: 'default' | 'wide'
  before?: ReactNode
  dedupeTitle?: boolean
  tableMinWidth?: number
  className?: string
}

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/^parte\s+[ivx]+[^a-z0-9]*/, '')
    .replace(/^\d+(\.\d+)*[.\s]*/, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

function stripLeadingTitle(markdown: string, title: string) {
  const match = markdown.match(/^(#{1,6})\s+([^\n]+)\n+/)
  if (!match) return markdown
  const heading = normalize(match[2])
  const modal = normalize(title)
  if (heading !== modal && !modal.startsWith(`${heading} `)) return markdown
  return markdown.slice(match[0].length)
}

export function DetailModal({
  open,
  onClose,
  title,
  subtitle,
  markdown,
  sourceUrl,
  sourceLabel,
  size = 'default',
  before,
  dedupeTitle = true,
  tableMinWidth,
  className = '',
}: DetailModalProps) {
  const content = dedupeTitle ? stripLeadingTitle(markdown, title) : markdown
  const components: Components | undefined = tableMinWidth
    ? {
        table: ({ node: _node, ...props }) => (
          <>
            <p className="table-scroll-hint" aria-hidden="true">
              Desliza para ver todas las columnas
            </p>
            <div
              className="table-scroll"
              style={{ '--table-min-width': `${tableMinWidth}px` } as CSSProperties}
            >
              <table {...props} />
            </div>
          </>
        ),
      }
    : undefined

  return (
    <Dialog open={open} onClose={onClose} title={title} subtitle={subtitle} size={size} className={className}>
      {before}
      <div className="prose">
        <Suspense
          fallback={
            <p className="text-[13px] text-[var(--muted)]">Cargando contenido…</p>
          }
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{content}</ReactMarkdown>
        </Suspense>
        {sourceUrl ? (
          <p className="mt-8 border-t border-[var(--line)] pt-4 text-[12px]">
            Fuente original:{' '}
            <a href={sourceUrl} target="_blank" rel="noreferrer">
              {sourceLabel ?? sourceUrl}
            </a>
          </p>
        ) : null}
      </div>
    </Dialog>
  )
}
