import LegalPage from "@/components/organisms/LegalPage/LegalPage";
import { SUPPORT } from "@/lib/legal/support";

export const metadata = { title: "Suporte — Forest Talk", description: "Contato e perguntas comuns sobre o Forest Talk.", alternates: { canonical: "/suporte" } };

export default function Page() {
  return <LegalPage {...SUPPORT} />;
}
