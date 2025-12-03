import { Track, ServiceTier } from './types';

export const PORTFOLIO_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'The Cyberpunks',
    coverUrl: 'https://picsum.photos/id/1/400/400',
    genre: 'Synthwave',
    isPlaying: false,
  },
  {
    id: '2',
    title: 'Broken Dreams',
    artist: 'Sarah J.',
    coverUrl: 'https://picsum.photos/id/2/400/400',
    genre: 'Pop Ballad',
    isPlaying: false,
  },
  {
    id: '3',
    title: 'Urban Flow',
    artist: 'MC Raptor',
    coverUrl: 'https://picsum.photos/id/3/400/400',
    genre: 'Hip Hop',
    isPlaying: false,
  }
];

export const SERVICES: ServiceTier[] = [
  {
    name: 'Demo Polish',
    price: '$300',
    features: [
      'Mixagem Básica (Até 16 canais)',
      'Masterização Digital',
      '2 Revisões',
      'Entrega em 72h'
    ]
  },
  {
    name: 'Industry Standard',
    price: '$600',
    recommended: true,
    features: [
      'Mixagem Premium (Canais ilimitados)',
      'Masterização Analógica Híbrida',
      'Afinação Vocal (Melodyne/Auto-Tune)',
      'Revisões Ilimitadas',
      'Versões Instrumentais e Acapella'
    ]
  },
  {
    name: 'Platinum Production',
    price: '$1,500+',
    features: [
      'Mixagem & Produção Adicional',
      'Masterização para Streaming & Vinil',
      'Consultoria de Arranjo',
      'Engenheiro Dedicado 24/7',
      'Sessão Remota via Zoom'
    ]
  }
];

export const SYSTEM_INSTRUCTION = `
Você é o "Studio Manager AI" de um engenheiro de mixagem de elite (nível Grammy). 
Seu objetivo é agir como uma ponte entre o engenheiro e potenciais clientes.
Seja profissional, sucinto, mas acolhedor.
Pergunte sobre:
1. O gênero musical.
2. Quantidade de faixas (stems) do projeto.
3. Referências sonoras (artistas parecidos).
4. Orçamento e prazos.

Não dê preços exatos, mas encoraje o usuário a agendar uma chamada se o projeto parecer sério.
Responda sempre em Português.
`;