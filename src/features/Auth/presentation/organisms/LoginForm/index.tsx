"use client";

import Link from "next/link";
import { toast } from "sonner";

import { signIn } from "@commons/core/Auth/infrastructure/auth.hook";
import { FormField } from "@commons-ui/molecules/FormField";
import { Button, buttonVariants } from "@commons-ui/systems/button";
import { Input } from "@commons-ui/systems/input";
import { CakeMascot } from "../../molecules/CakeMascot";
import { useMascot } from "../../molecules/CakeMascot/useMascot";
import { PasswordInput } from "../../molecules/PasswordInput";
import { AuthCard } from "../../templates/Auth.template";
import { UNDERLINE, useAuthForm } from "../../useAuthForm";

export function LoginForm() {
  const { bind, errors, formError, busy, busyLabel, onSubmit, fromCheckout } = useAuthForm({ email: "", password: "" }, signIn);

  const { mascot, formProps, setPasswordVisible } = useMascot();

  return (
    <>
      <AuthCard title="Returning customers" art={<CakeMascot {...mascot} />} description="If you already have an account, please log in to continue.">
        <form noValidate onSubmit={onSubmit} {...formProps} className="grid gap-4">
          {fromCheckout && (
            <p role="status" className="bg-accent p-3 text-xs">
              Sign in to finish your order. We&apos;ll place it for you right after.
            </p>
          )}
          <FormField id="email" label="Email" error={errors.email}>
            {(field) => <Input {...field} {...bind("email")} type="email" autoComplete="email" placeholder="Enter email" required className={UNDERLINE} />}
          </FormField>
          <FormField id="password" label="Password" error={errors.password}>
            {(field) => <PasswordInput {...field} onVisibleChange={setPasswordVisible} {...bind("password")} autoComplete="current-password" placeholder="Enter password" required className={UNDERLINE} />}
          </FormField>
          <button
            type="button"
            className="justify-self-end rounded-sm text-[0.65rem] font-bold tracking-wider uppercase hover:underline"
            onClick={() => toast.info("Password reset isn't available yet.")}
          >
            Forgot password
          </button>
          {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
          <Button type="submit" className="cta" disabled={busy}>
            {busy ? busyLabel : "Login"}
          </Button>
        </form>
      </AuthCard>
      <AuthCard title="New customers" description="Create an account for seamless checkout experience & access to your order history.">
        <Link href={fromCheckout ? "/register?checkout=1" : "/register"} className={buttonVariants({ className: "cta w-full" })}>
          Register
        </Link>
      </AuthCard>
    </>
  );
}
