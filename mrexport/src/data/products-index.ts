import type { Product } from './types';
import { petrochemicalProducts } from './products-petrochemicals';
import { foodProducts } from './products-foods';
import { industrialProducts } from './products-industrial';
import { metalsProducts } from './products-metals';
import { handicraftProducts } from './products-handicrafts';
import { constructionProducts } from './products-construction';
import { requestedExportProducts } from './products-requested';

export const allProducts: Product[] = [
  ...petrochemicalProducts,
  ...metalsProducts,
  ...industrialProducts,
  ...constructionProducts,
  ...foodProducts,
  ...handicraftProducts,
  ...requestedExportProducts,
];

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return allProducts.filter((p) => p.categorySlug === categorySlug);
}
