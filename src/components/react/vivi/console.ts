// One-time dev-console greeting.
let done = false
export function consoleGreeting() {
  if (done || typeof window === 'undefined') return
  done = true
  console.log('%c⚡', 'font-size:48px;line-height:1.2')
  console.log(
    '%cAh, DevTools. Snoop respectfully—and do consider hiring him (or my React bundle).',
    'color:#ffd23f;background:#22205a;font:700 13px monospace;padding:4px 8px;border-radius:4px'
  )
  console.log('%cresume  %c' + location.origin + '/resume', 'color:#9d94ea;font-weight:700', 'color:inherit')
  console.log('%cgithub  %chttps://github.com/CuriousVolt', 'color:#9d94ea;font-weight:700', 'color:inherit')
  console.log('%cemail   %cmailto:itscuriousvolt@gmail.com', 'color:#9d94ea;font-weight:700', 'color:inherit')
}
