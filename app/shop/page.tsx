import { Suspense } from "react";
import { ShopClient } from "@/components/shop/ShopClient";
import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export const metadata = {
  title: "Shop — Lumière",
  description:
    "Garments, fragrance, leather, and home goods — crafted slowly and built to last.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <Container>
          <div className="py-20">
            <Skeleton className="h-14 w-80 rounded-full" />
            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[4/5] w-full" />
              ))}
            </div>
          </div>
        </Container>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
