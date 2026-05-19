"use client";

import { collection, doc, getDocs, limit, query, setDoc, writeBatch } from "firebase/firestore";

import { db } from "@/lib/firebase/client";
import { products as seedProducts } from "@/lib/data";
import { Product } from "@/lib/types";

let seedPromise: Promise<void> | null = null;

const withTimestamps = (product: Product): Product => {
  const timestamp = new Date().toISOString();

  return {
    ...product,
    createdAt: product.createdAt ?? timestamp,
    updatedAt: timestamp
  };
};

export const ensureSeedCatalog = async () => {
  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    const snapshot = await getDocs(query(collection(db, "products"), limit(1)));

    if (!snapshot.empty) {
      // Products exist — patch image.src for any seeded products that are missing it
      // This handles existing deployments that don't have images yet
      const allDocs = await getDocs(collection(db, "products"));
      const batch = writeBatch(db);
      let patchCount = 0;

      allDocs.docs.forEach((docSnap) => {
        const existing = docSnap.data() as Product;
        const seed = seedProducts.find((p) => p.id === existing.id);

        if (seed?.image.src && !existing.image?.src) {
          batch.update(doc(db, "products", existing.id), {
            "image.src": seed.image.src
          });
          patchCount++;
        }
      });

      if (patchCount > 0) {
        await batch.commit();
      }

      return;
    }

    // Fresh install — seed all products
    const batch = writeBatch(db);

    seedProducts.forEach((product) => {
      batch.set(doc(db, "products", product.id), withTimestamps(product));
    });

    await batch.commit();
    await setDoc(
      doc(db, "app_meta", "catalog_seed"),
      { seededAt: new Date().toISOString(), productCount: seedProducts.length },
      { merge: true }
    );
  })();

  return seedPromise;
};
