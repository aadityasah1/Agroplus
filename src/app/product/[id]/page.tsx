"use client";

import { useParams } from "next/navigation";

import { ProductDetailsView } from "@/components/product/product-details-view";
import { EmptyState } from "@/components/shared/empty-state";
import { useProducts } from "@/context/products-context";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const { getProductById } = useProducts();
  const product = getProductById(params.id);

  if (!product) {
    return (
      <div className="container-shell py-8 sm:py-10">
        <EmptyState
          title="This product is no longer available"
          description="It may have been removed by the farmer or is currently out of the live catalog."
          actionLabel="Back to shop"
          href="/shop"
        />
      </div>
    );
  }

  return <ProductDetailsView product={product} />;
}
