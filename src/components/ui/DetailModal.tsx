import { lazy, Suspense } from 'react'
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
}

export function DetailModal({
  open,
  onClose,
  title,
  subtitle,
  markdown,
  sourceUrl,
  sourceLabel,
}: DetailModalProps) {
  return (
    <Dialog open={open} onClose={onClose} title={title} subtitle={subtitle}>
      <div className="prose">
        <Suspense
          fallback={
            <p className="text-[13px] text-[var(--muted)]">Cargando contenido…</p>
          }
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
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
