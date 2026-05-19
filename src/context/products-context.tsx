"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc
} from "firebase/firestore";

import { useAuth } from "@/context/auth-context";
import { useToast } from "@/context/toast-context";
import { db } from "@/lib/firebase/client";
import { slugify } from "@/lib/firebase/helpers";
import { ensureSeedCatalog } from "@/lib/firebase/seed";
import { Category, Product, Unit } from "@/lib/types";

type ProductFormInput = {
  name: string;
  price: number;
  quantityLabel: string;
  unit: Unit;
  category: Category;
  description: string;
  organic: boolean;
  stock: number;
  imageUrl?: string;
};

type ProductsContextValue = {
  products: Product[];
  isLoading: boolean;
  addProduct: (input: ProductFormInput) => Promise<Product>;
  updateProduct: (productId: string, input: ProductFormInput) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  updateStock: (productId: string, nextStock: number) => Promise<void>;
  adjustStock: (productId: string, delta: number) => Promise<void>;
  getProductById: (productId: string) => Product | undefined;
  getRelatedProducts: (product: Product) => Product[];
};

const ProductsContext = createContext<ProductsContextValue | undefined>(undefined);

const buildProduct = async (
  input: ProductFormInput,
  farmer: NonNullable<ReturnType<typeof useAuth>["currentFarmer"]>,
  existing?: Product
): Promise<Product> => {
  const slug = slugify(input.name);
  const imageSrc = input.imageUrl?.trim() || existing?.image.src || "";

  const timestamp = new Date().toISOString();

  return {
    id: existing?.id ?? `${slug}-${Date.now()}`,
    slug,
    name: input.name,
    category: input.category,
    price: input.price,
    rating: existing?.rating ?? 4.6,
    reviews: existing?.reviews ?? 0,
    popularity: existing?.popularity ?? 65,
    unit: input.unit,
    quantityLabel: input.quantityLabel,
    stock: input.stock,
    shortDescription: input.description.slice(0, 84),
    description: input.description,
    organic: input.organic,
    cityAvailability: existing?.cityAvailability ?? [
      "Bengaluru",
      "Mumbai",
      "Delhi",
      "Hyderabad",
      "Pune"
    ],
    farmer: {
      id: farmer.id,
      name: farmer.name,
      location: farmer.farmLocation,
      farmName: farmer.farmName
    },
    tags: [input.category, input.organic ? "Organic" : "Farmer Fresh"],
    image: {
      accent: existing?.image.accent ?? "from-emerald-300 via-lime-100 to-white",
      glow: existing?.image.glow ?? "bg-emerald-300/20",
      label: existing?.image.label ?? "Farmer Listed",
      src: imageSrc
    },
    createdAt: existing?.createdAt ?? timestamp,
    updatedAt: timestamp
  };
};

export const ProductsProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { currentFarmer, session } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (!session) {
      setProducts([]);
      setIsLoading(false);
      return;
    }

    let unsubscribe: (() => void) | undefined;

    void (async () => {
      setIsLoading(true);
      await ensureSeedCatalog();

      unsubscribe = onSnapshot(
        query(collection(db, "products"), orderBy("name")),
        (snapshot) => {
          setProducts(snapshot.docs.map((entry) => entry.data() as Product));
          setIsLoading(false);
        },
        () => {
          setProducts([]);
          setIsLoading(false);
        }
      );
    })();

    return () => {
      unsubscribe?.();
    };
  }, [session]);

  const addProduct = useCallback(async (input: ProductFormInput) => {
    if (!currentFarmer) {
      throw new Error("A farmer session is required to add a product.");
    }

    const product = await buildProduct(input, currentFarmer);
    await setDoc(doc(db, "products", product.id), product);
    showToast("Product Added", `${product.name} is now live in AgroPlus shop.`);
    return product;
  }, [currentFarmer, showToast]);

  const updateProduct = useCallback(async (productId: string, input: ProductFormInput) => {
    if (!currentFarmer) {
      return;
    }

    const existing = products.find((product) => product.id === productId);

    if (!existing || existing.farmer.id !== currentFarmer.id) {
      return;
    }

    const product = await buildProduct(input, currentFarmer, existing);
    await setDoc(doc(db, "products", product.id), product);
    showToast("Product Updated", "Your latest product changes are now reflected in the catalog.");
  }, [currentFarmer, products, showToast]);

  const deleteProduct = useCallback(async (productId: string) => {
    if (!currentFarmer) {
      return;
    }

    const product = products.find((item) => item.id === productId && item.farmer.id === currentFarmer.id);

    if (!product) {
      return;
    }

    await deleteDoc(doc(db, "products", product.id));

    showToast("Product Deleted", `${product.name} has been removed from the catalog.`);
  }, [currentFarmer, products, showToast]);

  const updateStock = useCallback(async (productId: string, nextStock: number) => {
    await updateDoc(doc(db, "products", productId), {
      stock: Math.max(0, nextStock),
      updatedAt: new Date().toISOString()
    });
  }, []);

  const adjustStock = useCallback(async (productId: string, delta: number) => {
    const product = products.find((entry) => entry.id === productId);

    if (!product) {
      return;
    }

    await updateDoc(doc(db, "products", productId), {
      stock: Math.max(0, product.stock + delta),
      updatedAt: new Date().toISOString()
    });
  }, [products]);

  const getProductById = useCallback(
    (productId: string) => products.find((product) => product.id === productId),
    [products]
  );

  const getRelatedProducts = useCallback(
    (product: Product) =>
      products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4),
    [products]
  );

  const value = useMemo(
    () => ({
      products,
      isLoading,
      addProduct,
      updateProduct,
      deleteProduct,
      updateStock,
      adjustStock,
      getProductById,
      getRelatedProducts
    }),
    [
      addProduct,
      adjustStock,
      deleteProduct,
      getProductById,
      getRelatedProducts,
      isLoading,
      products,
      updateProduct,
      updateStock
    ]
  );

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
};

export const useProducts = () => {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error("useProducts must be used within ProductsProvider");
  }

  return context;
};
