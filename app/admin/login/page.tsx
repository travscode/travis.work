import { redirect } from "next/navigation";
import AuthForm from "@/components/admin/AuthForm";
import { logInAction } from "@/app/admin/actions";
import { currentUser, hasUsers } from "@/lib/cms/auth";

export default async function LoginPage() {
  if (!(await hasUsers())) redirect("/admin/signup");
  if (await currentUser()) redirect("/admin");
  return <AuthForm action={logInAction} mode="login" />;
}
