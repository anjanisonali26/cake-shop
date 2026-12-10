export type DeliveryDetails = {
  deliveryDate: string;
  deliveryTime: string;
  phone: string;
};

export type DeliveryErrors = Partial<Record<keyof DeliveryDetails, string>>;

export const DELIVERY_TIMES = [
  "11AM - 2PM",
  "3PM - 5PM",
  "6PM - 8PM",
] as const;

/** Local date as YYYY-MM-DD. Orders need at least one day to prepare. */
export function earliestDeliveryDate(now = new Date()) {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function validateDelivery(details: DeliveryDetails): DeliveryErrors {
  const errors: DeliveryErrors = {};
  if (!details.deliveryDate) {
    errors.deliveryDate = "Choose a delivery date.";
  } else if (details.deliveryDate < earliestDeliveryDate()) {
    errors.deliveryDate = "The earliest delivery is tomorrow.";
  }
  if (!details.deliveryTime) errors.deliveryTime = "Choose a delivery time.";
  if (!/^\+?\d{8,15}$/.test(details.phone.replace(/[\s-]/g, ""))) {
    errors.phone = "Enter a phone number with 8 to 15 digits.";
  }
  return errors;
}
