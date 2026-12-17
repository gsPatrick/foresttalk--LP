import { OWNER } from "@/lib/site";

export const SUPPORT = {
  title: "Suporte",
  intro: `Precisa de ajuda com o Forest Talk? Escreva para ${OWNER.email} ou ligue para ${OWNER.phone}. Conte o que aconteceu, o modelo do aparelho e, se puder, uma captura de tela.`,
  sections: [
    { h: "Como cancelo minha assinatura?", p: ["Pela loja: no Google Play, abra Pagamentos e assinaturas > Assinaturas; na App Store, abra Ajustes > seu nome > Assinaturas. Escolha o Forest Talk e cancele antes da renovação."] },
    { h: "Paguei e não liberou o plano ou as moedas", p: ["Abra o app e use a opção de restaurar compras. Se não resolver, escreva para o suporte com o comprovante da loja."] },
    { h: "Perdi meu progresso", p: ["O progresso fica ligado ao seu aparelho. Se você trocou de aparelho ou reinstalou o app, escreva para o suporte com os detalhes."] },
    { h: "O microfone não funciona no jogo de Pronúncia", p: ["Confira nas configurações do aparelho se o Forest Talk tem permissão de microfone e de reconhecimento de voz. Os outros jogos funcionam sem microfone."] },
    { h: "Como excluo meus dados?", p: [`Envie e-mail para ${OWNER.email} com o assunto "Exclusão de dados". Veja mais na Política de Privacidade (/privacidade).`] },
    { h: "Quais idiomas e jogos existem?", p: ["13 idiomas (inglês, espanhol, francês, italiano, russo, alemão, tailandês, japonês, chinês, árabe, coreano, persa e polonês) e 5 jogos: Verdadeiro ou Falso, Pares, Tradução, Pronúncia e Imagem."] },
    { h: "Contato", p: [`${OWNER.name} · ${OWNER.email} · ${OWNER.phone} · ${OWNER.site}`] },
  ],
};
