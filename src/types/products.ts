export type ProductCategoryId =
  | "saas-platforms"
  | "subscription-products"
  | "digital-tools"
  | "digital-downloads"
  | "other-digital-products"
  | "client-operations";

export type ProductStatus = "demo" | "draft" | "published" | "coming-soon";

export interface ProductLinks {
  readonly website: string | null;
  readonly demo: string | null;
  readonly purchase: string | null;
}

export interface ProductMedia {
  readonly cover: string;
  readonly icon: string;
  readonly screenshots: readonly string[];
  readonly screenshotLabels?: readonly string[];
  readonly mobile: string | null;
}

export interface ProductRecord {
  readonly id: string;
  readonly folderName: string;
  readonly categoryFolder: string;
  readonly name: string;
  readonly category: ProductCategoryId;
  readonly categoryLabel: string;
  readonly categoryIndex: string;
  readonly eyebrow: string;
  readonly tagline: string;
  readonly description: string;
  readonly audience: string;
  readonly features: readonly string[];
  readonly pricing: string | null;
  readonly pricingModel: string | null;
  readonly techStack?: string | null;
  readonly status: ProductStatus;
  readonly isDemo: boolean;
  readonly visibleOnSite: boolean;
  readonly featured: boolean;
  readonly links: ProductLinks;
  readonly media: ProductMedia;
}

export interface ProductCategoryDefinition {
  readonly id: ProductCategoryId;
  readonly indexLabel: string;
  readonly folderName: string;
  readonly title: string;
  readonly shortDescription: string;
}

export interface ProductCategoryWithCount extends ProductCategoryDefinition {
  readonly count: number;
}

export interface ProductsCatalogPayload {
  readonly categories: readonly ProductCategoryWithCount[];
  readonly products: readonly ProductRecord[];
  readonly featuredProducts: readonly ProductRecord[];
  readonly heroShowcaseScreens: readonly string[];
}
