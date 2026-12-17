import { OWNER } from "@/lib/site";

export const PRIVACY = {
  title: "Política de Privacidade",
  updated: "[DATA DA PUBLICAÇÃO]",
  intro: `Esta política explica quais dados o aplicativo Forest Talk usa, para quê, com quem são compartilhados e como você pode controlá-los. Ela segue a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018). Responsável: ${OWNER.name}, ${OWNER.doc}. Site: ${OWNER.site}. Contato: ${OWNER.email}.`,
  sections: [
    { h: "1. Quais dados tratamos", p: ["Tratamos só o necessário para o app funcionar:"], ul: [
      "Identificador de dispositivo / conta anônima: o app cria um identificador para você usar sem cadastro com e-mail ou senha. Ele liga seu progresso ao aparelho.",
      "Nome de exibição: o apelido que você escolhe no perfil. Recomendamos não usar o nome completo.",
      "Progresso e moedas: fases concluídas, estrelas, idioma ativo, moedas, vidas, itens de ajuda, animais e trajes desbloqueados.",
      "Compras e assinaturas: o estado do seu plano (Sem anúncios ou Premium) e das compras de moedas. O pagamento é feito pela loja e não temos acesso aos dados do seu cartão.",
      "Dados técnicos: informações básicas de funcionamento e segurança, como tipo de aparelho e erros do app.",
    ] },
    { h: "2. Microfone e voz", p: [
      "O microfone só é usado quando você toca para falar: no jogo de Pronúncia e na conversa por voz com o Professor de IA. O reconhecimento de voz transforma sua fala em texto para conferir se você acertou ou para responder à conversa. O app não grava o microfone em segundo plano. Você pode negar ou retirar a permissão nas configurações do aparelho e continuar usando os demais jogos.",
    ] },
    { h: "3. Serviços de IA e voz de terceiros", p: [
      "No Professor de IA, o texto que você digita e o texto da sua fala (e, quando aplicável, o áudio) são enviados à nossa API e a provedores de inteligência artificial e de voz, como a OpenAI (geração das respostas) e a ElevenLabs (voz do professor e das músicas). Eles processam o conteúdo para devolver a resposta e têm suas próprias políticas de privacidade. Não escreva dados pessoais sensíveis nas conversas. Esses recursos são do plano Premium.",
    ] },
    { h: "4. Anúncios", p: [
      "No plano gratuito, o app exibe anúncios do Google AdMob. O AdMob pode usar identificadores de publicidade do aparelho para exibir e medir anúncios. Em aparelhos de crianças, os anúncios são configurados como conteúdo adequado ao público infantil e sem personalização. O plano Sem anúncios remove a publicidade.",
    ] },
    { h: "5. Compras e assinaturas", p: [
      "Compras e assinaturas são processadas pelo Google Play ou pela App Store, com apoio da RevenueCat, que confirma o status das compras para liberar o que você pagou. Para cancelar ou pedir reembolso, use as configurações de assinaturas da sua loja.",
    ] },
    { h: "6. Crianças", p: [
      "O Forest Talk pode ser usado por crianças. Não pedimos nome completo, e-mail, telefone, endereço ou localização, e não coletamos dados pessoais além do necessário para o funcionamento do app. Não vendemos dados nem criamos perfis para publicidade direcionada a crianças. Crianças devem usar o app com a supervisão de um responsável, que pode ser quem faz compras e controla as permissões do aparelho. Responsáveis podem pedir a exclusão dos dados a qualquer momento (seção 9).",
    ] },
    { h: "7. Para que usamos os dados e base legal", p: [
      "Usamos os dados para executar o app (progresso, moedas, planos), prestar os recursos que você pede (voz e IA), manter a segurança, exibir anúncios no plano gratuito e cumprir obrigações legais. As bases legais são a execução do serviço, o cumprimento de obrigação legal, o legítimo interesse e, para crianças, o consentimento de um dos pais ou responsável (art. 14 da LGPD).",
    ] },
    { h: "8. Retenção", p: [
      "Guardamos seus dados enquanto a conta anônima existir e for necessária para o serviço. Pedidos de exclusão são atendidos conforme a LGPD, e podemos manter apenas o que a lei exigir (por exemplo, registros de compras). Prazo para dados em cópias de segurança: [PRAZO DE RETENÇÃO].",
    ] },
    { h: "9. Seus direitos e exclusão de dados", p: [
      `Pela LGPD, você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade, informação sobre compartilhamento e a exclusão dos dados. Para pedir a exclusão do seu progresso e da sua conta, envie e-mail para ${OWNER.email} com o assunto "Exclusão de dados" e, se possível, o identificador do app (em Perfil ou Configurações). Responderemos no prazo legal.`,
    ] },
    { h: "10. Segurança e transferência internacional", p: [
      "Usamos conexão segura (HTTPS) e limitamos o acesso aos dados. Alguns provedores (OpenAI, ElevenLabs, Google, RevenueCat) podem processar dados fora do Brasil, com salvaguardas previstas na LGPD.",
    ] },
    { h: "11. Mudanças e contato", p: [
      `Podemos atualizar esta política e avisaremos no app ou no site quando houver mudanças relevantes. Dúvidas ou pedidos: ${OWNER.email}. Encarregado de dados: [NOME DO RESPONSÁVEL/EMPRESA OU ENCARREGADO].`,
    ] },
  ],
};
