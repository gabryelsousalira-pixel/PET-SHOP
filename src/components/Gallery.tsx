import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { config } from '../config'
import Img from './Img'
import Reveal from './Reveal'
export default function Gallery() {
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {config.gallery.map((src, i) => (
          <Reveal key={src} delay={(i % 3) * 0.08} className={i === 0 || i === 4 ? 'row-span-2' : ''}>
            <button onClick={() => setOpen(src)} className="group block h-full w-full overflow-hidden rounded-3xl" aria-label={`Ampliar foto ${i + 1}`}>
              <Img src={src} alt={`Pet ${i + 1}`} className="h-full min-h-44 w-full transition duration-700 group-hover:scale-110" />
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] grid place-items-center bg-cocoa/90 p-4">
            <button className="absolute right-5 top-5 text-white" aria-label="Fechar"><X size={32} /></button>
            <motion.img initial={{ scale: 0.92 }} animate={{ scale: 1 }} src={open} alt="Foto ampliada" className="max-h-[88vh] max-w-full rounded-3xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
