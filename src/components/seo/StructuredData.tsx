import { products } from "@/lib/products";
import { BRAND, REVIEWS } from "@/lib/data";

/** Organization + ItemList + Review JSON-LD for rich results. */
export function StructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: BRAND.name,
    description:
      "Premium designer-inspired and niche fragrances crafted for lasting impressions across Bangladesh.",
    url: "https://genesiaaroma.com",
    telephone: BRAND.whatsapp,
    email: BRAND.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sreepur",
      addressLocality: "Gazipur",
      postalCode: "1744",
      addressCountry: "BD",
    },
    sameAs: [BRAND.facebook, BRAND.instagram],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: 2740,
      bestRating: "5",
    },
  };

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Genesia Aroma Fragrance Collection",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: p.tagline,
        brand: { "@type": "Brand", name: "Genesia Aroma" },
        category: p.concentration,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: String(p.rating),
          reviewCount: p.reviewCount,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "BDT",
          price: String(p.prices[50]),
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  const reviews = REVIEWS.slice(0, 3).map((r) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@type": "Product", name: r.product },
    author: { "@type": "Person", name: r.name },
    reviewRating: { "@type": "Rating", ratingValue: String(r.rating), bestRating: "5" },
    reviewBody: r.body,
  }));

  return (
    <>
      {[organization, itemList, ...reviews].map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
    </>
  );
}
