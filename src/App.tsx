import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Star, Menu, X, MessageCircle, MapPin, Clock, Phone, Instagram, PawPrint, ArrowUpRight, Check } from 'lucide-react'
import { config, wa } from './config'
import Img from './components/Img'
import Reveal from './components/Reveal'
import Counter from './components/Counter'
import Booking from './components/Booking'
import Gallery from './components/Gallery'

const links = [['Serviços', '#servicos'], ['Produtos', '#produtos'], ['Agendar', '#agendar'], ['Galeria', '#galeria'], ['Sobre', '#sobre'], ['Contato', '#contato']]
const Logo = ({ light = false }: { light?: boolean }) => (
  <a href="#topo" className="flex items-center gap-2 font-display text-xl font-semibold">
    {config.logoImage ? <img src={config.logoImage} alt={config.name} className="h-9" /> :
      <span className="grid h-10 w-10 place-items-center rounded-full bg-olive text-sm text-white">{config.logoText}</span>}
    <span className={light ? 'text-cream' : 'text-cocoa'}>{config.name}</span>
  </a>
)
const Title = ({ kicker, title }: { kicker: string; title: string }) => (
  <Reveal className="mb-12 max-w-2xl"><p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-peach"><PawPrint size={16} />{kicker}</p>
    <h2 className="font-display text-4xl font-semibold md:text-5xl">{title}</h2></Reveal>
)
const Paws = ({ className }: { className: string }) => <PawPrint className={`float absolute text-olive/20 ${className}`} size={44} aria-hidden />

function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => { const s = () => setSolid(scrollY > 40); s(); addEventListener('scroll', s); return () => removeEventListener('scroll', s) }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${solid || open ? 'bg-cream/90 shadow-soft backdrop-blur' : ''}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Logo />
        <nav className="hidden gap-8 text-sm font-medium lg:flex">{links.map(([l, h]) => <a key={h} href={h} className="transition hover:text-olive">{l}</a>)}</nav>
        <a href={wa(`Olá! Vim pelo site da ${config.name}.`)} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-full bg-olive px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 active:scale-95 lg:flex"><MessageCircle size={16} />WhatsApp</a>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="flex flex-col gap-4 px-5 pb-6 lg:hidden">{links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="text-lg">{l}</a>)}</nav>}
    </header>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  const words = config.tagline.split(' ')
  return (
    <section id="topo" className="relative overflow-hidden px-5 pb-20 pt-32 md:pt-40">
      <Paws className="left-[45%] top-28 hidden md:block" /><Paws className="bottom-10 left-8" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pr-3 align-bottom">
                <motion.span className="inline-block" initial={reduce ? false : { y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              </span>))}
          </h1>
          <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-6 max-w-lg text-lg text-cocoa/75">{config.intro}</motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }} className="mt-8 flex flex-wrap gap-4">
            <a href="#agendar" className="rounded-full bg-olive px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-soft active:scale-95">Agendar horário</a>
            <a href="#servicos" className="rounded-full border border-cocoa/20 px-8 py-4 font-semibold transition hover:bg-white active:scale-95">Ver serviços</a>
          </motion.div>
        </div>
        <motion.div initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.3, delay: 0.2, ease: [0.76, 0, 0.24, 1] }} className="relative">
          <div className="absolute -right-4 -top-4 h-full w-full rounded-[3rem] bg-peach/40" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] shadow-soft">
            <div data-parallax className="h-[112%] w-full"><Img src={config.heroImage} alt="Cachorro feliz" className="h-full w-full" /></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = [...config.services, ...config.services].map((s) => s.name)
  return (
    <div className="overflow-hidden bg-olive py-5 text-cream" aria-hidden>
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl">
        {[...items, ...items].map((n, i) => <span key={i} className="flex items-center gap-10">{n}<PawPrint size={18} className="text-peach" /></span>)}
      </div>
    </div>
  )
}

const Stats = () => (
  <section className="mx-auto grid max-w-5xl grid-cols-3 gap-4 px-5 py-20 text-center">
    {config.stats.map((s) => (
      <Reveal key={s.l}><p className="font-display text-4xl font-semibold text-olive md:text-6xl"><Counter to={s.n} suffix={s.s} /></p><p className="mt-2 text-sm text-cocoa/70">{s.l}</p></Reveal>))}
  </section>
)

const Services = () => (
  <section id="servicos" className="mx-auto max-w-7xl px-5 py-20">
    <Title kicker="Serviços" title="Tudo o que seu pet precisa em um só lugar" />
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {config.services.map((s, i) => (
        <Reveal key={s.name} delay={(i % 3) * 0.1}>
          <article className="group overflow-hidden rounded-[2rem] bg-white shadow-soft transition duration-500 hover:-translate-y-2">
            <div className="h-56 overflow-hidden"><Img src={s.img} alt={s.name} className="h-full w-full transition duration-700 group-hover:scale-110" /></div>
            <div className="p-6">
              <h3 className="font-display text-2xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-cocoa/70">{s.desc}</p>
              <a href={`#agendar`} className="mt-5 inline-flex items-center gap-1 font-semibold text-olive">Agendar <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
            </div>
          </article>
        </Reveal>))}
    </div>
  </section>
)

