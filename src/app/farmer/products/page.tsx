"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

import { Button } from "@/components/shared/button";
import { EmptyState } from "@/components/shared/empty-state";
import { ProductImage } from "@/components/shared/product-image";
import { useAuth } from "@/context/auth-context";
import { useProducts } from "@/context/products-context";
import { useToast } from "@/context/toast-context";
import { storage } from "@/lib/firebase/client";
import { Category, Unit } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

type ImageMode = "url" | "upload";

type ProductFormState = {
  name: string;
  price: string;
  quantityLabel: string;
  unit: Unit;
  category: Category;
  description: string;
  organic: boolean;
  stock: string;
  imageUrl: string;
  imageFile: File | null;
  imagePreview: string;
  imageMode: ImageMode;
};

const initialForm: ProductFormState = {
  name: "",
  price: "",
  quantityLabel: "",
  unit: "kg",
  category: "Vegetables",
  description: "",
  organic: false,
  stock: "",
  imageUrl: "",
  imageFile: null,
  imagePreview: "",
  imageMode: "url"
};

export default function FarmerProductsPage() {
  const { currentFarmer } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const farmerProducts = products.filter((product) => product.farmer.id === currentFarmer?.id);
  const { showToast } = useToast();
  const [form, setForm] = useState<ProductFormState>(initialForm);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setForm(initialForm);
    setEditingProductId(null);
    setIsSubmitting(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    setForm((current) => ({
      ...current,
      imageFile: file,
      imagePreview: previewUrl,
      imageUrl: ""
    }));
  };

  const uploadImageFile = async (file: File): Promise<string> => {
    const uploadTask = (async () => {
      // Convert File to Data URL for more robust upload
      const reader = new FileReader();
      const dataUrlPromise = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const dataUrl = await dataUrlPromise;
      const { uploadString } = await import("firebase/storage");
      
      const storageRef = ref(storage, `products/${Date.now()}-${file.name}`);
      await uploadString(storageRef, dataUrl, "data_url");
      return await getDownloadURL(storageRef);
    })();

    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Image upload timed out (30s). This usually means Firebase Storage is not enabled in your console or your network is blocking the connection.")), 30000)
    );

    try {
      return await (Promise.race([uploadTask, timeout]) as Promise<string>);
    } catch (err: any) {
      console.error("Storage upload error:", err);
      throw err;
    }
  };

  const submitProduct = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      let finalImageUrl = form.imageUrl.trim();

      // Step 1: Upload Image
      if (form.imageMode === "upload" && form.imageFile) {
        showToast("Uploading...", "Sending your image to the server.");
        try {
          finalImageUrl = await uploadImageFile(form.imageFile);
        } catch (uploadErr: any) {
          showToast("Upload Failed", uploadErr.message || "Could not upload image.");
          setIsSubmitting(false);
          return;
        }
      }

      // Step 2: Save to Database
      showToast("Saving...", "Recording your product details.");
      const payload = {
        name: form.name,
        price: Number(form.price),
        quantityLabel: form.quantityLabel,
        unit: form.unit,
        category: form.category,
        description: form.description,
        organic: form.organic,
        stock: Number(form.stock),
        imageUrl: finalImageUrl || ""
      };

      const dbTask = editingProductId
        ? updateProduct(editingProductId, payload)
        : addProduct(payload);

      const dbTimeout = new Promise<void>((_, reject) =>
        setTimeout(() => reject(new Error("Database operation timed out (10s).")), 10000)
      );

      await Promise.race([dbTask, dbTimeout]);

      resetForm();
    } catch (err: any) {
      console.error("Product submission error:", err);
      showToast(
        "Submission Failed",
        err.message || "An unexpected error occurred while saving your product."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    form.name.trim() &&
    form.price &&
    form.quantityLabel.trim() &&
    form.description.trim() &&
    form.stock;

  const activePreview =
    form.imageMode === "upload"
      ? form.imagePreview
      : form.imageUrl.trim();

  return (
    <div className="grid gap-6 xl:grid-cols-[440px_minmax(0,1fr)]">
      {/* ── Product Form ── */}
      <section className="card-surface space-y-6 p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">
            Products
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
            {editingProductId ? "Edit product" : "Add new product"}
          </h2>
        </div>

        <div className="grid gap-4">
          {/* Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Product Name
            </label>
            <input
              className="input-premium"
              placeholder="e.g. Baby Spinach"
              value={form.name}
              onChange={(e) => setForm((c) => ({ ...c, name: e.target.value }))}
            />
          </div>

          {/* Price + Stock */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Price (₹)
              </label>
              <input
                className="input-premium"
                placeholder="e.g. 45"
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => setForm((c) => ({ ...c, price: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Stock Quantity
              </label>
              <input
                className="input-premium"
                placeholder="e.g. 50"
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => setForm((c) => ({ ...c, stock: e.target.value }))}
              />
            </div>
          </div>

          {/* Quantity label + Unit */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Quantity Label
              </label>
              <input
                className="input-premium"
                placeholder="e.g. 250 g"
                value={form.quantityLabel}
                onChange={(e) => setForm((c) => ({ ...c, quantityLabel: e.target.value }))}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Unit
              </label>
              <select
                className="input-premium"
                value={form.unit}
                onChange={(e) => setForm((c) => ({ ...c, unit: e.target.value as Unit }))}
              >
                {["kg", "g", "litre", "unit", "pack"].map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Category
            </label>
            <select
              className="input-premium"
              value={form.category}
              onChange={(e) => setForm((c) => ({ ...c, category: e.target.value as Category }))}
            >
              {["Fruits", "Vegetables", "Grains", "Dairy", "Spices"].map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Description
            </label>
            <textarea
              className="input-premium min-h-28 resize-none"
              placeholder="Describe your product — freshness, sourcing, uses…"
              value={form.description}
              onChange={(e) => setForm((c) => ({ ...c, description: e.target.value }))}
            />
          </div>

          {/* Farmer (read-only) */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold text-slate-400">Listed by</p>
            <p className="text-sm font-semibold text-slate-700">
              {currentFarmer?.name ?? ""} · {currentFarmer?.farmName ?? ""}
            </p>
          </div>

          {/* ── Image section with dual-mode toggle ── */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Product Image
            </label>

            {/* Toggle tabs */}
            <div className="flex rounded-2xl border border-slate-200 bg-slate-50 p-1 text-sm">
              <button
                type="button"
                onClick={() => setForm((c) => ({ ...c, imageMode: "upload", imageUrl: "" }))}
                className={`flex-1 rounded-xl px-4 py-2 font-semibold transition-all duration-200 ${
                  form.imageMode === "upload"
                    ? "bg-white text-emerald-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                📁 Upload from Device
              </button>
              <button
                type="button"
                onClick={() =>
                  setForm((c) => ({
                    ...c,
                    imageMode: "url",
                    imageFile: null,
                    imagePreview: ""
                  }))
                }
                className={`flex-1 rounded-xl px-4 py-2 font-semibold transition-all duration-200 ${
                  form.imageMode === "url"
                    ? "bg-white text-emerald-700 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                🔗 Paste Image URL
              </button>
            </div>

            {/* Upload mode */}
            {form.imageMode === "upload" && (
              <div className="space-y-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/50 px-4 py-5 text-sm font-semibold text-emerald-700 transition-all hover:border-emerald-400 hover:bg-emerald-50"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {form.imageFile ? form.imageFile.name : "Choose image file…"}
                </button>
                {form.imagePreview && (
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200">
                    <Image
                      src={form.imagePreview}
                      alt="Preview"
                      width={400}
                      height={200}
                      className="h-40 w-full object-cover"
                      unoptimized
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((c) => ({
                          ...c,
                          imageFile: null,
                          imagePreview: ""
                        }))
                      }
                      className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* URL mode */}
            {form.imageMode === "url" && (
              <div className="space-y-2">
                <input
                  className="input-premium"
                  placeholder="https://example.com/image.jpg"
                  value={form.imageUrl}
                  onChange={(e) => setForm((c) => ({ ...c, imageUrl: e.target.value }))}
                />
                {activePreview && (
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activePreview}
                      alt="Preview"
                      className="h-40 w-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Organic toggle */}
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 transition-colors hover:border-emerald-300 hover:bg-emerald-50">
            <div className="relative">
              <input
                type="checkbox"
                checked={form.organic}
                onChange={(e) => setForm((c) => ({ ...c, organic: e.target.checked }))}
                className="sr-only"
              />
              <div
                className={`h-6 w-11 rounded-full transition-colors duration-200 ${
                  form.organic ? "bg-emerald-500" : "bg-slate-300"
                }`}
              >
                <div
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
                    form.organic ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Mark as Organic</p>
              <p className="text-xs text-slate-400">Certified organic produce</p>
            </div>
          </label>

          {/* Submit buttons */}
          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              onClick={() => void submitProduct()}
              disabled={!isFormValid || isSubmitting}
              className="flex-1"
            >
              {isSubmitting
                ? "Saving…"
                : editingProductId
                ? "Save Changes"
                : "Add Product"}
            </Button>
            {editingProductId && (
              <Button variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* ── Product Catalog ── */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">
            Catalog
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
            Your farm products
          </h2>
          {farmerProducts.length > 0 && (
            <p className="mt-1 text-sm text-slate-500">
              {farmerProducts.length} product{farmerProducts.length !== 1 ? "s" : ""} listed
            </p>
          )}
        </div>

        {farmerProducts.length === 0 ? (
          <EmptyState
            title="No products yet"
            description="Create your first listing to make it available in the customer shop."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {farmerProducts.map((product) => (
              <article key={product.id} className="card-surface overflow-hidden space-y-4 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <ProductImage product={product} className="min-h-44" />
                <div>
                  <h3 className="text-lg font-bold text-slate-950">{product.name}</h3>
                  <p className="text-sm text-slate-500">
                    {formatCurrency(product.price)} · {product.quantityLabel} · {product.stock} in stock
                  </p>
                  {product.organic && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      🌿 Organic
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setEditingProductId(product.id);
                      setForm({
                        name: product.name,
                        price: String(product.price),
                        quantityLabel: product.quantityLabel,
                        unit: product.unit,
                        category: product.category,
                        description: product.description,
                        organic: product.organic,
                        stock: String(product.stock),
                        imageUrl: product.image.src ?? "",
                        imageFile: null,
                        imagePreview: "",
                        imageMode: "url"
                      });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Edit
                  </Button>
                  {deleteConfirmId === product.id ? (
                    <>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          void deleteProduct(product.id);
                          setDeleteConfirmId(null);
                        }}
                        className="text-red-600 hover:bg-red-50"
                      >
                        Confirm Delete
                      </Button>
                      <Button
                        variant="ghost"
                        onClick={() => setDeleteConfirmId(null)}
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={() => setDeleteConfirmId(product.id)}
                      className="text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </Button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
