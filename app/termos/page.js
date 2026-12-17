import LegalPage from "@/components/organisms/LegalPage/LegalPage";
import { TERMS } from "@/lib/legal/terms";

export const metadata = { title: "Termos de Uso — Forest Talk", description: "Regras de uso do aplicativo Forest Talk.", alternates: { canonical: "/termos" } };

export default function Page() {
  return <LegalPage {...TERMS} />;
}
