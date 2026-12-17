// Fonte única de textos e links da landing. Troque os links das lojas aqui
// (ou pelas variáveis NEXT_PUBLIC_* do .env) quando o app for publicado.

export const SITE = {
  name: "Forest Talk",
  title: "Forest Talk — aprenda idiomas jogando",
  description:
    "13 idiomas, 5 jogos e 500 fases por idioma. Aprenda jogando, com Professor de IA, músicas e uma coleção de animais. Baixe para iPhone e Android.",
};

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.foresttalk.com.br";

// Enquanto os apps não são publicados, os botões apontam para esta âncora (a seção de download).
// Quando as lojas aprovarem, defina NEXT_PUBLIC_APP_STORE_URL e NEXT_PUBLIC_PLAY_STORE_URL (ou troque aqui).
export const STORE_PLACEHOLDER = "#baixar";
export const STORES_LIVE = Boolean(process.env.NEXT_PUBLIC_APP_STORE_URL || process.env.NEXT_PUBLIC_PLAY_STORE_URL);

export const STORES = {
  apple: process.env.NEXT_PUBLIC_APP_STORE_URL || STORE_PLACEHOLDER,
  google: process.env.NEXT_PUBLIC_PLAY_STORE_URL || STORE_PLACEHOLDER,
};

// Dados do responsável e de contato (aparecem nas páginas legais e no suporte).
export const OWNER = {
  name: "David Barbosa da Silva",
  doc: "CPF 139.903.286-03",
  email: "barbosadavid1073@gmail.com",
  phone: "+55 31 7598-5797",
  site: SITE_URL,
};

export const LEGAL_LINKS = [
  { href: "/privacidade", label: "Privacidade" },
  { href: "/termos", label: "Termos de uso" },
  { href: "/suporte", label: "Suporte" },
];

export const NAV_LINKS = [
  { href: "#jogos", label: "Jogos" },
  { href: "#novidades", label: "Novidades" },
  { href: "#professores", label: "Professores" },
  { href: "#planos", label: "Planos" },
  { href: "#duvidas", label: "Dúvidas" },
];

export const LANGUAGES = [
  { flag: "🇺🇸", name: "English", pt: "Inglês" },
  { flag: "🇪🇸", name: "Español", pt: "Espanhol" },
  { flag: "🇫🇷", name: "Français", pt: "Francês" },
  { flag: "🇮🇹", name: "Italiano", pt: "Italiano" },
  { flag: "🇷🇺", name: "Русский", pt: "Russo" },
  { flag: "🇩🇪", name: "Deutsch", pt: "Alemão" },
  { flag: "🇹🇭", name: "ไทย", pt: "Tailandês" },
  { flag: "🇯🇵", name: "日本語", pt: "Japonês" },
  { flag: "🇨🇳", name: "中文", pt: "Chinês" },
  { flag: "🇸🇦", name: "العربية", pt: "Árabe" },
  { flag: "🇰🇷", name: "한국어", pt: "Coreano" },
  { flag: "🇮🇷", name: "فارسی", pt: "Persa" },
  { flag: "🇵🇱", name: "Polski", pt: "Polonês" },
];

export const GAMES = [
  { n: "01", icon: "✅", name: "Verdadeiro ou Falso", text: "A tradução está certa? Decida rápido e pegue o ritmo.", color: "#3fd068", dark: "#1f9d47", shot: "/images/app-jogo-vf.jpg" },
  { n: "02", icon: "🔗", name: "Pares", text: "Ligue cada palavra à sua tradução e monte o vocabulário.", color: "#ff9a3d", dark: "#d9701a", shot: "/images/app-jogo-pares.jpg" },
  { n: "03", icon: "🌐", name: "Tradução", text: "Escolha a tradução perfeita, de frases do dia a dia a provérbios.", color: "#3d8bff", dark: "#1f5fcc", shot: "/images/app-jogo-traducao.jpg" },
  { n: "04", icon: "🎤", name: "Pronúncia", text: "Fale em voz alta. O app escuta e mostra se você acertou.", color: "#e5558a", dark: "#b8336a", shot: "/images/app-jogo-pronuncia.jpg" },
  { n: "05", icon: "🖼️", name: "Imagem", text: "Veja a imagem e toque na palavra certa. Ver, reconhecer, lembrar.", color: "#14b8a6", dark: "#0b8a7c", shot: "/images/app-jogo-imagem.jpg" },
];

export const ANIMALS = ["leao_rei", "coruja", "raposa", "urso", "gata", "elefante", "girafa", "coelho", "canguru", "cavalo", "cachorro"];

export const STATS = [
  { value: "13", label: "idiomas" },
  { value: "5", label: "jogos" },
  { value: "500", label: "fases por idioma" },
  { value: "50", label: "capítulos" },
];

export const STEPS = [
  { n: "1", title: "Escolha o idioma", text: "Inglês, espanhol, francês, italiano, russo, alemão, tailandês, japonês, chinês, árabe, coreano, persa ou polonês." },
  { n: "2", title: "Escolha o jogo", text: "Cinco jeitos de treinar. Troque quando quiser, o progresso fica salvo." },
  { n: "3", title: "Suba a torre", text: "Fase por fase, capítulo por capítulo, ganhando estrelas, moedas e novos amigos." },
];

