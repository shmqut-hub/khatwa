-- خطوة: دعم العيادات والقائمة الجانبية متعددة اللغات
-- نفّذه مرة واحدة في Supabase > SQL Editor

-- 1) السماح بأماكن القائمة الجانبية في nav_items (side و side:اسم_القسم) بجانب top وbottom
alter table public.nav_items drop constraint if exists nav_items_place_check;
alter table public.nav_items add constraint nav_items_place_check
  check (place in ('top','bottom') or place like 'side%');

-- 2) ربط المنتجات بالعيادات (مفاتيح مفصولة بفاصلة، مثل: endodontics,orthodontics)
alter table public.products add column if not exists specialty text;

-- 3) أسماء القائمة الجانبية بالإنجليزية والكوردية
alter table public.nav_items add column if not exists label_en text;
alter table public.nav_items add column if not exists label_ku text;

notify pgrst, 'reload schema';
