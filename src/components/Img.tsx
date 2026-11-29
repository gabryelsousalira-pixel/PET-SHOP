import { useState } from 'react'
import { PawPrint } from 'lucide-react'
export default function Img({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div className={`grid place-items-center bg-olive/15 text-olive ${className}`}><PawPrint size={40} /></div>
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />
}