// Novidades e recursos (fatos do app). `premium` marca recurso do plano Premium.
export const FEATURES = [
  { icon: "🎓", title: "Professor de IA com trilha de aulas", text: "Aulas guiadas, conversa por texto e por voz, correção com paciência e simulações do dia a dia.", premium: true },
  { icon: "🎵", title: "Aba Música", text: "Aprenda com canções e letras acompanhadas, cantadas pela Profa. Marina.", premium: true },
  { icon: "🦁", title: "Coleção de animais", text: "Desbloqueie os animais da floresta jogando e escolha quem te acompanha." },
  { icon: "🎩", title: "Trajes com moedas", text: "Use as moedas que ganha nas fases para vestir os mascotes com trajes de cada cultura, de esporte e de aventura." },
  { icon: "🔤", title: "Alfabeto e números", text: "Aulas de escrita e contagem para os idiomas de outros alfabetos, com transliteração." },
  { icon: "汉", title: "Hanzi do chinês", text: "Aprenda os caracteres chineses junto com o pinyin e a pronúncia." },
];

const MONTHLY = (a, b, c) => [
  { label: "1 mês", price: a },
  { label: "3 meses", price: b },
  { label: "6 meses", price: c },
];

// Preços do catálogo da API (subscription.constants). O valor final aparece na loja.
export const PLANS = [
  { id: "free", name: "Grátis", tag: "Para começar", price: "R$ 0", rows: [], items: ["Os 5 jogos e os 13 idiomas", "500 fases por idioma", "Moedas, baús e coleção de animais", "Com anúncios"], cta: "Baixar grátis" },
  { id: "ads", name: "Sem anúncios", tag: "Foco total", rows: MONTHLY("R$ 9,90", "R$ 26,90", "R$ 47,90"), items: ["Tudo do plano Grátis", "Sem nenhum anúncio", "Cancele quando quiser"], cta: "Quero sem anúncios" },
  { id: "premium", name: "Premium", tag: "Mais completo", featured: true, rows: MONTHLY("R$ 39,90", "R$ 99,90", "R$ 199,90"), items: ["Tudo do plano Sem anúncios", "Professor de IA, trilha de aulas e conversa por voz", "Aba Música e simulações do dia a dia"], cta: "Quero o Premium" },
];

// Pacotes de moedas da API (coin-packs.constants).
export const COIN_PACKS = [
  { emoji: "🪙", coins: "400", price: "R$ 6,90" },
  { emoji: "💰", coins: "1.200", price: "R$ 17,90" },
  { emoji: "🎁", coins: "2.750", price: "R$ 34,90", badge: "Mais popular" },
  { emoji: "🧰", coins: "6.000", price: "R$ 69,90" },
  { emoji: "👑", coins: "17.500", price: "R$ 169,90", badge: "Melhor custo" },
];

export const FAQ = [
  { q: "O Forest Talk é grátis?", a: "Você começa de graça, com os 5 jogos e todos os idiomas. Os planos Sem anúncios e Premium são opcionais, em assinatura de 1, 3 ou 6 meses, e podem ser cancelados quando quiser. Moedas extras são compras opcionais." },
  { q: "Quais idiomas posso aprender?", a: "Inglês, espanhol, francês, italiano, russo, alemão, tailandês, japonês, chinês, árabe, coreano, persa e polonês. Em cada um são 500 fases, nos 5 jogos." },
  { q: "Preciso saber alguma coisa antes de começar?", a: "Não. O conteúdo sobe aos poucos, em 50 capítulos, então dá para começar do zero." },
  { q: "O que o plano Premium libera?", a: "O Professor de IA com trilha de aulas e conversa por voz, a aba Música com a Profa. Marina e as simulações do dia a dia, além de tirar os anúncios." },
  { q: "Para que servem as moedas?", a: "Você ganha moedas jogando e usa para comprar trajes dos mascotes, reviver uma fase e pegar ajudas. Também há pacotes de moedas na loja do app, se quiser." },
  { q: "Qual a idade indicada?", a: "O Forest Talk é indicado para maiores de 13 anos. Ele não pede cadastro com dados pessoais e coleta só o necessário para funcionar. Veja os detalhes na Política de Privacidade." },
  { q: "Funciona no iPhone e no Android?", a: "Sim, o Forest Talk é para iPhone e Android. Os links das lojas serão liberados assim que o app for publicado." },
  { q: "Como cancelo uma assinatura?", a: "Pela própria loja de aplicativos (App Store ou Google Play), nas configurações de assinaturas da sua conta." },
  { q: "Como falo com o suporte?", a: "Pela página de Suporte, com contato e respostas para as dúvidas mais comuns." },
];

/** Links externos abrem em nova aba; a âncora provisória (#baixar) fica na mesma página. */
export const linkProps = (href) => (href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" });
