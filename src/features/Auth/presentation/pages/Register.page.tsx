import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@commons-ui/systems/skeleton";
import { RegisterForm } from "../organisms/RegisterForm";
import { AuthTemplate } from "../templates/Auth.template";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <AuthTemplate>
      <h1 className="sr-only">Create account</h1>
      <Suspense fallback={<Skeleton className="h-96" />}>
        <RegisterForm />
      </Suspense>
    </AuthTemplate>
  );
}
