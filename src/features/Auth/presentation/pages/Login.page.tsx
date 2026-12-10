import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@commons-ui/systems/skeleton";
import { LoginForm } from "../organisms/LoginForm";
import { AuthTemplate } from "../templates/Auth.template";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthTemplate>
      <h1 className="sr-only">Sign in</h1>
      <Suspense fallback={<Skeleton className="h-96" />}>
        <LoginForm />
      </Suspense>
    </AuthTemplate>
  );
}
