import { LoginForm } from "@/components/admin/LoginForm";

export default function LoginPage() {
  return <LoginForm area="admin" title="Área restrita" button="Entrar no painel" next="/admin" />;
}
