import { Address } from "@/lib/types";

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const buildAddressId = (address: Omit<Address, "id">) =>
  `${slugify(address.label)}-${slugify(address.line1)}-${slugify(address.pinCode)}`.slice(0, 120);
