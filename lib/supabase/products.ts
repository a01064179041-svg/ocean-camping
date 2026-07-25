import { createBrowserSupabaseClient } from "./client";

export type OceanProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  compare_at_price: number | null;
  rating: number;
  review_count: number;
  badge: string | null;
  image_position: string;
};

export async function getOceanProducts() {
  const supabase = createBrowserSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("ocean_products")
    .select("id,name,category,price,compare_at_price,rating,review_count,badge,image_position")
    .eq("is_active", true)
    .order("id");

  if (error || !data) {
    console.error("오션캠핑 상품을 불러오지 못했습니다.");
    return [];
  }

  return (data as OceanProduct[]).map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    old: product.compare_at_price ?? product.price,
    rating: Number(product.rating),
    reviews: product.review_count,
    pos: product.image_position,
    tag: product.badge ?? "",
  }));
}
