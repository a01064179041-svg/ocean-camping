import { createBrowserSupabaseClient } from "./client";

export type CampingGearItem = {
  gear_id: number;
  major_category: string;
  subcategory: string;
  item_name_ko: string;
  essential_level: "필수" | "권장" | "선택";
  camping_styles: "전체" | "차박" | "RV" | "겨울캠핑" | "백패킹" | "여름캠핑";
  is_consumable: boolean;
  notes: string | null;
  source_url: string | null;
  image_url: string | null;
  image_source_url: string | null;
  image_attribution: string | null;
  image_license: string | null;
  image_match_type: "item" | "category" | null;
};

export async function getCampingGearCatalog() {
  const supabase = createBrowserSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("camping_gear_catalog")
    .select("gear_id,major_category,subcategory,item_name_ko,essential_level,camping_styles,is_consumable,notes,source_url,image_url,image_source_url,image_attribution,image_license,image_match_type")
    .order("major_category")
    .order("subcategory")
    .order("gear_id");

  if (error || !data) {
    console.error("캠핑 장비 종류를 불러오지 못했습니다.");
    return [];
  }

  return data as CampingGearItem[];
}
