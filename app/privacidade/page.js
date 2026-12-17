import LegalPage from "@/components/organisms/LegalPage/LegalPage";
import { PRIVACY } from "@/lib/legal/privacy";

export const metadata = { title: "Política de Privacidade — Forest Talk", description: "Quais dados o Forest Talk usa, para quê e como pedir a exclusão (LGPD).", alternates: { canonical: "/privacidade" } };

export default function Page() {
  return <LegalPage {...PRIVACY} />;
}
