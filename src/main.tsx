import React from 'react'
import ReactDOM from 'react-dom/client'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import App from './App'
import { config } from './config'
import './index.css'

const r = document.documentElement.style
Object.entries(config.colors).forEach(([k, v]) => r.setProperty(`--${k}`, v))
document.title = config.name

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const mobile = window.matchMedia('(max-width: 768px)').matches
gsap.registerPlugin(ScrollTrigger)
if (!reduce) {
  if (!mobile) { // scroll suave só no desktop, para manter desempenho no celular
    const lenis = new Lenis()
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
  }
  window.addEventListener('load', () => {
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      gsap.to(el, { yPercent: mobile ? 0 : -8, ease: 'none',
        scrollTrigger: { trigger: el, scrub: true, start: 'top bottom', end: 'bottom top' } })
    })
  })
}
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
