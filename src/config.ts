// ARQUIVO CENTRAL: troque os dados aqui para personalizar para outra loja.
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=75`
export const config = {
  name: 'Pet Shop Modelo',
  tagline: 'Cuidado de verdade para quem faz parte da família.',
  intro: 'Banho, tosa e produtos selecionados em um ambiente acolhedor, com atendimento atencioso para cães e gatos.',
  logoText: 'PS', // troque por logoImage: '/logo.png' se tiver imagem
  logoImage: '' as string,
  whatsapp: '5511999999999', // DDI+DDD+número, só dígitos
  phone: '(11) 99999-9999',
  instagram: 'petshopmodelo',
  address: 'Rua Exemplo, 123 - Centro, Cidade - UF',
  mapsQuery: 'Rua Exemplo 123 Centro',
  hours: [['Segunda a sexta', '08h às 18h'], ['Sábado', '08h às 14h'], ['Domingo', 'Fechado']],
  colors: { olive: '#667653', cream: '#F8F5ED', peach: '#E9A66B', cocoa: '#342D27' },
  heroImage: u('photo-1587300003388-59208cc962cb'),
  aboutImage: u('photo-1450778869180-41d0601e046e'),
  about: 'Somos um pet shop de bairro que acredita que cada animal merece paciência, carinho e técnica. Texto demonstrativo: substitua pela história real da loja.',
  differentials: ['Atendimento individual e sem pressa', 'Produtos de higiene seguros para a pele do pet', 'Equipe treinada em manejo gentil', 'Táxi dog com agendamento'],
  stats: [{ n: 8, s: '+', l: 'anos de história' }, { n: 5000, s: '+', l: 'pets atendidos' }, { n: 98, s: '%', l: 'clientes satisfeitos' }],
  services: [
    { name: 'Banho', desc: 'Banho com produtos adequados ao tipo de pelo e pele.', img: u('photo-1516734212186-a967f81ad0d7') },
    { name: 'Tosa', desc: 'Tosa na máquina ou tesoura, do jeito que o pet fica confortável.', img: u('photo-1583337130417-3346a1be7dee') },
    { name: 'Hidratação', desc: 'Pelos macios, brilhantes e protegidos.', img: u('photo-1548199973-03cce0bbc87b') },
    { name: 'Tosa higiênica', desc: 'Higiene e conforto nas áreas sensíveis.', img: u('photo-1601758228041-f3b2795255f1') },
    { name: 'Cuidados especiais', desc: 'Atenção extra para filhotes, idosos e pets sensíveis.', img: u('photo-1415369629372-26f2fe60c467') },
    { name: 'Táxi dog', desc: 'Buscamos e levamos seu pet com segurança.', img: u('photo-1568572933382-74d440642117') },
  ],
  products: [
    { name: 'Rações', cat: 'Alimentação', img: u('photo-1589924691995-400dc9ecc119') },
    { name: 'Petiscos', cat: 'Alimentação', img: u('photo-1582798358481-d199fb7347bb') },
    { name: 'Brinquedos', cat: 'Diversão', img: u('photo-1535930749574-1399327ce78f') },
    { name: 'Caminhas', cat: 'Conforto', img: u('photo-1541781774459-bb2af2f05b55') },
    { name: 'Coleiras', cat: 'Passeio', img: u('photo-1605568427561-40dd23c2acea') },
    { name: 'Higiene', cat: 'Cuidados', img: u('photo-1585664811087-47f65abbad64') },
  ],
  gallery: [
    u('photo-1517849845537-4d257902454a'), u('photo-1514888286974-6c03e2ca1dba'), u('photo-1543466835-00a7907e9de1'),
    u('photo-1425082661705-1834bfd09dca'), u('photo-1561037404-61cd46aa615b'), u('photo-1533738363-b7f9aef128ce'),
  ],
  testimonials: [ // CONTEÚDO DEMONSTRATIVO
    { name: 'Cliente Exemplo 1', stars: 5, text: 'Depoimento demonstrativo: substitua por avaliações reais da loja.' },
    { name: 'Cliente Exemplo 2', stars: 5, text: 'Depoimento demonstrativo: o pet voltou cheiroso e tranquilo.' },
    { name: 'Cliente Exemplo 3', stars: 4, text: 'Depoimento demonstrativo: atendimento atencioso e pontual.' },
  ],
}
export const wa = (msg: string) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(msg)}`
