import { useState } from 'react'
import { config, wa } from '../config'
import { Send } from 'lucide-react'
const field = 'w-full rounded-2xl border border-cocoa/15 bg-white px-4 py-3 outline-none focus:border-olive focus:ring-2 focus:ring-olive/20'
export default function Booking() {
  const [f, setF] = useState({ tutor: '', pet: '', especie: 'Cachorro', porte: 'Pequeno', servico: config.services[0].name, data: '', hora: '', obs: '' })
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const d = f.data ? f.data.split('-').reverse().join('/') : 'a combinar'
    const msg = `Olá! Gostaria de agendar:\n\n*Responsável:* ${f.tutor}\n*Pet:* ${f.pet} (${f.especie}, porte ${f.porte})\n*Serviço:* ${f.servico}\n*Data:* ${d}\n*Horário:* ${f.hora || 'a combinar'}\n*Observações:* ${f.obs || '-'}`
    window.open(wa(msg), '_blank', 'noopener')
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-[2rem] bg-white p-6 shadow-soft sm:grid-cols-2 md:p-10">
      <input required placeholder="Nome do responsável" value={f.tutor} onChange={set('tutor')} className={field} aria-label="Nome do responsável" />
      <input required placeholder="Nome do pet" value={f.pet} onChange={set('pet')} className={field} aria-label="Nome do pet" />
      <select value={f.especie} onChange={set('especie')} className={field} aria-label="Espécie"><option>Cachorro</option><option>Gato</option></select>
      <select value={f.porte} onChange={set('porte')} className={field} aria-label="Porte"><option>Pequeno</option><option>Médio</option><option>Grande</option></select>
      <select value={f.servico} onChange={set('servico')} className={`${field} sm:col-span-2`} aria-label="Serviço">{config.services.map((s) => <option key={s.name}>{s.name}</option>)}</select>
      <input type="date" required value={f.data} onChange={set('data')} className={field} aria-label="Data desejada" />
      <input type="time" value={f.hora} onChange={set('hora')} className={field} aria-label="Horário preferido" />
      <textarea rows={3} placeholder="Observações" value={f.obs} onChange={set('obs')} className={`${field} sm:col-span-2`} aria-label="Observações" />
      <button className="group flex items-center justify-center gap-2 rounded-full bg-olive px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-soft active:scale-95 sm:col-span-2">
        Agendar pelo WhatsApp <Send size={18} className="transition group-hover:translate-x-1" />
      </button>
    </form>
  )
}
