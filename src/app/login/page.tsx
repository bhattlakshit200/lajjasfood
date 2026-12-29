import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth/AuthForm";

export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <AuthForm />
    </main>
type LoginPageProps = {
  searchParams: Promise<{ returnTo?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { returnTo } = await searchParams;
  const isLocalPath =
    returnTo?.startsWith("/") &&
    !returnTo.startsWith("//") &&
    !returnTo.startsWith("/\\");
  const destination = isLocalPath ? returnTo : undefined;

  redirect(
    destination
      ? `/sign-in/?redirect_url=${encodeURIComponent(destination)}`
      : "/sign-in/"
  );
}
