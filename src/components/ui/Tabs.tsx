import { motion } from 'motion/react'
import { useRef, type KeyboardEvent } from 'react'

export type TabItem = {
  id: string
  label: string
  hint?: string
  section?: string
}

type TabsProps = {
  items: TabItem[]
  value: string
  onChange: (id: string) => void
  label: string
  groupId: string
}

export function Tabs({ items, value, onChange, label, groupId }: TabsProps) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = items.findIndex((item) => item.id === value)
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      const dir = event.key === 'ArrowRight' ? 1 : -1
      const next = items[(index + dir + items.length) % items.length]
      onChange(next.id)
      refs.current[next.id]?.focus()
    }
    if (event.key === 'Home') {
      event.preventDefault()
      onChange(items[0].id)
      refs.current[items[0].id]?.focus()
    }
    if (event.key === 'End') {
      event.preventDefault()
      const last = items[items.length - 1]
      onChange(last.id)
      refs.current[last.id]?.focus()
    }
  }

  return (
    <div className="tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {items.map((item) => {
        const selected = item.id === value
        return (
          <button
            key={item.id}
            ref={(node) => {
              refs.current[item.id] = node
            }}
            type="button"
            role="tab"
            id={`${groupId}-tab-${item.id}`}
            aria-selected={selected}
            aria-controls={selected ? `${groupId}-panel-${item.id}` : undefined}
            tabIndex={selected ? 0 : -1}
            className="tab"
            onClick={() => onChange(item.id)}
            title={item.hint}
          >
            {item.section ? (
              <span className="tab-section" aria-hidden="true">
                {item.section}
              </span>
            ) : null}
            {item.label}
            {selected ? (
              <motion.span
                layoutId={`${groupId}-underline`}
                className="tab-indicator"
                style={{ left: 12, right: 12 }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
