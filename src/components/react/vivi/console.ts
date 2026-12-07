// One-time dev-console greeting.
let done = false
export function consoleGreeting() {
  if (done || typeof window === 'undefined') return
  done = true
  const art = [
    '  .--------.   ',
    ' /  ______  \\  ',
    '/  | o  o |  \\ ',
    '|  |  --  |  | ',
    ' \\ |______| /  ',
    "  '-.____.-'   ",
    '   /|(⚡)|\\    ',
  ].join('\n')
  console.log(`%c${art}`, 'color:#9d94ea;font-family:monospace;font-size:12px;line-height:1.1')
  console.log(
    '%cpsst, you opened DevTools. hire him (or me).',
    'color:#ffd23f;background:#22205a;font:700 13px monospace;padding:4px 8px;border-radius:4px'
  )
  console.log('%cresume  %c' + location.origin + '/resume', 'color:#9d94ea;font-weight:700', 'color:inherit')
  console.log('%cgithub  %chttps://github.com/CuriousVolt', 'color:#9d94ea;font-weight:700', 'color:inherit')
  console.log('%cemail   %cmailto:itscuriousvolt@gmail.com', 'color:#9d94ea;font-weight:700', 'color:inherit')
}
