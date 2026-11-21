import { redirect } from "next/navigation";
import AuthForm from "@/components/admin/AuthForm";
import { signUpAction } from "@/app/admin/actions";
import { hasUsers } from "@/lib/cms/auth";

// Only open while there are no accounts: the first person to sign up is the admin
export default async function SignupPage() {
  if (await hasUsers()) redirect("/admin/login");
  return <AuthForm action={signUpAction} mode="signup" />;
}
