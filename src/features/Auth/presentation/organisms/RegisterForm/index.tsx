"use client";

import Link from "next/link";
import { useState } from "react";

import { signUp } from "@commons/core/Auth/infrastructure/auth.hook";
import { FormField } from "@commons-ui/molecules/FormField";
import { Button } from "@commons-ui/systems/button";
import { Checkbox } from "@commons-ui/systems/checkbox";
import { Input } from "@commons-ui/systems/input";
import { CakeMascot } from "../../molecules/CakeMascot";
import { useMascot } from "../../molecules/CakeMascot/useMascot";
import { PasswordInput } from "../../molecules/PasswordInput";
import { AuthCard } from "../../templates/Auth.template";
import { UNDERLINE, useAuthForm } from "../../useAuthForm";

const PASSWORD_RULES = [
  { label: "8 characters", test: (value: string) => value.length >= 8 },
  { label: "Upper and lower case", test: (value: string) => /[a-z]/.test(value) && /[A-Z]/.test(value) },
  { label: "Number", test: (value: string) => /\d/.test(value) },
];

export function RegisterForm() {
  const { values, bind, errors, formError, busy, busyLabel, onSubmit, fromCheckout } = useAuthForm(
    { email: "", password: "", first_name: "", last_name: "" },
    signUp,
  );
  // The API has no field for this, so the choice is not sent anywhere.
  const [subscribe, setSubscribe] = useState(false);
  const passwordOk = PASSWORD_RULES.every((rule) => rule.test(values.password));
  const complete = passwordOk && Object.values(values).every((value) => value.trim());

  const { mascot, formProps, setPasswordVisible } = useMascot();

  return (
    <AuthCard title="New customers" art={<CakeMascot {...mascot} />} description="Create an account for seamless checkout experience & access to your order history.">
      <form noValidate onSubmit={onSubmit} {...formProps} className="grid gap-4">
        <FormField id="email" label="Email" error={errors.email}>
          {(field) => <Input {...field} {...bind("email")} type="email" autoComplete="email" placeholder="Enter email" required className={UNDERLINE} />}
        </FormField>
        <FormField id="password" label="Create password" error={errors.password}>
          {(field) => <PasswordInput {...field} onVisibleChange={setPasswordVisible} {...bind("password")} autoComplete="new-password" placeholder="Enter password" required className={UNDERLINE} />}
        </FormField>
        <div className="text-xs">
          <p>Password must contain:</p>
          <ul className="mt-1 grid gap-0.5">
            {PASSWORD_RULES.map((rule) => {
              const met = rule.test(values.password);
              return (
                <li key={rule.label} className={`flex items-center gap-1.5 transition-colors ${met ? "text-primary" : "text-muted-foreground"}`}>
                  {met ? (
                    // The tick draws itself the moment the rule is met.
                    <svg aria-hidden viewBox="0 0 24 24" className="size-3 fill-none stroke-current stroke-[3.5]">
                      <path d="M4 12.5 9.5 18 20 6.5" pathLength={1} strokeDasharray={1} strokeLinecap="round" className="motion-safe:animate-[draw_400ms_ease-out_both]" />
                    </svg>
                  ) : (
                    <span aria-hidden className="w-3 text-center">·</span>
                  )}
                  {rule.label}
                  <span className="sr-only">{met ? "(met)" : "(not met)"}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField id="first_name" label="First name" error={errors.first_name}>
            {(field) => <Input {...field} {...bind("first_name")} autoComplete="given-name" placeholder="Enter first name" required className={UNDERLINE} />}
          </FormField>
          <FormField id="last_name" label="Last name" error={errors.last_name}>
            {(field) => <Input {...field} {...bind("last_name")} autoComplete="family-name" placeholder="Enter last name" required className={UNDERLINE} />}
          </FormField>
        </div>
        <label className="flex items-start gap-2 text-xs">
          <Checkbox checked={subscribe} onCheckedChange={setSubscribe} />
          Send me latest info &amp; promotions about Union Bakery
        </label>
        {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
        <Button type="submit" className="cta" disabled={!complete || busy}>
          {busy ? busyLabel : "Register"}
        </Button>
        <p className="text-center text-xs">
          By signing up, you agree to our <strong>Terms of Service</strong> and <strong>Privacy Policy</strong>.
        </p>
        <p className="text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link href={fromCheckout ? "/login?checkout=1" : "/login"} className="font-semibold text-primary underline">Log in</Link>
        </p>
      </form>
    </AuthCard>
  );
}
