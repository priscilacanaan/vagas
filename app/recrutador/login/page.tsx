import { LoginForm } from "@/components/admin/LoginForm";

export default function RecruiterLoginPage() {
  return (
    <LoginForm area="recrutador" title="Área do recrutador" text="Acompanhe as vagas cadastradas à mão, da chegada até a publicação." button="Entrar" next="/recrutador" />
  );
}
