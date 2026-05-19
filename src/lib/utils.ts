import { Product } from "@/lib/types";

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(date));

export const deliveryCharge = (subtotal: number) => {
  if (subtotal >= 600) {
    return 0;
  }

  if (subtotal >= 299) {
    return 29;
  }

  return 49;
};

export const filterProducts = ({
  items,
  search,
  category,
  organic,
  maxPrice,
  city
}: {
  items: Product[];
  search: string;
  category: string;
  organic: string;
  maxPrice: number;
  city?: string;
}) => {
  const term = search.trim().toLowerCase();

  return items.filter((product) => {
    const matchesSearch =
      term.length === 0 ||
      [
        product.name,
        product.shortDescription,
        product.farmer.name,
        product.farmer.farmName,
        product.category
      ]
        .join(" ")
        .toLowerCase()
        .includes(term);

    const matchesCategory = category === "All" || product.category === category;
    const matchesOrganic =
      organic === "all" ||
      (organic === "organic" && product.organic) ||
      (organic === "non-organic" && !product.organic);
    const matchesPrice = product.price <= maxPrice;
    const matchesCity = !city || product.cityAvailability.includes(city);

    return matchesSearch && matchesCategory && matchesOrganic && matchesPrice && matchesCity;
  });
};
