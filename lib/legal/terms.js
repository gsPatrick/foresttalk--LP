import { OWNER } from "@/lib/site";

export const TERMS = {
  title: "Termos de Uso",
  updated: "17 de dezembro de 2026",
  intro: `Ao usar o Forest Talk você concorda com estes termos. O app é oferecido por ${OWNER.name} (${OWNER.doc}). Contato: ${OWNER.email} · ${OWNER.phone}.`,
  sections: [
    { h: "1. O que é o Forest Talk", p: ["Um aplicativo para aprender idiomas por meio de jogos, aulas com Professor de IA, músicas e uma coleção de animais, para adolescentes (a partir de 13 anos) e adultos."] },
    { h: "2. Uso do app", p: ["Você pode usar o app para fins pessoais e educacionais. Não é permitido tentar burlar o app, copiar ou revender o conteúdo, ou usar os recursos de IA para fins ilegais ou ofensivos. Menores de idade devem usar o app com a ciência e a supervisão de um responsável."] },
    { h: "3. Conta anônima e progresso", p: ["O app usa um identificador anônimo ligado ao seu aparelho. Trocar de aparelho ou desinstalar o app pode fazer você perder o progresso, salvo recursos de restauração oferecidos pelo app."] },
    { h: "4. Planos, assinaturas e moedas", p: ["O app é gratuito, com anúncios. Os planos Sem anúncios e Premium são assinaturas de 1, 3 ou 6 meses, cobradas pelo Google Play ou pela App Store e renovadas automaticamente até o cancelamento. Cancele nas configurações de assinaturas da loja, antes da renovação. Moedas e pacotes são compras opcionais, usadas dentro do app (trajes, vidas e ajudas), e não têm valor em dinheiro. Reembolsos seguem as regras da loja."] },
    { h: "5. Professor de IA", p: ["As respostas do Professor de IA são geradas automaticamente e podem conter erros. Use como apoio de estudo, não como orientação profissional. Não envie dados pessoais sensíveis."] },
    { h: "6. Propriedade intelectual", p: ["O app, os personagens, as ilustrações, os textos e as músicas pertencem a seus titulares e são protegidos por lei. Você recebe uma licença pessoal e limitada de uso."] },
    { h: "7. Disponibilidade e responsabilidade", p: ["Buscamos manter o app funcionando, mas ele pode ficar indisponível por manutenção ou falhas de terceiros. Não garantimos resultados de aprendizado específicos. Nada nestes termos limita direitos do consumidor previstos em lei."] },
    { h: "8. Privacidade", p: ["O tratamento de dados está descrito na Política de Privacidade, disponível em /privacidade."] },
    { h: "9. Mudanças e foro", p: ["Podemos atualizar estes termos e avisaremos sobre mudanças relevantes. Fica eleito o foro do domicílio do consumidor, conforme a legislação brasileira. Dúvidas: " + OWNER.email + "."] },
  ],
};
