import { useId, useState } from 'react'

// items: [{ title, copy }]. `start` is the row open at first (-1 for none).
export default function Accordion({ items, numbered, start = 0 }) {
  const [open, setOpen] = useState(start)
  const id = useId()
  return (
    <ul className="acc">
      {items.map((x, i) => {
        const on = open === i
        return (
          <li key={x.title} className={on ? 'is-open' : ''}>
            <h3>
              <button aria-expanded={on} aria-controls={`${id}${i}`} onClick={() => setOpen(on ? -1 : i)}>
                {numbered && <span className="acc__num">{i + 1}</span>}
                <span className="acc__title">{x.title}</span>
                <span className="acc__plus" aria-hidden="true" />
              </button>
            </h3>
            <div className="acc__body" id={`${id}${i}`} inert={on ? undefined : ''}>
              <div><p>{x.copy}</p></div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