const Products = () => (
  <section id="produtos" className="bg-white/60 px-5 py-20"><div className="mx-auto max-w-7xl">
    <Title kicker="Catálogo" title="Produtos selecionados com critério" />
    <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
      {config.products.map((p, i) => (
        <Reveal key={p.name} delay={(i % 3) * 0.08}>
          <article className="group overflow-hidden rounded-3xl bg-cream shadow-soft transition hover:-translate-y-1.5">
            <div className="h-44 overflow-hidden md:h-60"><Img src={p.img} alt={p.name} className="h-full w-full transition duration-700 group-hover:scale-105" /></div>
            <div className="p-4 md:p-6"><span className="text-xs font-semibold uppercase tracking-wider text-peach">{p.cat}</span>
              <h3 className="font-display text-xl font-semibold md:text-2xl">{p.name}</h3>
              <a href={wa(`Olá! Gostaria de consultar a disponibilidade de: ${p.name}.`)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-full bg-olive px-4 py-2 text-sm font-semibold text-white transition active:scale-95"><MessageCircle size={15} />Consultar</a>
            </div>
          </article>
        </Reveal>))}
    </div>
  </div></section>
)

const Testimonials = () => (
  <section className="mx-auto max-w-7xl px-5 py-20">
    <Title kicker="Depoimentos" title="Quem confia, volta" />
    <div className="grid gap-6 md:grid-cols-3">
      {config.testimonials.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.1}><figure className="h-full rounded-3xl bg-white p-8 shadow-soft">
          <div className="flex gap-1 text-peach">{Array.from({ length: 5 }).map((_, k) => <Star key={k} size={18} fill={k < t.stars ? 'currentColor' : 'none'} />)}</div>
          <blockquote className="mt-4 text-cocoa/80">{t.text}</blockquote>
          <figcaption className="mt-6 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-olive font-semibold text-white">{t.name.charAt(0)}</span><span className="font-semibold">{t.name}</span></figcaption>
        </figure></Reveal>))}
    </div>
    <p className="mt-6 text-center text-xs text-cocoa/50">Conteúdo demonstrativo, não são avaliações reais.</p>
  </section>
)

const About = () => (
  <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
    <Reveal><div className="aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-soft"><Img src={config.aboutImage} alt="Nossa loja" className="h-full w-full" /></div></Reveal>
    <div><Title kicker="Sobre nós" title="Cuidado que você vê e o pet sente" />
      <Reveal><p className="text-lg text-cocoa/75">{config.about}</p>
        <ul className="mt-6 space-y-3">{config.differentials.map((d) => <li key={d} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-olive text-white"><Check size={14} /></span>{d}</li>)}</ul></Reveal></div>
  </section>
)

const Contact = () => (
  <section id="contato" className="mx-auto max-w-7xl px-5 py-20">
    <Title kicker="Contato" title="Venha nos visitar" />
    <div className="grid gap-8 lg:grid-cols-2">
      <Reveal className="space-y-6 rounded-3xl bg-white p-8 shadow-soft">
        <p className="flex gap-3"><MapPin className="shrink-0 text-olive" />{config.address}</p>
        <div className="flex gap-3"><Clock className="shrink-0 text-olive" /><ul>{config.hours.map(([d, h]) => <li key={d}><b>{d}:</b> {h}</li>)}</ul></div>
        <p className="flex gap-3"><Phone className="text-olive" /><a href={`tel:+${config.whatsapp}`}>{config.phone}</a></p>
        <div className="flex flex-wrap gap-3">
          <a href={wa('Olá!')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-olive px-5 py-3 font-semibold text-white"><MessageCircle size={18} />WhatsApp</a>
          <a href={`https://instagram.com/${config.instagram}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-cocoa/20 px-5 py-3 font-semibold"><Instagram size={18} />@{config.instagram}</a>
        </div>
      </Reveal>
      <Reveal><iframe title="Mapa" loading="lazy" className="h-80 w-full rounded-3xl border-0 shadow-soft lg:h-full" src={`https://www.google.com/maps?q=${encodeURIComponent(config.mapsQuery)}&output=embed`} /></Reveal>
    </div>
  </section>
)

const Footer = () => (
  <footer className="bg-cocoa px-5 py-14 text-cream/80"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
    <div><Logo light /><p className="mt-4 text-sm">{config.tagline}</p></div>
    <div><h4 className="mb-3 font-semibold text-cream">Links rápidos</h4><ul className="space-y-2 text-sm">{links.map(([l, h]) => <li key={h}><a href={h} className="hover:text-peach">{l}</a></li>)}</ul></div>
    <div className="space-y-2 text-sm"><h4 className="mb-3 font-semibold text-cream">Contato</h4><p>{config.address}</p><p>{config.phone}</p>
      <a href={`https://instagram.com/${config.instagram}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-peach"><Instagram size={16} />@{config.instagram}</a></div>
  </div><p className="mx-auto mt-10 max-w-7xl border-t border-cream/10 pt-6 text-xs">© {new Date().getFullYear()} {config.name}. Todos os direitos reservados.</p></footer>
)

export default function App() {
  return (
    <>
      <Header /><main><Hero /><Marquee /><Stats /><Services /><Products />
        <section id="agendar" className="mx-auto max-w-4xl px-5 py-20"><Title kicker="Agendamento" title="Marque o horário pelo WhatsApp" /><Booking /></section>
        <section id="galeria" className="mx-auto max-w-7xl px-5 py-20"><Title kicker="Galeria" title="Momentos que nos orgulham" /><Gallery /></section>
        <Testimonials /><About /><Contact /></main><Footer />
    </>
  )
}
