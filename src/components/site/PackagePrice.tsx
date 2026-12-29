"use client";

import { useSyncExternalStore } from "react";
import type { Package } from "@/lib/content";
import { discountEnded, formatDate } from "@/lib/format";

const noUpdates = () => () => {};

/* The site is plain files, so a discount that ends after the last build is hidden here, in the visitor's browser. */
const useDiscount = (discountedPrice: string, ends: string) =>
  useSyncExternalStore(
    noUpdates,
    () => discountedPrice !== "" && !discountEnded(ends),
    () => discountedPrice !== "",
  );

/* The price, or the regular price crossed out beside the discounted one. */
export default function PackagePrice({
  price,
  discountedPrice,
  discountEnds,
}: Pick<Package, "price" | "discountedPrice" | "discountEnds">) {
  if (!useDiscount(discountedPrice, discountEnds)) return price;
  return (
    <>
      <del className="price-was">
        <span className="sr-only">Regular price </span>
        {price}
      </del>{" "}
      <ins className="price-now">
        <span className="sr-only">Discounted price </span>
        {discountedPrice}
      </ins>
    </>
  );
}

/* What the discount is for and its last day. Either can be blank. */
export function DiscountNote({
  discountedPrice,
  discountNote,
  discountEnds,
}: Pick<Package, "discountedPrice" | "discountNote" | "discountEnds">) {
  const on = useDiscount(discountedPrice, discountEnds);
  if (!on || (!discountNote && !discountEnds)) return null;
  return (
    <p className="discount-note">
      {discountNote}
      {discountNote && discountEnds && " · "}
      {discountEnds && (
        <>
          Ends <time dateTime={discountEnds}>{formatDate(discountEnds)}</time>
        </>
      )}
    </p>
  );
}
