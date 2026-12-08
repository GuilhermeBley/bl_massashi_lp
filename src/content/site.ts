/**
 * Conteúdo estático da landing page.
 *
 * Fontes: perfil público do Instagram @matamura.idiomas (bio, destaques e posts)
 * e a placa da fachada (WhatsApp). Itens marcados com TODO ainda precisam ser
 * confirmados com a escola antes de publicar.
 */

import boasVindas from "@/assets/photos/boas-vindas.jpg"
import desenho1 from "@/assets/photos/desenho-halloween-1.jpg"
import desenho2 from "@/assets/photos/desenho-halloween-2.jpg"
import desenho3 from "@/assets/photos/desenho-halloween-3.jpg"
import fachada from "@/assets/photos/fachada.jpg"
import teacherKarol from "@/assets/photos/teacher-karol.jpg"

const WHATSAPP_NUMBER = "5515992588950"

export function whatsappLink(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const site = {
  name: "Matamura Idiomas",
  legalName: "Matamura Ensino de Idiomas",
  tagline: "Aqui você é VIP!",
  city: "Piedade",
  state: "SP",
  address: "Av. Coração de Jesus, 461 - Vila Olinda, Piedade - SP, 18170-000",
  mapsUrl: "https://maps.app.goo.gl/7yvGh6xPaHqWBsdeA",

  /** Como as aulas acontecem: na escola, em Piedade-SP, ou online, de qualquer lugar. */
  modalities: [
    { id: "presencial", title: "Presencial", text: "Na nossa escola em Piedade-SP" },
    { id: "online", title: "Online", text: "Para alunos de todo o Brasil e do mundo" },
  ],

  whatsapp: {
    display: "(15) 99258-8950",
    defaultMessage: "Olá! Vim pelo site e quero saber mais sobre os cursos da Matamura Idiomas.",
  },

  social: {
    instagram: { handle: "@matamura.idiomas", url: "https://www.instagram.com/matamura.idiomas/" },
    facebook: { handle: "/matamuraidiomas", url: "https://www.facebook.com/matamuraidiomas" },
  },

  nav: [
    { label: "Cursos", href: "#cursos" },
    { label: "Por que a Matamura", href: "#diferenciais" },
    { label: "Vida na escola", href: "#vida-na-escola" },
    { label: "Dúvidas", href: "#duvidas" },
    { label: "Contato", href: "#contato" },
  ],

  hero: {
    eyebrow: "Em Piedade-SP e online para todo o Brasil",
    titleStart: "Inglês e japonês num lugar onde você é",
    titleHighlight: "VIP",
    // O parágrafo de apoio fica em components/sections/hero.tsx (tem trechos marcados com lang="en"/"ja").
    audiences: ["Crianças", "Adolescentes", "Adultos"],
    primaryCta: "Fale com a gente no WhatsApp",
    secondaryCta: "Conhecer os cursos",
  },

  courses: [
    {
      id: "ingles",
      flag: "uk",
      name: "Inglês",
      native: "English",
      greeting: "Hello!",
      lang: "en",
      description:
        "Para conversar com confiança na escola, no trabalho e em viagens. Fala, escuta, leitura e escrita caminhando juntas, no seu ritmo.",
      highlights: [
        "Turmas para crianças, adolescentes e adultos",
        "Aulas presenciais ou online, de onde você estiver",
        "Conversação presente desde o começo",
        "Cultura de verdade: Halloween, Easter e St. Patrick's Day",
      ],
      cta: "Quero estudar inglês",
      message: "Olá! Vim pelo site e quero saber mais sobre o curso de inglês.",
    },
    {
      id: "japones",
      flag: "jp",
      name: "Japonês",
      native: "日本語",
      greeting: "こんにちは！",
      lang: "ja",
      description:
        "Para quem tem raízes nikkei, sonha em viajar, estudar ou trabalhar no Japão, ou é apaixonado por anime, mangá e cultura japonesa.",
      highlights: [
        "Hiragana, katakana e kanji passo a passo",
        "Aulas presenciais ou online, de onde você estiver",
        "Expressões do dia a dia e conversação",
        "Língua e cultura japonesa lado a lado",
      ],
      cta: "Quero estudar japonês",
      message: "Olá! Vim pelo site e quero saber mais sobre o curso de japonês.",
    },
  ],

  // A bio do Instagram também lista Português 🇧🇷.
  // TODO: confirmar com a escola o público dessas turmas para detalhar aqui.
  extraLanguage: {
    flag: "br",
    text: "Português também faz parte da casa.",
    cta: "Pergunte pelas turmas",
    message: "Olá! Vim pelo site e quero saber sobre as turmas de português.",
  },

  differentials: {
    title: "Aqui você é VIP.",
    subtitle: "E isso vai muito além do slogan.",
    items: [
      {
        icon: "crown",
        title: "Atenção de perto",
        text: "Cada aluno é acompanhado de perto, para ninguém ficar para trás e todo mundo avançar com segurança.",
      },
      {
        icon: "users",
        title: "Um time próximo",
        text: "Professores animados, que conhecem os alunos pelo nome e participam de cada conquista.",
      },
      {
        icon: "party",
        title: "Cultura viva",
        text: "Halloween, Easter, St. Patrick's Day e concursos de desenho: o idioma sai do livro e vira experiência.",
      },
      {
        icon: "sprout",
        title: "Todas as idades",
        text: "Turmas para crianças, adolescentes e adultos, cada uma com a linguagem e o ritmo certos.",
      },
    ],
  },

  steps: [
    {
      title: "Chame no WhatsApp",
      text: "Conte qual idioma você quer aprender e qual é o seu objetivo.",
    },
    {
      title: "Encontre sua turma",
      text: "A gente conversa sobre o seu nível e indica a turma ideal para você, presencial ou online.",
    },
    {
      title: "Comece a aprender",
      text: "Entre na turma e descubra na prática o que é ser aluno VIP.",
    },
  ],

  schoolLife: {
    title: "Uma escola cheia de vida",
    description:
      "Boas-vindas, datas comemorativas, concursos e muita troca entre alunos e professores. Acompanhe tudo no nosso Instagram.",
    photos: [
      {
        src: boasVindas,
        alt: "Nova aluna sorrindo e segurando a bolsa da Matamura Ensino de Idiomas, com a mensagem “Bem-vinda à Matamura Idiomas!”",
        caption: "Boas-vindas a quem chega",
        tall: true,
      },
      {
        src: teacherKarol,
        alt: "Teacher Karol segurando seu desenho de Halloween premiado e uma cesta de doces",
        caption: "Teacher Karol, vencedora do concurso de desenhos",
      },
      {
        src: desenho1,
        alt: "Desenho a lápis de uma personagem com olhos em espiral, vencedor do concurso de Halloween",
        caption: "Concurso de desenhos de Halloween",
      },
      {
        src: desenho2,
        alt: "Desenho colorido de uma palhaça com fundo lilás e fantasmas, vencedor do concurso de Halloween",
        caption: "Talento que a gente celebra",
      },
      {
        src: desenho3,
        alt: "Desenho em preto e branco de um personagem de óculos escuros, vencedor do concurso de Halloween",
        caption: "Parabéns pelo desenho!",
      },
    ],
  },

  faq: [
    {
      q: "Preciso saber alguma coisa antes de começar?",
      a: "Não. A gente conversa com você para entender seu nível e seus objetivos e indica a turma certa, seja você iniciante ou já tenha alguma base.",
    },
    {
      q: "Quais idades vocês atendem?",
      a: "Temos turmas para crianças, adolescentes e adultos. Cada turma tem a linguagem e o ritmo adequados à faixa etária.",
    },
    {
      q: "As aulas de japonês ensinam a escrita?",
      a: "Sim. Hiragana, katakana e kanji são apresentados passo a passo, junto com vocabulário, conversação e cultura japonesa.",
    },
    {
      q: "Vocês têm aulas online?",
      a: "Sim! Além das aulas presenciais em Piedade-SP, temos aulas online para alunos de qualquer lugar do Brasil e do mundo. Você só precisa de internet e de um computador, tablet ou celular.",
    },
    {
      q: "Quanto custa o curso?",
      a: "Os valores dependem do idioma e da turma. Chame a gente no WhatsApp para receber as condições atuais.",
    },
    {
      q: "Onde fica a escola?",
      a: "Estamos em Piedade-SP. Fale com a gente no WhatsApp para receber a localização e agendar uma visita. Mora longe? Você pode estudar com a gente online.",
    },
  ],

  contact: {
    title: "Vem ser VIP na Matamura",
    description:
      "Tire suas dúvidas e conheça as turmas: venha visitar a escola em Piedade-SP ou estude online de onde estiver. É só mandar uma mensagem.",
    photo: fachada,
    photoAlt: "Entrada da escola com a placa “Matamura Ensino de Idiomas”",
  },
} as const

export type Course = (typeof site.courses)[number]
