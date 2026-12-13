"use client";

import { format, parseISO } from "date-fns";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarIcon, InfoIcon } from "lucide-react";

import { useSession } from "@commons/core/Auth/infrastructure/auth.hook";
import { FormField } from "@commons-ui/molecules/FormField";
import { Button } from "@commons-ui/systems/button";
import { Calendar } from "@commons-ui/systems/calendar";
import { Input } from "@commons-ui/systems/input";
import { Popover, PopoverContent, PopoverTrigger } from "@commons-ui/systems/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@commons-ui/systems/select";
import { useCart } from "@features/Cart/infrastructure/cart.hook";
import { COUNTRY_CODES, maxPhoneDigits, splitPhone } from "@features/Checkout/domain/checkout.phone";
import {
  DELIVERY_TIMES,
  earliestDeliveryDate,
  validateDelivery,
  type DeliveryDetails,
  type DeliveryErrors,
} from "@features/Checkout/domain/checkout.validation";
import { useCheckout } from "@features/Checkout/infrastructure/checkout.hook";
import { pendingCheckoutStore } from "@features/Checkout/infrastructure/checkout.storage";

const EMPTY: DeliveryDetails = { deliveryDate: "", deliveryTime: "", phone: "" };
const UNDERLINE = "h-10 w-full rounded-none border-0 border-b bg-transparent px-0";

export function DeliveryForm({ error }: { error?: string }) {
  const router = useRouter();
  const isGuest = !useSession();
  const { cart, isMutating, setOpen, setView } = useCart();
  const { submit, isSubmitting } = useCheckout();
  // Prefill after a failed or interrupted checkout. Only rendered in the browser.
  const [details, setDetails] = useState(() => pendingCheckoutStore.get() ?? EMPTY);
  const [errors, setErrors] = useState<DeliveryErrors>({});
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [countryCode, setCountryCode] = useState(() => splitPhone(details.phone).code);
  const phoneNumber = splitPhone(details.phone, countryCode).number;
  const hasSoldOutLine = cart?.lines.nodes.some((line) => !line.merchandise.availableForSale);
  const complete = details.deliveryDate && details.deliveryTime && details.phone;
  const selectedDate = details.deliveryDate ? parseISO(details.deliveryDate) : undefined;

  function change(field: keyof DeliveryDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  // Saved as one international number, e.g. +6281234567890.
  function changePhone(value: string, selectedCode = countryCode) {
    const { code, number } = splitPhone(value, selectedCode);
    const digits = number.slice(0, maxPhoneDigits(code));
    setCountryCode(code);
    change("phone", digits ? code + digits : "");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateDelivery(details);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setView({ name: "delivery" }); // clears an earlier error
    const outcome = await submit(details);
    if (outcome === "login-required") {
      setOpen(false);
      router.push("/login?checkout=1");
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 animate-in flex-col fade-in slide-in-from-right-4">
      <div className="grid flex-1 content-start gap-5 overflow-y-auto px-4">
        <FormField id="deliveryDate" label="Delivery date" error={errors.deliveryDate}>
          {(field) => (
            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger
                {...field}
                className={`${UNDERLINE} flex items-center justify-between text-sm outline-none focus-visible:border-ring`}
              >
                <span className={selectedDate ? undefined : "text-muted-foreground"}>
                  {selectedDate ? format(selectedDate, "MMMM do, yyyy") : "Pick a date"}
                </span>
                <CalendarIcon aria-hidden className="size-4" />
              </PopoverTrigger>
              <PopoverContent align="start" className="w-auto p-0">
                <Calendar
                  mode="single"
                  autoFocus
                  selected={selectedDate}
                  defaultMonth={selectedDate ?? parseISO(earliestDeliveryDate())}
                  disabled={{ before: parseISO(earliestDeliveryDate()) }}
                  onSelect={(date) => {
                    change("deliveryDate", date ? format(date, "yyyy-MM-dd") : "");
                    setCalendarOpen(false);
                  }}
                />
              </PopoverContent>
            </Popover>
          )}
        </FormField>
        <FormField id="deliveryTime" label="Delivery time" error={errors.deliveryTime}>
          {(field) => (
            <Select value={details.deliveryTime || null} onValueChange={(value) => change("deliveryTime", String(value ?? ""))}>
              <SelectTrigger {...field} className={`${UNDERLINE} data-[size=default]:h-10`}>
                <SelectValue placeholder="Pick a time" />
              </SelectTrigger>
              <SelectContent>
                {DELIVERY_TIMES.map((time) => <SelectItem key={time} value={time}>{time}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </FormField>
        <FormField
          id="phone"
          label="Phone number"
          error={errors.phone}
          hint="We'll use this number to reach you about your delivery."
        >
          {(field) => (
            <div className="flex gap-3">
              <Select value={countryCode} onValueChange={(value) => changePhone(phoneNumber, String(value))}>
                <SelectTrigger aria-label="Country code" className={`${UNDERLINE} w-20 shrink-0 data-[size=default]:h-10`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="min-w-48">
                  {COUNTRY_CODES.map(({ code, country }) => (
                    <SelectItem key={code} value={code}>{code} {country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                {...field}
                type="tel"
                required
                inputMode="numeric"
                autoComplete="tel-national"
                className={UNDERLINE}
                placeholder="81234567890"
                value={phoneNumber}
                onChange={(event) => changePhone(event.target.value)}
              />
            </div>
          )}
        </FormField>
      </div>
      <div className="p-4">
        {error && (
          <p role="alert" className="mb-3 bg-destructive/10 p-3 text-xs text-destructive">
            <strong>Checkout failed.</strong> {error}
          </p>
        )}
        {isGuest && (
          <p id="sign-in-notice" className="mb-3 flex gap-2 bg-accent p-3 text-xs">
            <InfoIcon aria-hidden className="size-4 shrink-0" />
            You&apos;ll sign in next. Your cart and delivery details are saved.
          </p>
        )}
        <Button aria-describedby={isGuest ? "sign-in-notice" : undefined} type="submit" className="cta w-full" disabled={!complete || isSubmitting || isMutating || hasSoldOutLine}>
          {isSubmitting ? "Placing your order…" : isGuest ? "Sign in to checkout" : "Proceed to checkout"}
        </Button>
      </div>
    </form>
  );
}
