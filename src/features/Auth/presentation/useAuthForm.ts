"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { ApiError } from "@commons/services/http.service";
import { errorMessage } from "@commons/utils/errorMessage";
import { shake } from "@commons/utils/shake";
import { useCheckout } from "@features/Checkout/infrastructure/checkout.hook";
import { pendingCheckoutStore } from "@features/Checkout/infrastructure/checkout.storage";

/** Shared behaviour of the sign-in and register forms. */
export function useAuthForm<T extends Record<string, string>>(
  initial: T,
  authenticate: (values: T) => Promise<void>,
) {
  const router = useRouter();
  const fromCheckout = useSearchParams().get("checkout") === "1";
  const { submit } = useCheckout();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  const bind = (name: keyof T & string) => ({
    name,
    value: values[name],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      setValues((current) => ({ ...current, [name]: event.target.value }));
      setErrors((current) => ({ ...current, [name]: "" }));
    },
  });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setFormError("");

    const invalid: Record<string, string> = {};
    for (const [name, value] of Object.entries(values)) {
      if (!value.trim()) invalid[name] = "This field is required.";
    }
    if (!invalid.email && !/^\S+@\S+\.\S+$/.test(values.email)) {
      invalid.email = "Enter a valid email address.";
    }
    setErrors(invalid);
    const firstInvalid = Object.keys(invalid)[0];
    if (firstInvalid) {
      shake(form);
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setBusy(true);
    try {
      await authenticate(values);
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(Object.fromEntries(error.fieldErrors.map((item) => [item.error, item.message])));
      }
      setFormError(errorMessage(error));
      shake(form);
      setBusy(false);
      return;
    }

    // Signed in. Finish the checkout that sent the customer here.
    const pending = fromCheckout ? pendingCheckoutStore.get() : null;
    if (pending) {
      setPlacingOrder(true);
      await submit(pending); // opens the cart on the confirmation or the error
      setPlacingOrder(false);
    }
    setValues(initial);
    setBusy(false);
    router.replace("/");
  }

  const busyLabel = placingOrder ? "Placing your order…" : "Please wait…";

  return { values, bind, errors, formError, busy, busyLabel, onSubmit, fromCheckout };
}

export const UNDERLINE = "h-10 rounded-none border-0 border-b bg-transparent px-0";
