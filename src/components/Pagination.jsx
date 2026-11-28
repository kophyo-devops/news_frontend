import { Link, useSearchParams } from 'react-router-dom'

const buttonClass =
  'inline-flex size-10 items-center justify-center rounded-xl border text-sm font-medium shadow-sm'
const inactiveClass = 'border-gray-300 bg-white text-gray-700 hover:bg-cyan-50'
const activeClass = 'border-cyan-800 bg-cyan-800 text-white'
const disabledClass = 'border-gray-200 bg-gray-50 text-gray-400'

function PageArrow({ label, to, className }) {
  const arrow = <span aria-hidden="true" className={`size-2 rotate-45 ${className}`} />

  if (!to) {
    return (
      <button type="button" disabled aria-label={label} className={`${buttonClass} ${disabledClass}`}>
        {arrow}
      </button>
    )
  }

  return (
    <Link to={to} aria-label={label} className={`${buttonClass} ${inactiveClass}`}>
      {arrow}
    </Link>
  )
}

export default function Pagination({ links }) {
  const [searchParams] = useSearchParams()
  const { previousPage, nextpage, currentPage, loopLinks } = links
  const activePage = Number(searchParams.get('page') ?? currentPage)
  const lastPage = loopLinks.at(-1)?.loopNumber

  function pageLink(page) {
    const params = new URLSearchParams(searchParams)
    params.set('page', String(page))
    return { search: `?${params.toString()}` }
  }

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-end gap-1.5">
      <PageArrow
        label="Previous page"
        to={previousPage && activePage > 1 ? pageLink(activePage - 1) : undefined}
        className="border-b border-l"
      />

      {loopLinks.map(({ loopNumber }) => {
        const isActive = Number(loopNumber) === activePage

        return (
          <Link
            key={loopNumber}
            to={pageLink(loopNumber)}
            aria-label={`Page ${loopNumber}`}
            aria-current={isActive ? 'page' : undefined}
            className={`${buttonClass} ${isActive ? activeClass : inactiveClass}`}
          >
            {loopNumber}
          </Link>
        )
      })}

      <PageArrow
        label="Next page"
        to={nextpage && activePage < lastPage ? pageLink(activePage + 1) : undefined}
        className="border-r border-t"
      />
    </nav>
  )
}
