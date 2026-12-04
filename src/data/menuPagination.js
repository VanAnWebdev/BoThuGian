// At most five dishes per sheet; balance the remainder instead of leaving a single dish.
export function paginateDishes(items) {
  const pages = []
  for (let n = 0; n < items.length; n += 5) pages.push(items.slice(n, n + 5))
  if (pages.length > 1 && pages.at(-1).length === 1) {
    pages.at(-1).unshift(...pages.at(-2).splice(3))
  }
  return pages
}
