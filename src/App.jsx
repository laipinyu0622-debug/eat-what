import React, { useState, useMemo, useEffect, useRef } from 'react';

// --- SVGs & Icons ---
const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const IconDice = () => <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M12 12h.01"/><path d="M8 8h.01"/><path d="M16 16h.01"/><path d="M16 8h.01"/><path d="M8 16h.01"/></svg>;
const IconMap = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
const IconAlert = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>;
const IconX = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const IconFilter = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;
const IconPlus = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>;

// --- Corner Food Illustrations (Warm Foodie Style) ---
const IllustrationNoodleBowl = () => (
  <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
    {/* Steam */}
    <path d="M62 42C58 32 66 24 62 14" stroke="#FDBA74" strokeWidth="4" strokeLinecap="round" opacity="0.8"/>
    <path d="M88 36C84 26 92 18 88 8" stroke="#FB923C" strokeWidth="4" strokeLinecap="round" opacity="0.7"/>
    <path d="M114 44C110 34 118 26 114 16" stroke="#FDBA74" strokeWidth="4" strokeLinecap="round" opacity="0.8"/>
    {/* Chopsticks */}
    <path d="M98 76L158 34" stroke="#9A3412" strokeWidth="5" strokeLinecap="round"/>
    <path d="M104 84L166 48" stroke="#C2410C" strokeWidth="5" strokeLinecap="round"/>
    {/* Bowl Top / Soup */}
    <ellipse cx="88" cy="88" rx="64" ry="22" fill="#FEF3C7" stroke="#EA580C" strokeWidth="3.5"/>
    <ellipse cx="88" cy="89" rx="54" ry="15" fill="#FDE68A"/>
    {/* Half Soft-boiled Egg */}
    <ellipse cx="64" cy="85" rx="15" ry="10" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2"/>
    <circle cx="66" cy="85" r="6" fill="#F97316"/>
    {/* Green Onions / Veggies */}
    <circle cx="92" cy="82" r="4" fill="#10B981"/>
    <circle cx="104" cy="88" r="4.5" fill="#059669"/>
    <circle cx="84" cy="92" r="3.5" fill="#34D399"/>
    {/* Narutomaki / Meat Slice */}
    <ellipse cx="116" cy="84" rx="12" ry="8" fill="#FDA4AF" stroke="#E11D48" strokeWidth="2"/>
    <path d="M112 84C114 81 118 81 119 84C120 86 116 87 115 85" stroke="#E11D48" strokeWidth="1.8" strokeLinecap="round"/>
    {/* Bowl Body */}
    <path d="M24 88C24 128 50 148 88 148C126 148 152 128 152 88H24Z" fill="#FFEDD5" stroke="#EA580C" strokeWidth="3.5" strokeLinejoin="round"/>
    {/* Bowl Decorative Stripe */}
    <path d="M32 108C52 118 124 118 144 108" stroke="#FB923C" strokeWidth="4" strokeLinecap="round"/>
    <path d="M64 146L60 158H116L112 146" fill="#FED7AA" stroke="#EA580C" strokeWidth="3.5" strokeLinejoin="round"/>
  </svg>
);

const IllustrationBobaTea = () => (
  <svg viewBox="0 0 160 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
    {/* Straw */}
    <path d="M96 14L82 78" stroke="#F43F5E" strokeWidth="10" strokeLinecap="round"/>
    <path d="M96 14L82 78" stroke="#FDA4AF" strokeWidth="3" strokeLinecap="round"/>
    {/* Cup Body */}
    <path d="M44 58L56 154C57 160 62 164 68 164H96C102 164 107 160 108 154L120 58H44Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" strokeLinejoin="round"/>
    {/* Milk Tea Liquid */}
    <path d="M48 76L57 152C58 157 62 160 67 160H97C102 160 106 157 107 152L116 76C104 82 60 70 48 76Z" fill="#FCD34D" opacity="0.65"/>
    {/* Lid */}
    <rect x="38" y="48" width="88" height="12" rx="6" fill="#FB923C" stroke="#C2410C" strokeWidth="3"/>
    {/* Tapioca Pearls */}
    <circle cx="68" cy="148" r="6" fill="#573B26"/>
    <circle cx="82" cy="150" r="6.5" fill="#452C1B"/>
    <circle cx="96" cy="147" r="6" fill="#573B26"/>
    <circle cx="75" cy="136" r="5.5" fill="#452C1B"/>
    <circle cx="90" cy="135" r="5.5" fill="#573B26"/>
    <circle cx="63" cy="137" r="5" fill="#573B26"/>
    {/* Cute Sparkles */}
    <path d="M132 42L135 50L143 53L135 56L132 64L129 56L121 53L129 50L132 42Z" fill="#F59E0B"/>
    <circle cx="28" cy="84" r="4" fill="#FDA4AF"/>
  </svg>
);

const IllustrationOnigiri = () => (
  <svg viewBox="0 0 170 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
    {/* Back Leaf */}
    <path d="M28 118C18 96 34 74 56 80C48 96 42 110 28 118Z" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5"/>
    {/* Cherry Tomato */}
    <circle cx="134" cy="118" r="18" fill="#FB7185" stroke="#E11D48" strokeWidth="3"/>
    <path d="M134 100L130 94M134 100L139 95M134 100V92" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="128" cy="112" r="3" fill="#FFF1F2"/>
    {/* Rice Ball Triangle */}
    <path d="M78 30C86 18 102 18 110 30L142 98C148 112 138 128 122 128H66C50 128 40 112 46 98L78 30Z" fill="#FFFFFF" stroke="#D97706" strokeWidth="3.5" strokeLinejoin="round"/>
    {/* Sesame Seeds */}
    <ellipse cx="86" cy="56" rx="2" ry="3.5" transform="rotate(-15 86 56)" fill="#92400E"/>
    <ellipse cx="102" cy="62" rx="2" ry="3.5" transform="rotate(20 102 62)" fill="#92400E"/>
    <ellipse cx="94" cy="44" rx="2" ry="3.5" transform="rotate(5 94 44)" fill="#92400E"/>
    {/* Nori Seaweed Wrap */}
    <path d="M72 86H116L120 128H68L72 86Z" fill="#292524" stroke="#1C1917" strokeWidth="2.5" strokeLinejoin="round"/>
    {/* Cute Face on Nori */}
    <circle cx="84" cy="106" r="2.5" fill="#FEF3C7"/>
    <circle cx="104" cy="106" r="2.5" fill="#FEF3C7"/>
    <path d="M90 110C92 113 96 113 98 110" stroke="#FEF3C7" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const IllustrationSteamer = () => (
  <svg viewBox="0 0 180 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
    {/* Steam */}
    <path d="M74 36C70 26 78 18 74 10" stroke="#FDBA74" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M106 32C102 22 110 14 106 6" stroke="#FB923C" strokeWidth="3.5" strokeLinecap="round"/>
    {/* Steamer Rim */}
    <ellipse cx="90" cy="86" rx="66" ry="26" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5"/>
    <ellipse cx="90" cy="86" rx="56" ry="19" fill="#FEF3C7" stroke="#D97706" strokeWidth="2"/>
    {/* Dumpling 1 */}
    <path d="M46 88C46 70 58 60 70 60C82 60 94 70 94 88C94 94 84 98 70 98C56 98 46 94 46 88Z" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5"/>
    <path d="M64 62L70 68L76 62" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
    {/* Dumpling 2 */}
    <path d="M88 86C88 68 100 58 112 58C124 58 136 68 136 86C136 92 126 96 112 96C98 96 88 92 88 86Z" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5"/>
    <path d="M106 60L112 66L118 60" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
    {/* Dumpling 3 (Front) */}
    <path d="M66 96C66 78 78 68 90 68C102 68 114 78 114 96C114 102 104 106 90 106C76 106 66 102 66 96Z" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.5"/>
    <path d="M84 70L90 76L96 70" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/>
    {/* Bamboo Steamer Base */}
    <path d="M24 86V116C24 132 54 144 90 144C126 144 156 132 156 116V86C156 102 126 114 90 114C54 114 24 102 24 86Z" fill="#FCD34D" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round"/>
    <path d="M24 102C54 118 126 118 156 102" stroke="#D97706" strokeWidth="2.5"/>
  </svg>
);

// --- Card Banner: Apple Emoji Style (Fine-grained Dish Pairing) ---
const getDishEmojiTheme = (item) => {
  const text = `${item.name_zh || ''} ${(item.tags_zh || []).join(' ')}`;

  // 1. Specific Side Dishes, Brunch & Beverages
  if (text.includes('蛋餅')) {
    return { main: '🌯', sub: text.includes('起士') || text.includes('起司') ? '🧀' : '🍳', bg: 'from-amber-100/85 via-yellow-50 to-orange-50/70' };
  }
  if (text.includes('吐司') && !text.includes('厚片')) {
    return { main: '🥪', sub: text.includes('水果') ? '🍓' : (text.includes('花生') ? '🥜' : (text.includes('起司') ? '🧀' : '🥬')), bg: 'from-lime-100/75 via-amber-50 to-orange-50/65' };
  }
  if (text.includes('厚蛋歐姆')) {
    return { main: '🍳', sub: '🧀', bg: 'from-yellow-100/85 via-amber-50 to-orange-50/70' };
  }
  if (text.includes('馬鈴薯片') || text.includes('地瓜片')) {
    return { main: '🍠', sub: '✨', bg: 'from-orange-100/80 via-amber-50 to-yellow-50/70' };
  }
  if (text.includes('豆漿')) {
    return { main: '🥛', sub: text.includes('芝麻') ? '🌻' : '🫘', bg: 'from-stone-100/90 via-amber-50/70 to-yellow-50/60' };
  }
  if (text.includes('冰淇淋')) {
    return { main: '🍨', sub: '🧋', bg: 'from-pink-100/80 via-amber-50 to-orange-50/70' };
  }
  if (text.includes('冰沙')) {
    return { main: '🍧', sub: '🧊', bg: 'from-sky-100/80 via-cyan-50 to-emerald-50/70' };
  }
  if (text.includes('可樂') || text.includes('雪碧')) {
    return { main: '🥤', sub: '🫧', bg: 'from-rose-100/80 via-orange-50 to-amber-50/70' };
  }
  if (text.includes('牛奶') || text.includes('拿鐵') || text.includes('鮮奶') || text.includes('奶茶') || text.includes('奶綠') || text.includes('烏龍奶') || text.includes('青奶') || text.includes('布丁奶') || text.includes('三寶奶') || text.includes('燒奶') || text.includes('阿華田')) {
    return { main: '🧋', sub: text.includes('木瓜') || text.includes('香蕉') || text.includes('蘋果') || text.includes('芭樂') ? '🍓' : '🥛', bg: 'from-amber-100/85 via-orange-50 to-yellow-50/70' };
  }
  if (text.includes('檸檬') || text.includes('金桔') || text.includes('葡萄柚') || text.includes('鮮柚') || text.includes('果汁') || text.includes('水果茶') || text.includes('多多') || text.includes('芭樂') || text.includes('芒果') || text.includes('醋')) {
    return { main: '🧃', sub: text.includes('檸檬') || text.includes('金桔') ? '🍋' : '🍊', bg: 'from-yellow-100/85 via-lime-50 to-orange-50/70' };
  }
  if (text.includes('烏龍') || text.includes('紅茶') || text.includes('綠茶') || text.includes('青茶') || text.includes('麥茶') || text.includes('冬瓜') || text.includes('愛玉') || text.includes('山粉圓') || text.includes('蘆薈') || text.includes('仙草') || text.includes('薑母') || text.includes('桂圓') || text.includes('柚子') || text.includes('1號') || text.includes('8冰') || text.includes('蜜茶') || text.includes('原茶') || text.includes('茶凍')) {
    return { main: '🍵', sub: text.includes('薑') || text.includes('桂圓') ? '♨️' : '🍃', bg: 'from-emerald-100/80 via-lime-50 to-amber-50/60' };
  }
  if (text.includes('薯條')) {
    return { main: '🍟', sub: '✨', bg: 'from-yellow-100/85 via-amber-50 to-orange-50/70' };
  }
  if (text.includes('厚片') || text.includes('銀絲卷') || text.includes('酥皮')) {
    return { main: '🍞', sub: '🧈', bg: 'from-amber-100/85 via-orange-50 to-yellow-50/70' };
  }
  if (text.includes('雞蛋仔')) {
    return { main: '🧇', sub: text.includes('起司') ? '🧀' : (text.includes('巧克力') ? '🍫' : '✨'), bg: 'from-amber-100/90 via-yellow-50 to-orange-50/75' };
  }
  if (text.includes('鱸魚') || text.includes('鱈魚')) {
    return { main: '🐟', sub: text.includes('飯') ? '🍚' : '🍋', bg: 'from-sky-100/80 via-cyan-50 to-amber-50/60' };
  }
  if (text.includes('沙拉') || text.includes('木瓜涼拌')) {
    return { main: '🥗', sub: text.includes('辣') || text.includes('泰式') ? '🌶️' : '🥑', bg: 'from-emerald-100/80 via-green-50 to-lime-50/70' };
  }
  if (text.includes('義大利麵')) {
    return { main: '🍝', sub: '🍄', bg: 'from-amber-100/80 via-orange-50 to-rose-50/70' };
  }
  if (text.includes('水餃') || text.includes('湯餃') || text.includes('抄手') || (text.includes('餛飩') && !text.includes('麵'))) {
    return { main: '🥟', sub: text.includes('辣') ? '🌶️' : '🥢', bg: 'from-orange-100/75 via-amber-50 to-yellow-50/70' };
  }
  if (text.includes('大蝦') || text.includes('鮮蝦') || text.includes('海鮮')) {
    return { main: text.includes('麵') ? '🍜' : '🍤', sub: '🍤', bg: 'from-sky-100/75 via-cyan-50 to-amber-50/70' };
  }
  if (text.includes('咖哩')) {
    return { main: '🍛', sub: '✨', bg: 'from-amber-200/70 via-yellow-50 to-orange-50/80' };
  }
  if (text.includes('牛排')) {
    return { main: '🥩', sub: '🍚', bg: 'from-rose-100/80 via-red-50 to-amber-50/70' };
  }
  if (text.includes('唐揚雞') || text.includes('G排') || text.includes('雞腿') || text.includes('雞翅') || text.includes('香酥雞') || text.includes('三杯嫩雞')) {
    return { main: '🍗', sub: text.includes('起司') ? '🧀' : (text.includes('辣') ? '🌶️' : '✨'), bg: 'from-orange-100/85 via-amber-50 to-yellow-50/70' };
  }
  if (text.includes('便當') || text.includes('定食') || text.includes('簡餐')) {
    return { main: '🍱', sub: '🥢', bg: 'from-rose-100/75 via-orange-50 to-amber-50/70' };
  }
  if (text.includes('粥')) {
    return { main: '🥣', sub: '🥄', bg: 'from-amber-100/75 via-stone-50 to-orange-50/60' };
  }
  if (text.includes('滷蛋') || text.includes('皮蛋') || text.includes('蛋')) {
    return { main: '🥚', sub: '🥢', bg: 'from-amber-100/75 via-yellow-50 to-orange-50/60' };
  }
  if (text.includes('小黃瓜')) {
    return { main: '🥒', sub: '✨', bg: 'from-emerald-100/80 via-green-50 to-teal-50/60' };
  }
  if (text.includes('花生')) {
    return { main: '🥜', sub: '✨', bg: 'from-amber-100/80 via-orange-50 to-stone-50/70' };
  }
  if (text.includes('青菜') || text.includes('蔬菜')) {
    return { main: text.includes('麵') ? '🍜' : '🥬', sub: '🥬', bg: 'from-emerald-100/75 via-lime-50 to-green-50/60' };
  }
  if (text.includes('泡菜') && !text.includes('麵') && !text.includes('飯')) {
    return { main: '🌶️', sub: '🥬', bg: 'from-rose-100/80 via-red-50 to-orange-50/70' };
  }

  // 2. General Categories (Noodles, Rice, Soup, Sides)
  if (text.includes('麵') || text.includes('米線') || text.includes('巴巴絲') || text.includes('冬粉') || text.includes('粉條') || text.includes('米粉') || text.includes('粄條')) {
    const sub = text.includes('辣') || text.includes('泡菜')
      ? '🌶️'
      : (text.includes('牛') ? '🥩' : (text.includes('豆腐') ? '🍢' : '🥢'));
    return { main: '🍜', sub, bg: 'from-orange-100/85 via-amber-50 to-rose-50/60' };
  }
  if (text.includes('飯')) {
    const sub = text.includes('起司')
      ? '🧀'
      : (text.includes('辣') || text.includes('泰式') || text.includes('打拋') ? '🌶️' : '🍖');
    return { main: '🍛', sub, bg: 'from-amber-100/80 via-orange-50 to-rose-50/70' };
  }
  if (text.includes('湯')) {
    return { main: '🍲', sub: '♨️', bg: 'from-yellow-100/80 via-amber-50 to-orange-50/60' };
  }

  // 3. Default Side Dish
  return { main: '🍢', sub: '🥢', bg: 'from-stone-100/90 via-amber-50/80 to-orange-50/60' };
};

const CardBanner = ({ item }) => {
  const { main, sub, bg } = getDishEmojiTheme(item);

  return (
    <div className={`relative h-28 w-full bg-gradient-to-br ${bg} border-b border-orange-100/80 flex items-center justify-center overflow-hidden select-none`}>
      {/* Soft Apple-style radial spotlight */}
      <div className="w-20 h-20 rounded-full bg-white/75 backdrop-blur-md shadow-inner border border-white/80 flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-300">
        <span
          className="text-5xl leading-none drop-shadow-md"
          style={{ fontFamily: "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif" }}
          role="img"
          aria-label={item.name_zh || 'food'}
        >
          {main}
        </span>
        {/* Floating accent mini-emoji */}
        {sub && (
          <span
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white/95 shadow-sm border border-orange-100 flex items-center justify-center text-base leading-none"
            style={{ fontFamily: "'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif" }}
          >
            {sub}
          </span>
        )}
      </div>
    </div>
  );
};

// --- Food Category Filter Definitions ---
const FOOD_CATEGORIES = [
  { id: 'all', icon: '🍽️', zh: '全部美食', en: 'All', vi: 'Tất cả', id_lang: 'Semua' },
  { id: 'noodles', icon: '🍜', zh: '麵食拉麵', en: 'Noodles', vi: 'Mì & Bún', id_lang: 'Mie' },
  { id: 'rice', icon: '🍛', zh: '飯食蓋飯', en: 'Rice & Bento', vi: 'Cơm', id_lang: 'Nasi' },
  { id: 'brunch', icon: '🥪', zh: '早午餐', en: 'Brunch', vi: 'Bữa sáng', id_lang: 'Sarapan' },
  { id: 'drinks', icon: '🧋', zh: '飲品茶飲', en: 'Drinks', vi: 'Đồ uống', id_lang: 'Minuman' },
  { id: 'soup', icon: '🍲', zh: '暖心湯品', en: 'Soups', vi: 'Canh', id_lang: 'Sup' },
  { id: 'sides', icon: '🥢', zh: '小菜單點', en: 'Sides', vi: 'Món phụ', id_lang: 'Lauk' },
  { id: 'spicy', icon: '🌶️', zh: '香辣開胃', en: 'Spicy', vi: 'Cay', id_lang: 'Pedas' },
  { id: 'light', icon: '🥗', zh: '蔬食輕食', en: 'Veg & Light', vi: 'Chay / Nhẹ', id_lang: 'Sayur' }
];

const matchesFoodCategory = (item, categoryId) => {
  if (categoryId === 'all') return true;
  const text = `${item.name_zh || ''} ${(item.tags_zh || []).join(' ')}`;
  switch (categoryId) {
    case 'noodles':
      return text.includes('麵') || text.includes('米線') || text.includes('巴巴絲') || text.includes('冬粉') || text.includes('粉條') || text.includes('米粉') || text.includes('粄條');
    case 'rice':
      return text.includes('飯') || text.includes('便當') || text.includes('定食') || text.includes('粥') || text.includes('簡餐');
    case 'brunch':
      return text.includes('蛋餅') || text.includes('吐司') || text.includes('早午餐') || text.includes('厚片') || text.includes('歐姆');
    case 'drinks':
      return text.includes('茶飲') || text.includes('飲料') || text.includes('奶茶') || text.includes('鮮奶') || text.includes('拿鐵') || text.includes('果汁') || text.includes('冰沙') || text.includes('豆漿') || text.includes('特飲') || text.includes('冬瓜') || text.includes('愛玉') || text.includes('蘆薈') || text.includes('多多');
    case 'soup':
      return text.includes('湯') && !text.includes('湯麵') && !text.includes('拌麵') && !text.includes('湯餃');
    case 'sides':
      return text.includes('小菜') || text.includes('單點') || text.includes('加購') || text.includes('抄手') || text.includes('水餃') || text.includes('雞蛋仔') || text.includes('點心');
    case 'spicy':
      return text.includes('辣') || text.includes('泡菜') || text.includes('泰式') || text.includes('打拋');
    case 'light':
      return item.veg || item.low_carb || item.halal || text.includes('沙拉') || text.includes('輕食');
    default:
      return true;
  }
};

// --- International Visual Allergen Metadata ---
const ALLERGEN_META = [
  { key: '花生', icon: '🥜', zh: '花生', en: 'Peanut', vi: 'Đậu phộng', id: 'Kacang Tanah' },
  { key: '甲殼類', icon: '🦐', zh: '甲殼類', en: 'Crustacean', vi: 'Giáp xác', id: 'Krustasea' },
  { key: '小麥麩質', icon: '🌾', zh: '麩質', en: 'Gluten', vi: 'Gluten', id: 'Gluten' },
  { key: '大豆', icon: '🫘', zh: '大豆', en: 'Soy', vi: 'Đậu nành', id: 'Kedelai' },
  { key: '牛奶', icon: '🥛', zh: '牛奶', en: 'Milk', vi: 'Sữa', id: 'Susu' },
  { key: '堅果', icon: '🌰', zh: '堅果', en: 'Tree Nuts', vi: 'Hạt cây', id: 'Kacang Pohon' },
  { key: '芝麻', icon: '🌻', zh: '芝麻', en: 'Sesame', vi: 'Mè', id: 'Wijen' },
  { key: '魚類', icon: '🐟', zh: '魚類', en: 'Fish', vi: 'Cá', id: 'Ikan' }
];

const getAllergenMeta = (allergenKey) => {
  return ALLERGEN_META.find(a => a.key === allergenKey || allergenKey.includes(a.key)) || {
    key: allergenKey, icon: '⚠️', zh: allergenKey, en: allergenKey, vi: allergenKey, id: allergenKey
  };
};

// --- Compact Multilingual Menu Builders (Auto Allergen & Nutrition Analysis) ---
const buildDadaItems = () => {
  const r_id = 'ChIJeSiSZ8I4aTQRTED3OfXh2UA';
  const rows = [
    // 一、湯麵（含牛製品）
    ['dd1', '牛肉麵', 'Beef Noodle Soup', 'Mì Bò Nước', 'Mie Kuah Sapi', 95, '中$95 / 大$105 / 加大$115', '650-800', ['小麥麩質', '大豆'], ['湯麵', '含牛'], ['Beef', 'Soup Noodle'], ['Mì bò', 'Món nước'], ['Mie Sapi', 'Kuah'], false, false, true, '濃郁牛骨湯頭搭配軟嫩牛肉與彈牙麵條。', 'Rich beef broth with tender beef chunks and chewy noodles.', 'Nước dùng xương bò đậm đà ăn kèm thịt bò mềm và mì dai.', 'Kuah kaldu sapi kaya rasa dengan daging sapi empuk dan mie kenyal.'],
    ['dd2', '牛湯餛飩麵', 'Beef Broth Wonton Noodles', 'Mì Hoành Thánh Nước Bò', 'Mie Pangsit Kuah Sapi', 75, '中$75 / 大$85 / 加大$95', '550-700', ['小麥麩質', '大豆'], ['湯麵', '含牛', '餛飩'], ['Beef Broth', 'Wonton'], ['Nước bò', 'Hoành thánh'], ['Kuah Sapi', 'Pangsit'], false, false, true, '香醇牛肉清湯搭配鮮肉餛飩與麵條。', 'Savory beef broth with juicy pork wontons and noodles.', 'Nước dùng bò thơm ngon kết hợp hoành thánh tươi và mì.', 'Kuah sapi gurih dengan pangsit lembut dan mie.'],
    ['dd3', '麻辣鍋牛肉麵', 'Spicy Mala Beef Noodle Soup', 'Mì Bò Lẩu Cay Tê', 'Mie Sapi Kuah Mala Pedas', 100, '中$100 / 大$110 / 加大$120', '700-850', ['小麥麩質', '大豆', '芝麻'], ['湯麵', '含牛', '辣'], ['Beef', 'Spicy'], ['Mì bò', 'Cay'], ['Mie Sapi', 'Pedas'], false, false, true, '香麻帶勁的麻辣鍋湯底加上厚實牛肉，愛辣必點。', 'Aromatic numbing-spicy mala hotpot broth loaded with beef.', 'Nước lẩu cay tê đậm đà cùng thịt bò mềm, rất kích thích vị giác.', 'Kuah mala pedas harum dengan potongan daging sapi empuk.'],
    ['dd4', '牛五花麵', 'Beef Belly Noodle Soup', 'Mì Ba Chỉ Bò', 'Mie Kuah Sapi Belly', 85, '中$85 / 大$95 / 加大$105', '650-800', ['小麥麩質', '大豆'], ['湯麵', '含牛'], ['Beef Belly', 'Noodles'], ['Ba chỉ bò', 'Mì'], ['Sapi Belly', 'Mie'], false, false, true, '油花分布均勻的嫩牛五花肉片搭配香濃牛肉湯麵。', 'Tender marbled beef belly slices in rich savory noodle soup.', 'Thịt ba chỉ bò mềm béo trong nước dùng bò đậm đà.', 'Irisan daging sapi belly gurih dalam kuah mie hangat.'],
    ['dd5', '清燉牛五花麵', 'Clear Broth Beef Belly Noodles', 'Mì Ba Chỉ Bò Nước Thanh', 'Mie Sapi Belly Kuah Bening', 85, '中$85 / 大$95 / 加大$105', '600-750', ['小麥麩質'], ['湯麵', '含牛', '清燉'], ['Clear Broth', 'Beef'], ['Nước thanh', 'Thịt bò'], ['Kuah Bening', 'Sapi'], false, false, true, '清爽甘甜的清燉牛湯頭，襯托牛五花鮮甜肉香。', 'Light, clear simmered beef broth highlighting sweet beef belly.', 'Nước dùng bò hầm thanh ngọt làm nổi bật vị béo mềm của ba chỉ bò.', 'Kuah kaldu bening ringan yang menonjolkan gurihnya sapi belly.'],
    ['dd6', '牛湯麵', 'Beef Broth Noodles (No Meat)', 'Mì Nước Dùng Bò', 'Mie Kuah Kaldu Sapi', 50, '中$50 / 大$60 / 加大$70', '400-500', ['小麥麩質', '大豆'], ['湯麵', '含牛', '銅板價'], ['Beef Broth', 'Budget'], ['Nước bò', 'Giá rẻ'], ['Kuah Sapi', 'Hemat'], false, false, false, '純粹品嚐熬煮入味的牛肉高湯與麵條，平價滿足。', 'Simple, satisfying noodles in slow-simmered beef broth.', 'Tô mì đơn giản với nước dùng bò hầm đậm đà, giá bình dân.', 'Mie sederhana dengan kuah kaldu sapi gurih, hemat dan nikmat.'],
    ['dd7', '韓式泡菜牛五花麵', 'Kimchi Beef Belly Noodles', 'Mì Kim Chi Ba Chỉ Bò', 'Mie Kimchi Sapi Belly', 90, '中$90 / 大$100 / 加大$110', '620-780', ['小麥麩質', '大豆', '甲殼類', '魚類'], ['湯麵', '含牛', '韓式'], ['Kimchi', 'Beef'], ['Kim chi', 'Thịt bò'], ['Kimchi', 'Sapi'], false, false, true, '微酸微辣的韓式泡菜融入牛湯頭，搭配牛五花開胃解膩。', 'Tangy spicy Korean kimchi simmered with beef belly and noodles.', 'Kim chi Hàn Quốc chua cay hòa quyện cùng thịt ba chỉ bò cực kỳ đưa miệng.', 'Kuah kimchi Korea asam pedas dengan irisan sapi belly yang segar.'],
    ['dd8', '鴨血／臭豆腐麵（原汁／辣）', 'Duck Blood / Stinky Tofu Noodles (Beef Broth)', 'Mì Huyết Vịt / Đậu Hũ Thối (Nước Bò)', 'Mie Tahu Bau / Darah Bebek (Kuah Sapi)', 75, '中$75 / 大$85 / 加大$95', '550-700', ['小麥麩質', '大豆'], ['湯麵', '含牛', '鴨血豆腐'], ['Duck Blood', 'Tofu'], ['Huyết vịt', 'Đậu hũ'], ['Tahu', 'Kuah Sapi'], false, false, true, '牛原汁湯底可選原汁或辣味，吸飽湯汁的鴨血與臭豆腐超夠味。', 'Savory beef broth (original or spicy) with juicy duck blood & stinky tofu.', 'Nước dùng bò nguyên chất (thường hoặc cay) ăn kèm huyết vịt và đậu hũ thối.', 'Kuah kaldu sapi (original/pedas) dengan tahu bau dan darah bebek lembut.'],
    // 二、湯麵（不含牛製品）
    ['dd9', '香菇肉燥湯麵', 'Mushroom Braised Pork Noodle Soup', 'Mì Nước Thịt Băm Nấm Hương', 'Mie Kuah Babi Jamur', 50, '中$50 / 大$60 / 加大$70', '450-550', ['小麥麩質', '大豆'], ['湯麵', '不含牛', '銅板價'], ['Pork', 'Mushroom'], ['Thịt băm', 'Nấm'], ['Babi Jamur', 'Hemat'], false, false, false, '古早味香菇肉燥淋在熱騰騰清湯麵上，香氣四溢。', 'Homestyle mushroom braised pork over warm noodle soup.', 'Mì nước truyền thống phủ thịt băm kho nấm hương thơm lừng.', 'Mie kuah hangat dengan taburan daging babi cincang jamur gurih.'],
    ['dd10', '餛飩湯麵', 'Wonton Noodle Soup', 'Mì Hoành Thánh Nước', 'Mie Kuah Pangsit', 65, '中$65 / 大$75 / 加大$85', '500-650', ['小麥麩質', '大豆'], ['湯麵', '不含牛', '餛飩'], ['Wonton', 'Noodles'], ['Hoành thánh', 'Mì'], ['Pangsit', 'Mie'], false, false, true, '皮薄餡鮮的手工餛飩搭配爽口高湯與麵條。', 'Delicate pork wontons and noodles in a light savory broth.', 'Hoành thánh vỏ mỏng nhân tươi ăn kèm mì và nước dùng thanh ngọt.', 'Pangsit kulit tipis berisi daging segar disajikan dengan mie kuah.'],
    ['dd11', '蒜香排骨湯麵', 'Garlic Pork Rib Noodle Soup', 'Mì Sườn Heo Tỏi Thơm', 'Mie Kuah Iga Bawang Putih', 70, '中$70 / 大$80 / 加大$90', '600-750', ['小麥麩質', '大豆'], ['湯麵', '不含牛', '排骨'], ['Garlic', 'Pork Rib'], ['Sườn tỏi', 'Mì'], ['Iga Bawang', 'Mie'], false, false, true, '酥炸蒜香排骨浸潤高湯，蒜味濃郁且肉質軟嫩。', 'Crispy garlic-marinated pork ribs steeped in hot noodle broth.', 'Sườn heo chiên thơm mùi tỏi thấm nước dùng nóng hổi đậm đà.', 'Iga babi goreng bumbu bawang putih harum dalam kuah mie hangat.'],
    ['dd12', '榨菜肉絲麵', 'Pickled Mustard & Shredded Pork Noodles', 'Mì Dưa Cải Thịt Sợi', 'Mie Sawi Asin & Babi Suwir', 60, '中$60 / 大$70 / 加大$80', '480-600', ['小麥麩質', '大豆'], ['湯麵', '不含牛'], ['Pickled Veg', 'Pork'], ['Dưa cải', 'Thịt sợi'], ['Sawi Asin', 'Mie'], false, false, false, '爽脆榨菜與嫩肉絲炒香入湯，清爽不油膩的經典美味。', 'Crunchy pickled mustard greens and shredded pork in clear noodle soup.', 'Dưa cải giòn xào cùng thịt sợi trong nước dùng thanh đạm quen thuộc.', 'Mie kuah segar dengan sawi asin renyah dan suwiran daging babi.'],
    ['dd13', '韓式泡菜豬肉麵', 'Kimchi Pork Noodle Soup', 'Mì Kim Chi Thịt Heo', 'Mie Kimchi Daging Babi', 80, '中$80 / 大$90 / 加大$100', '580-720', ['小麥麩質', '大豆', '甲殼類', '魚類'], ['湯麵', '不含牛', '韓式'], ['Kimchi', 'Pork'], ['Kim chi', 'Thịt heo'], ['Kimchi', 'Babi'], false, false, true, '酸辣開胃的韓式泡菜湯底搭配嫩豬肉片，不含牛製品。', 'Zesty Korean kimchi noodle soup with tender pork slices (no beef).', 'Mì kim chi Hàn Quốc chua cay ăn kèm thịt heo mềm, không chứa thịt bò.', 'Mie kuah kimchi Korea pedas segar dengan irisan daging babi (tanpa sapi).'],
    ['dd14', '鴨血／臭豆腐麵（清湯／辣）', 'Duck Blood / Stinky Tofu Noodles (Clear)', 'Mì Huyết Vịt / Đậu Hũ Thối (Nước Thanh)', 'Mie Tahu Bau / Darah Bebek (Bening)', 75, '中$75 / 大$85 / 加大$95', '500-650', ['小麥麩質', '大豆'], ['湯麵', '不含牛', '鴨血豆腐'], ['Tofu', 'No Beef'], ['Đậu hũ', 'Không bò'], ['Tahu', 'Tanpa Sapi'], false, false, true, '不含牛的清湯底（可選辣味），搭配入味鴨血與臭豆腐。', 'Non-beef clear or spicy broth served with duck blood and stinky tofu.', 'Nước dùng thanh không thịt bò (có vị cay) cùng huyết vịt và đậu hũ thối.', 'Kuah bening atau pedas tanpa sapi dengan tahu bau dan darah bebek.'],
    ['dd15', '豬肉片湯麵', 'Sliced Pork Noodle Soup', 'Mì Thịt Heo Thái Lát', 'Mie Kuah Irisan Babi', 75, '中$75 / 大$85 / 加大$95', '550-680', ['小麥麩質', '大豆'], ['湯麵', '不含牛'], ['Pork', 'Soup Noodle'], ['Thịt heo', 'Mì nước'], ['Babi', 'Mie Kuah'], false, false, true, '份量實在的鮮嫩豬肉片搭配清爽大骨湯頭。', 'Generous tender pork slices in a comforting clear noodle soup.', 'Thịt heo thái lát tươi mềm trong nước dùng xương thanh ngọt.', 'Irisan daging babi empuk dalam kuah kaldu mie yang gurih.'],
    ['dd16', '鍋燒意麵（王子麵／冬粉）', 'Pot-Simmered Yi Noodles / Vermicelli', 'Mì Ý Đài Loan / Miến Nấu Nồi', 'Mie Kuah Pot / Soun', 75, '中$75 / 大$85 / 加大$95', '550-700', ['小麥麩質', '大豆', '甲殼類', '魚類'], ['湯麵', '不含牛', '鍋燒'], ['Pot Noodles', 'Seafood'], ['Mì nấu nồi', 'Đa dạng'], ['Mie Pot', 'Kuah'], false, false, true, '可選意麵、王子麵或冬粉，配料豐富、湯頭鮮甜。', 'Choice of fried yi-noodles, instant noodles, or vermicelli with rich toppings.', 'Tùy chọn mì chiên, mì gói hoặc miến với nước dùng ngọt thanh nhiều topping.', 'Pilihan mie goreng kering, mie instan, atau soun dengan kuah gurih lengkap.'],
    // 三、吃不膩拌麵
    ['dd17', '肉燥拌麵（附湯豆腐）', 'Braised Pork Dry Noodles (w/ Tofu Soup)', 'Mì Trộn Thịt Băm (Kèm Canh Đậu)', 'Mie Kering Babi Cincang (+Sup Tahu)', 40, '中$40 / 大$50 / 加大$60', '480-600', ['小麥麩質', '大豆'], ['拌麵', '銅板價'], ['Dry Noodles', 'Budget'], ['Mì trộn', 'Giá rẻ'], ['Mie Kering', 'Hemat'], false, false, false, '香濃古早味肉燥拌勻麵條，還貼心附贈湯豆腐，CP值超高！', 'Savory braised pork dry noodles served with complimentary tofu soup.', 'Mì trộn thịt băm đậm đà kèm canh đậu hũ nóng, cực kỳ tiết kiệm.', 'Mie kering dengan saus babi cincang gurih, gratis sup tahu hangat.'],
    ['dd18', '京醬拌麵（附湯豆腐）', 'Sweet Bean Sauce Dry Noodles (w/ Tofu Soup)', 'Mì Trộn Tương Bắc Kinh (Kèm Canh Đậu)', 'Mie Kering Saus Beijing (+Sup Tahu)', 40, '中$40 / 大$50 / 加大$60', '480-600', ['小麥麩質', '大豆'], ['拌麵', '銅板價'], ['Dry Noodles', 'Sweet Sauce'], ['Mì trộn', 'Sốt tương'], ['Mie Kering', 'Saus Manis'], false, false, false, '鹹甜回甘的特製京醬拌麵，附湯豆腐，百吃不膩。', 'Rich sweet-savory Beijing bean paste dry noodles with tofu soup.', 'Mì trộn sốt tương mặn ngọt đậm đà, tặng kèm canh đậu hũ.', 'Mie kering saus kedelai manis gurih ala Beijing, dilengkapi sup tahu.'],
    ['dd19', '香辣拌麵（附湯豆腐）', 'Spicy Dry Noodles (w/ Tofu Soup)', 'Mì Trộn Cay Thơm (Kèm Canh Đậu)', 'Mie Kering Pedas Harum (+Sup Tahu)', 40, '中$40 / 大$50 / 加大$60', '480-600', ['小麥麩質', '大豆', '芝麻'], ['拌麵', '辣', '銅板價'], ['Dry Noodles', 'Spicy'], ['Mì trộn', 'Cay'], ['Mie Kering', 'Pedas'], false, false, false, '特製香辣油蔥醬拌麵，香氣十足又開胃，附湯豆腐。', 'Aromatic chili oil tossed noodles served with tofu soup.', 'Mì trộn dầu ớt thơm nồng kích thích vị giác, kèm canh đậu hũ.', 'Mie kering bumbu minyak cabai harum pedas dengan sup tahu.'],
    ['dd20', '牛肉拌麵（附清湯）', 'Beef Dry Noodles (w/ Clear Soup)', 'Mì Khô Thịt Bò (Kèm Canh)', 'Mie Kering Daging Sapi (+Kuah)', 95, '中$95 / 大$105 / 加大$115', '650-800', ['小麥麩質', '大豆'], ['拌麵', '含牛'], ['Beef', 'Dry Noodles'], ['Mì khô', 'Thịt bò'], ['Mie Kering', 'Sapi'], false, false, true, '大塊滷牛肉搭配濃郁乾拌醬汁，並附一碗熱清湯。', 'Tender braised beef over savory tossed noodles with a side of clear soup.', 'Thịt bò kho mềm trộn cùng sợi mì dai thấm sốt, kèm chén canh nóng.', 'Potongan daging sapi empuk di atas mie kering gurih plus kuah bening.'],
    ['dd21', '牛五花拌麵（附清湯）', 'Beef Belly Dry Noodles (w/ Clear Soup)', 'Mì Khô Ba Chỉ Bò (Kèm Canh)', 'Mie Kering Sapi Belly (+Kuah)', 85, '中$85 / 大$95 / 加大$105', '650-800', ['小麥麩質', '大豆'], ['拌麵', '含牛'], ['Beef Belly', 'Dry Noodles'], ['Ba chỉ bò', 'Mì khô'], ['Sapi Belly', 'Mie Kering'], false, false, true, '軟嫩牛五花搭配特製拌麵醬與附贈清湯，滿足感十足。', 'Juicy beef belly slices tossed with savory noodles and clear soup.', 'Ba chỉ bò mềm béo ăn cùng mì trộn đậm đà và canh thanh.', 'Irisan sapi belly juicy di atas mie kering gurih dengan kuah bening.'],
    ['dd22', '豬肉片拌麵（附清湯）', 'Sliced Pork Dry Noodles (w/ Clear Soup)', 'Mì Khô Thịt Heo (Kèm Canh)', 'Mie Kering Irisan Babi (+Kuah)', 75, '中$75 / 大$85 / 加大$95', '580-720', ['小麥麩質', '大豆'], ['拌麵', '不含牛'], ['Pork', 'Dry Noodles'], ['Thịt heo', 'Mì khô'], ['Babi', 'Mie Kering'], false, false, true, '鮮嫩豬肉片鋪滿乾拌麵，另附清爽熱湯。', 'Tender sliced pork over flavorful dry noodles with clear soup.', 'Thịt heo thái lát mềm ngon phủ trên mì trộn, kèm canh nóng.', 'Irisan daging babi empuk di atas mie kering gurih plus kuah bening.'],
    // 四、飯類
    ['dd23', '滷肉飯（附油豆腐）', 'Braised Pork Rice (w/ Fried Tofu)', 'Cơm Thịt Kho (Kèm Đậu Hũ Chiên)', 'Nasi Babi Kecap (+Tahu Goreng)', 40, '中$40 / 大$50', '500-650', ['大豆'], ['飯食', '銅板價'], ['Rice', 'Braised Pork'], ['Cơm', 'Thịt kho'], ['Nasi', 'Hemat'], false, false, false, '鹹香油亮的台式滷肉飯，還附贈入味油豆腐。', 'Classic Taiwanese braised pork over rice with braised fried tofu.', 'Cơm thịt kho Đài Loan béo thơm đậm đà, tặng kèm đậu hũ chiên kho.', 'Nasi babi semur kecap khas Taiwan lengkap dengan tahu goreng semur.'],
    ['dd24', '排骨飯（附油豆腐）', 'Pork Rib Rice (w/ Fried Tofu)', 'Cơm Sườn Heo (Kèm Đậu Hũ Chiên)', 'Nasi Iga Babi (+Tahu Goreng)', 60, '中$60 / 大$70', '650-800', ['小麥麩質', '大豆'], ['飯食', '排骨'], ['Rice', 'Pork Rib'], ['Cơm', 'Sườn heo'], ['Nasi', 'Iga Babi'], false, false, true, '香酥入味的排骨搭配白飯與油豆腐，平價飽足。', 'Flavorful fried pork rib over steamed rice with fried tofu.', 'Sườn heo đậm đà ăn kèm cơm nóng và đậu hũ chiên, no bụng giá rẻ.', 'Iga babi gurih dengan nasi hangat dan tahu goreng, hemat dan mengenyangkan.'],
    ['dd25', '打拋豬飯', 'Thai Basil Pork Rice', 'Cơm Thịt Heo Xào Lá Quế Thái', 'Nasi Babi Kemangi Thailand', 65, '單一尺寸 $65', '600-750', ['大豆', '魚類'], ['飯食', '辣', '泰式'], ['Rice', 'Thai Basil'], ['Cơm', 'Kiểu Thái'], ['Nasi', 'Pedas Thai'], false, false, true, '九層塔與微辣絞肉爆炒出濃郁泰式香氣，超級下飯。', 'Savory spicy stir-fried minced pork with Thai basil over rice.', 'Thịt heo băm xào húng quế cay nhẹ kiểu Thái, cực kỳ đưa cơm.', 'Daging babi cincang tumis kemangi pedas ala Thailand di atas nasi hangat.'],
    // 五、湯品
    ['dd26', '青菜湯', 'Seasonal Vegetable Soup', 'Canh Rau Xanh', 'Sup Sayur Segar', 15, '單一尺寸 $15', '40-60', [], ['湯品', '素食可'], ['Soup', 'Veg'], ['Canh', 'Rau'], ['Sup', 'Sayur'], true, true, false, '清爽解膩的當季燙青菜清湯，只要15元。', 'Light and refreshing seasonal greens in clear broth.', 'Canh rau xanh theo mùa thanh mát, chỉ 15$.', 'Sup sayur musiman kuah bening yang segar dan hemat.'],
    ['dd27', '牛清湯', 'Clear Beef Broth', 'Nước Dùng Bò Thanh', 'Sup Kaldu Sapi Bening', 15, '單一尺寸 $15', '60-90', ['大豆'], ['湯品', '含牛'], ['Soup', 'Beef Broth'], ['Canh', 'Nước bò'], ['Sup', 'Kaldu Sapi'], false, true, false, '溫熱醇厚的招牌牛肉清湯，配乾麵或滷肉飯最對味。', 'Warm aromatic beef broth, the ideal pairing for dry noodles or rice.', 'Nước dùng bò nóng hổi thơm ngon, rất hợp ăn kèm mì khô hoặc cơm.', 'Kaldu sapi hangat yang harum, pas untuk teman mie kering atau nasi.'],
    ['dd28', '榨菜肉絲湯', 'Pickled Mustard & Pork Soup', 'Canh Dưa Cải Thịt Sợi', 'Sup Sawi Asin & Babi', 20, '單一尺寸 $20', '90-130', ['大豆'], ['湯品', '不含牛'], ['Soup', 'Pork'], ['Canh', 'Dưa cải'], ['Sup', 'Sawi Asin'], false, true, false, '爽脆榨菜與肉絲煮出清甜湯頭。', 'Savory clear soup with crunchy pickled mustard greens and pork.', 'Canh dưa cải giòn và thịt sợi thanh ngọt dễ uống.', 'Sup kuah bening dengan sawi asin renyah dan daging babi suwir.'],
    ['dd29', '餛飩湯', 'Wonton Soup', 'Canh Hoành Thánh', 'Sup Pangsit', 25, '單一尺寸 $25', '180-240', ['小麥麩質', '大豆'], ['湯品', '餛飩'], ['Soup', 'Wonton'], ['Canh', 'Hoành thánh'], ['Sup', 'Pangsit'], false, false, true, '鮮嫩多汁的手工餛飩湯，暖胃首選。', 'Hot savory broth filled with tender pork wontons.', 'Canh hoành thánh nhân thịt tươi nóng hổi, ấm bụng.', 'Sup hangat berisi pangsit daging lembut yang gurih.'],
    ['dd30', '鴨血／豆腐湯', 'Duck Blood & Tofu Soup', 'Canh Huyết Vịt / Đậu Hũ', 'Sup Darah Bebek & Tahu', 25, '單一尺寸 $25', '120-180', ['大豆'], ['湯品', '鴨血豆腐'], ['Soup', 'Tofu'], ['Canh', 'Đậu hũ'], ['Sup', 'Tahu'], false, true, true, '滑嫩鴨血與入味豆腐，低碳高蛋白的暖心湯品。', 'Silky duck blood and flavorful tofu in hot broth.', 'Huyết vịt mềm mượt và đậu hũ thấm vị trong nước dùng nóng.', 'Darah bebek lembut dan tahu gurih dalam kuah hangat rendah karbo.'],
    ['dd31', '牛湯餛飩湯', 'Beef Broth Wonton Soup', 'Canh Hoành Thánh Nước Bò', 'Sup Pangsit Kuah Sapi', 25, '單一尺寸 $25', '200-260', ['小麥麩質', '大豆'], ['湯品', '含牛', '餛飩'], ['Soup', 'Beef Broth'], ['Canh', 'Nước bò'], ['Sup', 'Kuah Sapi'], false, false, true, '以香濃牛湯為底的餛飩湯，雙重享受。', 'Plump wontons served in rich house beef broth.', 'Hoành thánh mềm ngon kết hợp nước dùng bò đậm đà.', 'Pangsit lembut disajikan dalam kuah kaldu sapi yang kaya rasa.'],
    ['dd32', '牛肉湯', 'Beef Chunk Soup', 'Canh Thịt Bò', 'Sup Daging Sapi', 75, '單一尺寸 $75', '320-420', ['大豆'], ['湯品', '含牛'], ['Soup', 'Beef'], ['Canh', 'Thịt bò'], ['Sup', 'Daging Sapi'], false, true, true, '滿滿軟嫩牛肉塊搭配濃郁原汁湯頭，低碳高蛋白。', 'Generous tender beef chunks in rich broth—low-carb & high-protein.', 'Nhiều thịt bò hầm mềm trong nước dùng đậm đà, giàu đạm ít tinh bột.', 'Potongan daging sapi empuk melimpah dalam kuah gurih tinggi protein.'],
    ['dd33', '牛五花湯', 'Beef Belly Soup', 'Canh Ba Chỉ Bò', 'Sup Sapi Belly', 70, '單一尺寸 $70', '350-450', ['大豆'], ['湯品', '含牛'], ['Soup', 'Beef Belly'], ['Canh', 'Ba chỉ bò'], ['Sup', 'Sapi Belly'], false, true, true, '鮮嫩牛五花肉片現燙入湯，肉香濃郁。', 'Freshly blanched beef belly slices in steaming savory broth.', 'Thịt ba chỉ bò nhúng nóng trong nước dùng thơm ngọt.', 'Irisan sapi belly empuk dalam kuah kaldu panas yang harum.'],
    // 六、個人獨享／小菜
    ['dd34', '油豆腐（2個）', 'Braised Fried Tofu (2 pcs)', 'Đậu Hũ Chiên Kho (2 miếng)', 'Tahu Goreng Semur (2 pcs)', 15, '2個 $15', '120-160', ['大豆'], ['小菜', '素食可'], ['Side Dish', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], true, true, true, '吸滿滷汁的多汁油豆腐，一份2個。', 'Two pieces of juicy braised fried tofu.', 'Đậu hũ chiên thấm đẫm nước kho đậm đà, 2 miếng mỗi phần.', 'Dua potong tahu goreng yang meresap kuah semur gurih.'],
    ['dd35', '滷蛋（1顆）', 'Braised Egg (1 pc)', 'Trứng Kho (1 quả)', 'Telur Semur Kecap (1 btr)', 15, '1顆 $15', '80-100', ['大豆'], ['小菜', '蛋奶素'], ['Side Dish', 'Egg'], ['Món phụ', 'Trứng'], ['Lauk', 'Telur'], true, true, true, '滷到蛋白Q彈入味的經典台式滷蛋。', 'Classic savory soy-braised egg.', 'Trứng kho nước tương đậm vị, lòng trắng dai ngon.', 'Telur rebus semur kecap klasik yang gurih dan tinggi protein.'],
    ['dd36', '小黃瓜（50g）', 'Marinated Cucumber (50g)', 'Dưa Leo Trộn (50g)', 'Acar Timun Segar (50g)', 15, '50g $15', '35-50', ['芝麻'], ['小菜', '素食可'], ['Side Dish', 'Veg'], ['Món phụ', 'Dưa leo'], ['Lauk', 'Timun'], true, true, false, '清脆爽口的涼拌小黃瓜，解膩必點。', 'Crisp, refreshing garlic-sesame marinated cucumber.', 'Dưa leo trộn giòn mát giải ngấy cực tốt.', 'Timun segar renyah bumbu bawang wijen, cocok pelepas dahaga.'],
    ['dd37', '韓式泡菜（50g）', 'Korean Kimchi (50g)', 'Kim Chi Hàn Quốc (50g)', 'Kimchi Korea (50g)', 15, '50g $15', '30-45', ['甲殼類', '魚類'], ['小菜', '韓式', '辣'], ['Side Dish', 'Kimchi'], ['Món phụ', 'Kim chi'], ['Lauk', 'Kimchi'], false, true, false, '酸辣清脆的韓式泡菜，配飯配麵都開胃。', 'Tangy, crunchy spicy Korean kimchi side dish.', 'Kim chi Hàn Quốc giòn cay, ăn kèm mì hay cơm đều ngon.', 'Kimchi Korea asam pedas renyah untuk penambah selera makan.'],
    ['dd38', '滷花生（50g）', 'Braised Peanuts (50g)', 'Đậu Phộng Kho (50g)', 'Kacang Tanah Semur (50g)', 15, '50g $15', '180-230', ['花生', '大豆'], ['小菜', '素食可'], ['Side Dish', 'Peanuts'], ['Món phụ', 'Đậu phộng'], ['Lauk', 'Kacang'], true, true, true, '慢火滷製到綿密入味的古早味滷花生。', 'Tender slow-braised soy-spiced peanuts.', 'Đậu phộng hầm mềm bùi thấm gia vị truyền thống.', 'Kacang tanah rebus bumbu kecap empuk dan gurih.'],
    ['dd39', '麥青菜', 'Blanched Seasonal Greens', 'Rau Xanh Luộc', 'Sayur Rebus Segar', 25, '單一份 $25', '60-90', ['大豆'], ['小菜', '素食可'], ['Side Dish', 'Veg'], ['Món phụ', 'Rau xanh'], ['Lauk', 'Sayur'], true, true, false, '現燙鮮脆青菜淋上特製醬汁，補充每日纖維。', 'Fresh blanched greens drizzled with savory sauce.', 'Rau xanh luộc tươi giòn rưới nước sốt đậm đà.', 'Sayuran hijau rebus segar dengan siraman saus gurih.'],
    ['dd40', '京醬抄手（11顆）', 'Sweet Bean Sauce Wontons (11 pcs)', 'Hoành Thánh Tương Bắc Kinh (11 viên)', 'Pangsit Saus Beijing (11 pcs)', 50, '11顆 $50', '420-520', ['小麥麩質', '大豆'], ['小菜', '抄手'], ['Wontons', 'Sweet Sauce'], ['Hoành thánh', 'Sốt tương'], ['Pangsit', 'Saus Manis'], false, false, true, '飽滿鮮肉抄手共11顆，拌入鹹甜香濃京醬，份量超值。', '11 plump wontons tossed in rich sweet-savory Beijing bean sauce.', '11 viên hoành thánh đầy đặn trộn sốt tương Bắc Kinh mặn ngọt.', '11 pangsit lembut diaduk saus kedelai manis gurih ala Beijing.'],
    ['dd41', '香辣抄手（11顆）', 'Spicy Chili Oil Wontons (11 pcs)', 'Hoành Thánh Dầu Ớt (11 viên)', 'Pangsit Minyak Cabai (11 pcs)', 50, '11顆 $50', '450-550', ['小麥麩質', '大豆', '芝麻'], ['小菜', '抄手', '辣'], ['Wontons', 'Spicy'], ['Hoành thánh', 'Cay'], ['Pangsit', 'Pedas'], false, false, true, '11顆滑嫩抄手淋上招牌香辣紅油，香辣過癮。', '11 tender wontons tossed in aromatic spicy chili oil.', '11 viên hoành thánh mềm mượt trộn dầu ớt cay thơm hấp dẫn.', '11 pangsit lembut dengan siraman minyak cabai pedas harum.'],
    // 七、不定時限定
    ['dd42', '水餃（一份10顆）', 'Boiled Dumplings (10 pcs, Limited)', 'Há Cảo Luộc (10 viên - Giới hạn)', 'Pangsit Rebus (10 pcs - Terbatas)', 65, '10顆 $65（不定時限定）', '480-580', ['小麥麩質', '大豆'], ['限定', '水餃'], ['Dumplings', 'Limited'], ['Há cảo', 'Giới hạn'], ['Pangsit', 'Terbatas'], false, false, true, '不定時限定供應！皮Q餡飽滿的手工水餃10顆。', 'Limited availability! 10 plump, juicy boiled pork dumplings.', 'Món giới hạn không cố định! 10 viên há cảo luộc vỏ dai nhân đầy.', 'Menu terbatas! 10 pangsit rebus kulit kenyal dengan isian daging juicy.'],
    ['dd43', '皮蛋瘦肉粥', 'Century Egg & Pork Congee (Limited)', 'Cháo Trứng Bắc Thảo Thịt Nạc', 'Bubur Telur Pitan & Babi', 70, '單一尺寸 $70（不定時限定）', '380-480', ['大豆'], ['限定', '粥品'], ['Congee', 'Limited'], ['Cháo', 'Giới hạn'], ['Bubur', 'Terbatas'], false, false, true, '不定時限定供應！綿密熬煮的經典皮蛋瘦肉粥，溫潤好消化。', 'Limited availability! Silky congee with century egg and lean pork.', 'Món giới hạn! Cháo nấu nhừ mềm mịn với trứng bắc thảo và thịt nạc.', 'Menu terbatas! Bubur lembut dengan telur pitan dan daging babi tanpa lemak.'],
    // 八、加購價
    ['dd44', '加購：餛飩（3顆）', 'Add-on: Wontons (3 pcs)', 'Mua thêm: Hoành Thánh (3 viên)', 'Tambahan: Pangsit (3 pcs)', 10, '加購價 3顆 $10', '90-120', ['小麥麩質', '大豆'], ['加購', '餛飩'], ['Add-on', 'Wontons'], ['Mua thêm', 'Hoành thánh'], ['Tambahan', 'Pangsit'], false, false, false, '超值加購3顆鮮肉餛飩，為湯麵增添豐富口感。', 'Add 3 extra pork wontons to any meal for just $10.', 'Thêm 3 viên hoành thánh tươi cho món ăn thêm phần hấp dẫn.', 'Tambah 3 pangsit daging segar hanya $10 untuk melengkapi mie Anda.'],
    ['dd45', '加購：牛五花（1份）', 'Add-on: Beef Belly (1 portion)', 'Mua thêm: Ba Chỉ Bò (1 phần)', 'Tambahan: Sapi Belly (1 porsi)', 60, '加購價 1份 $60', '220-280', ['大豆'], ['加購', '含牛'], ['Add-on', 'Beef Belly'], ['Mua thêm', 'Ba chỉ bò'], ['Tambahan', 'Sapi Belly'], false, true, true, '肉食控必加！單點加購一份鮮嫩牛五花。', 'Extra portion of tender beef belly for meat lovers.', 'Thêm 1 phần thịt ba chỉ bò mềm béo cho tín đồ mê thịt.', 'Tambahan 1 porsi irisan sapi belly empuk untuk pecinta daging.'],
    ['dd46', '加購：牛清湯（1包）', 'Add-on: Clear Beef Broth (1 bag)', 'Mua thêm: Nước Dùng Bò (1 túi)', 'Tambahan: Kaldu Sapi (1 bungkus)', 35, '加購價 1包 $35', '80-120', ['大豆'], ['加購', '含牛'], ['Add-on', 'Beef Broth'], ['Mua thêm', 'Nước bò'], ['Tambahan', 'Kaldu Sapi'], false, true, false, '外帶一包招牌牛清湯，回家煮麵煮湯都百搭。', 'Take home a bag of house-simmered beef broth.', 'Mua thêm 1 túi nước dùng bò mang về tự nấu siêu tiện lợi.', 'Bawa pulang 1 bungkus kuah kaldu sapi khas untuk dimasak di rumah.']
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, sizeNote, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, dz, de, dv, di]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal,
    allergens, tags_zh, tags_en, tags_vi, tags_id, halal: false, veg, low_carb, high_protein,
    desc_zh: `${sizeNote}。${dz}`,
    desc_en: `${sizeNote}. ${de}`,
    desc_vi: `${sizeNote}. ${dv}`,
    desc_id: `${sizeNote}. ${di}`
  }));
};

const buildWenXiangItems = () => {
  const r_id = 'ChIJC68kDuo4aTQRVglq5Ud3voM';
  const rows = [
    // 一、麵食類
    ['wx1', '牛三寶麵', 'Beef Tri-Treasure Noodle Soup', 'Mì Bò Tam Bảo (Thịt, Gân, Sách)', 'Mie Sapi Tiga Harta (Daging, Urat, Babat)', 230, '750-920', ['小麥麩質', '大豆'], ['麵食', '牛肉麵', '人氣'], ['Beef', 'Combo'], ['Mì bò', 'Tam bảo'], ['Mie Sapi', 'Komplit'], false, false, true, '一次品嚐牛腱肉、軟Q牛筋與爽脆牛肚三種頂級口感，湯頭香濃醇厚。', 'Rich braised beef broth loaded with beef shank, tender tendon, and tripe.', 'Thưởng thức trọn vẹn bắp bò, gân bò mềm dẻo và sách bò giòn trong nước dùng đậm đà.', 'Perpaduan daging sapi, urat empuk, dan babat renyah dalam kuah kaldu kaya rasa.'],
    ['wx2', '半筋半肉麵（附1圓盤小菜）', 'Half Tendon Half Beef Noodles (w/ Side Dish)', 'Mì Bò Nửa Gân Nửa Thịt (Kèm Đĩa Phụ)', 'Mie Sapi Daging & Urat (+Lauk)', 200, '720-880', ['小麥麩質', '大豆'], ['麵食', '牛肉麵', '附小菜'], ['Beef & Tendon', 'Side Included'], ['Gân bò', 'Kèm món phụ'], ['Daging Urat', 'Plus Lauk'], false, false, true, '膠質滿滿的牛筋與厚實牛肉完美比例，還附贈一份40元圓盤小菜！', 'Perfect balance of melt-in-mouth beef tendon and shank, includes 1 side dish.', 'Tỷ lệ hoàn hảo giữa gân bò giàu collagen và thịt bò mềm, tặng kèm 1 đĩa món phụ.', 'Kombinasi pas urat sapi kenyal dan daging empuk, sudah termasuk 1 piring lauk.'],
    ['wx3', '牛筋麵', 'Braised Beef Tendon Noodles', 'Mì Gân Bò Hầm', 'Mie Urat Sapi Semur', 190, '680-820', ['小麥麩質', '大豆'], ['麵食', '牛筋'], ['Beef Tendon', 'Noodles'], ['Gân bò', 'Mì'], ['Urat Sapi', 'Mie'], false, false, true, '慢火燉煮至軟糯入味的滿滿牛筋，入口即化、膠質豐富。', 'Slow-braised gelatinous beef tendon chunks in fragrant noodle soup.', 'Gân bò hầm lửa nhỏ mềm tan, thấm đẫm hương vị và giàu collagen.', 'Urat sapi dimasak perlahan hingga lembut lumer di mulut dengan kuah harum.'],
    ['wx4', '牛肚麵', 'Braised Beef Tripe Noodles', 'Mì Sách Bò Hầm', 'Mie Babat Sapi Semur', 170, '600-750', ['小麥麩質', '大豆'], ['麵食', '牛肚'], ['Beef Tripe', 'Noodles'], ['Sách bò', 'Mì'], ['Babat Sapi', 'Mie'], false, false, true, '處理乾淨且滷得入味的彈牙牛肚，搭配招牌紅燒湯頭超順口。', 'Tender yet bouncy braised beef tripe served in aromatic noodle soup.', 'Sách bò làm sạch hầm thấm vị, giòn dai vừa phải trong nước dùng đậm đà.', 'Babat sapi bersih empuk berbumbu semur disajikan dengan mie kuah gurih.'],
    ['wx5', '牛肉麵', 'Signature Beef Noodle Soup', 'Mì Bò Đặc Trưng Wen Xiang', 'Mie Kuah Sapi Khas Wen Xiang', 150, '650-800', ['小麥麩質', '大豆'], ['麵食', '牛肉麵', '招牌'], ['Beef', 'Signature'], ['Mì bò', 'Đặc trưng'], ['Mie Sapi', 'Andalan'], false, false, true, '聞香最經典的招牌牛肉麵，大塊牛肉軟嫩不柴，湯頭香醇順口。', 'Wen Xiang’s iconic braised beef noodle soup with tender beef chunks.', 'Món mì bò kinh điển nhất của quán với thịt bò mềm thơm và nước dùng đậm đà.', 'Mie sapi andalan Wen Xiang dengan potongan daging besar empuk dan kuah harum.'],
    ['wx6', '牛肉湯麵', 'Beef Broth Noodles', 'Mì Nước Dùng Bò', 'Mie Kuah Kaldu Sapi', 100, '450-550', ['小麥麩質', '大豆'], ['麵食', '牛肉湯麵'], ['Beef Broth', 'Noodles'], ['Nước bò', 'Mì'], ['Kuah Sapi', 'Mie'], false, false, false, '香濃紅燒牛肉原湯搭配Q彈麵條，簡單純粹的好滋味。', 'Chewy noodles served in signature aromatic braised beef broth.', 'Sợi mì dai ngon hòa quyện trong nước dùng bò hầm đặc trưng.', 'Mie kenyal dalam kuah kaldu sapi semur yang harum dan gurih.'],
    ['wx7', '榨菜肉絲麵', 'Pickled Mustard & Pork Noodles', 'Mì Dưa Cải Thịt Sợi', 'Mie Sawi Asin & Daging Suwir', 100, '500-620', ['小麥麩質', '大豆'], ['麵食', '不含牛'], ['Pickled Veg', 'Pork'], ['Dưa cải', 'Thịt sợi'], ['Sawi Asin', 'Mie'], false, false, false, '不吃牛的好選擇！脆口榨菜與嫩肉絲搭配清甜湯頭。', 'Great non-beef option with crisp pickled mustard greens and shredded pork.', 'Lựa chọn tuyệt vời không thịt bò với dưa cải giòn và thịt sợi mềm.', 'Pilihan nikmat tanpa sapi dengan sawi asin renyah dan suwiran daging babi.'],
    // 二、小菜類
    ['wx8', '圓盤小菜', 'Assorted Side Dish Plate', 'Đĩa Món Phụ Tự Chọn', 'Piring Lauk Pendamping', 40, '120-200', ['大豆', '芝麻'], ['小菜'], ['Side Dish'], ['Món phụ'], ['Lauk'], false, true, false, '店內冰箱自選多樣清爽開胃圓盤小菜。', 'Choice of assorted chilled or braised side dishes.', 'Đĩa món ăn kèm đa dạng, tươi mát giúp bữa ăn thêm phong phú.', 'Pilihan aneka lauk pendamping segar khas kedai.'],
    ['wx9', '牛筋（每份）', 'Braised Beef Tendon Plate', 'Đĩa Gân Bò Kho', 'Porsi Urat Sapi Semur', 160, '300-400', ['大豆'], ['小菜', '含牛'], ['Beef Tendon', 'High-protein'], ['Gân bò', 'Món phụ'], ['Urat Sapi', 'Lauk'], false, true, true, '單點一份香濃入味的軟Q滷牛筋，低碳高蛋白。', 'Single plate of tender soy-braised beef tendon—low-carb & high-protein.', 'Một phần gân bò hầm mềm dẻo đậm đà, giàu collagen.', 'Seporsi urat sapi semur empuk tinggi protein dan rendah karbo.'],
    ['wx10', '牛肚（每份）', 'Braised Beef Tripe Plate', 'Đĩa Sách Bò Kho', 'Porsi Babat Sapi Semur', 140, '240-320', ['大豆'], ['小菜', '含牛'], ['Beef Tripe', 'High-protein'], ['Sách bò', 'Món phụ'], ['Babat Sapi', 'Lauk'], false, true, true, '滷製入味且口感Q彈的切片牛肚，配麵絕佳。', 'Sliced braised beef tripe with savory glaze—great for sharing.', 'Sách bò kho thái lát giòn dai đậm vị, ăn kèm mì rất hợp.', 'Irisan babat sapi semur gurih kenyal, cocok untuk lauk pendamping.'],
    ['wx11', '皮蛋豆腐', 'Century Egg & Chilled Tofu', 'Đậu Hũ Trứng Bắc Thảo', 'Tahu Dingin & Telur Pitan', 45, '180-240', ['大豆', '魚類'], ['小菜', '豆腐'], ['Tofu', 'Century Egg'], ['Đậu hũ', 'Trứng bắc thảo'], ['Tahu', 'Telur Pitan'], false, true, true, '冰涼滑嫩嫩豆腐搭配皮蛋、柴魚片與醬油膏，清爽開胃。', 'Silky chilled tofu topped with century egg, bonito flakes, and soy glaze.', 'Đậu hũ non mát lạnh ăn kèm trứng bắc thảo, cá bào và nước tương sệt.', 'Tahu sutra dingin dengan telur pitan, serutan ikan bonito, dan kecap manis.'],
    ['wx12', '白豆腐', 'Chilled White Tofu', 'Đậu Hũ Trắng Lạnh', 'Tahu Putih Dingin', 30, '100-140', ['大豆'], ['小菜', '素食可'], ['Tofu', 'Veg'], ['Đậu hũ', 'Chay'], ['Tahu', 'Vegetarian'], true, true, true, '單純滑嫩的白豆腐淋上醬油膏，清爽無負擔。', 'Simple chilled soft tofu drizzled with sweet soy glaze.', 'Đậu hũ trắng mềm mịn rưới nước tương, thanh mát nhẹ nhàng.', 'Tahu putih lembut dingin dengan siraman kecap manis, ringan dan sehat.'],
    ['wx13', '滷蛋（1顆）', 'Braised Egg (1 pc)', 'Trứng Kho (1 quả)', 'Telur Semur (1 btr)', 15, '80-100', ['大豆'], ['小菜', '蛋奶素'], ['Egg', 'Side Dish'], ['Trứng kho', 'Món phụ'], ['Telur', 'Lauk'], true, true, true, '滷得入味鹹香的台式滷蛋。', 'Savory soy-braised egg.', 'Trứng kho nước tương đậm đà.', 'Telur semur kecap yang gurih.'],
    ['wx14', '皮蛋（1顆）', 'Century Egg (1 pc)', 'Trứng Bắc Thảo (1 quả)', 'Telur Pitan (1 btr)', 15, '90-110', [], ['小菜', '蛋奶素'], ['Century Egg', 'Side Dish'], ['Trứng bắc thảo', 'Món phụ'], ['Telur Pitan', 'Lauk'], true, true, true, '口感Q彈滑潤的單顆皮蛋，可單吃或配麵。', 'Single preserved century egg with creamy yolk.', 'Trứng bắc thảo lòng đỏ béo ngậy đặc trưng.', 'Satu butir telur pitan dengan kuning telur lembut khas.']
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal,
    allergens, tags_zh, tags_en, tags_vi, tags_id, halal: false, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

const buildSuBoItems = () => {
  const r_id = 'ChIJ2YJmaMI4aTQRtNSVhrgJeLg';
  const brothInfo = {
    '豚骨': { en: 'Tonkotsu', vi: 'Xương Heo Tonkotsu', id: 'Tonkotsu', allergens: ['大豆'], desc_zh: '香濃醇厚豚骨湯頭', desc_en: 'rich tonkotsu pork broth', desc_vi: 'nước dùng xương heo béo ngậy', desc_id: 'kuah kaldu tulang babi gurih' },
    '味噌': { en: 'Miso', vi: 'Sốt Miso', id: 'Miso', allergens: ['大豆'], desc_zh: '甘醇日式味噌湯底', desc_en: 'savory Japanese miso broth', desc_vi: 'nước dùng miso Nhật đậm đà', desc_id: 'kuah miso Jepang gurih' },
    '辣汁': { en: 'Spicy Sauce', vi: 'Sốt Cay', id: 'Saus Pedas', allergens: ['大豆', '芝麻'], desc_zh: '香辣開胃特製辣汁湯底', desc_en: 'aromatic spicy chili broth', desc_vi: 'nước dùng sốt cay kích thích', desc_id: 'kuah saus pedas harum' },
    '辣味': { en: 'Spicy', vi: 'Vị Cay', id: 'Pedas', allergens: ['大豆', '芝麻'], desc_zh: '微辣帶勁的特製辣味湯底', desc_en: 'flavorful spicy broth', desc_vi: 'nước dùng cay nồng đậm vị', desc_id: 'kuah pedas menggugah selera' },
    '香辣': { en: 'Fragrant Spicy', vi: 'Cay Thơm', id: 'Pedas Harum', allergens: ['大豆', '芝麻'], desc_zh: '層次豐富的香辣湯頭', desc_en: 'fragrant spicy broth', desc_vi: 'nước dùng cay thơm nồng nàn', desc_id: 'kuah pedas harum kaya rempah' },
    '榨菜': { en: 'Pickled Mustard', vi: 'Dưa Cải', id: 'Sawi Asin', allergens: ['大豆'], desc_zh: '爽脆榨菜清甜湯底', desc_en: 'crisp pickled mustard broth', desc_vi: 'nước dùng dưa cải thanh ngọt', desc_id: 'kuah sawi asin segar' },
    '泡菜': { en: 'Kimchi', vi: 'Kim Chi', id: 'Kimchi', allergens: ['大豆', '甲殼類', '魚類'], desc_zh: '酸辣開胃韓式泡菜湯底', desc_en: 'tangy Korean kimchi broth', desc_vi: 'nước dùng kim chi chua cay', desc_id: 'kuah kimchi Korea asam pedas' },
    '黑胡椒': { en: 'Black Pepper', vi: 'Tiêu Đen', id: 'Lada Hitam', allergens: ['大豆'], desc_zh: '濃郁辛香黑胡椒湯底', desc_en: 'bold aromatic black pepper broth', desc_vi: 'nước dùng tiêu đen nồng ấm', desc_id: 'kuah lada hitam harum hangat' },
    '咖哩': { en: 'Curry', vi: 'Cà Ri', id: 'Kari', allergens: ['大豆'], desc_zh: '溫潤濃香咖哩湯底', desc_en: 'rich aromatic curry broth', desc_vi: 'nước dùng cà ri thơm béo', desc_id: 'kuah kari kental harum' },
    '茄汁': { en: 'Tomato', vi: 'Sốt Cà Chua', id: 'Tomat', allergens: ['大豆'], desc_zh: '酸甜清爽番茄茄汁湯底', desc_en: 'sweet-tangy tomato broth', desc_vi: 'nước dùng cà chua chua ngọt', desc_id: 'kuah tomat asam manis segar' },
    '蔥燒': { en: 'Scallion Braised', vi: 'Hành Phi Kho', id: 'Bawang Daun', allergens: ['大豆'], desc_zh: '蔥香四溢的經典蔥燒湯底', desc_en: 'fragrant scallion-braised broth', desc_vi: 'nước dùng hành phi thơm lừng', desc_id: 'kuah tumis daun bawang harum' },
    '京燒': { en: 'Kyoto Braised', vi: 'Sốt Kinh Đô', id: 'Semur Klasik', allergens: ['大豆'], desc_zh: '鹹香回甘的特製京燒湯頭', desc_en: 'savory-sweet Kyoto-style broth', desc_vi: 'nước dùng sốt đặc biệt đậm đà', desc_id: 'kuah semur gurih manis khas' },
    '田園': { en: 'Garden Cream', vi: 'Rau Củ Sân Vườn', id: 'Sayur Taman', allergens: ['大豆', '牛奶'], desc_zh: '鮮蔬清甜田園風味湯底', desc_en: 'fresh garden vegetable broth', desc_vi: 'nước dùng rau củ tươi ngọt', desc_id: 'kuah sayuran taman segar' },
    '蕃茄田園': { en: 'Tomato Garden', vi: 'Cà Chua Rau Củ', id: 'Tomat Taman', allergens: ['大豆'], desc_zh: '酸甜番茄搭配豐富時蔬湯底', desc_en: 'fresh tomato & garden veggie broth', desc_vi: 'nước dùng cà chua kết hợp rau củ', desc_id: 'kuah tomat segar dan sayuran' },
    '什錦': { en: 'Assorted', vi: 'Thập Cẩm', id: 'Campur', allergens: ['大豆'], desc_zh: '鮮甜海味什錦高湯', desc_en: 'sweet savory seafood broth', desc_vi: 'nước dùng hải sản ngọt thanh', desc_id: 'kuah kaldu seafood gurih' },
    '極品': { en: 'Premium', vi: 'Thượng Hạng', id: 'Premium', allergens: ['大豆'], desc_zh: '鮮美高湯搭配多隻鮮蝦', desc_en: 'sweet broth loaded with fresh shrimp', desc_vi: 'nước dùng thanh ngọt nhiều tôm tươi', desc_id: 'kuah gurih dengan udang segar melimpah' },
    '頂級': { en: 'Deluxe Jumbo', vi: 'Hảo Hạng Cỡ Lớn', id: 'Jumbo Spesial', allergens: ['大豆'], desc_zh: '豪華大蝦入湯、海味十足', desc_en: 'deluxe broth with jumbo prawns', desc_vi: 'nước dùng cao cấp với tôm sú cỡ lớn', desc_id: 'kuah mewah dengan udang jumbo' },
    '和風': { en: 'Japanese Style', vi: 'Kiểu Nhật', id: 'Ala Jepang', allergens: ['大豆'], desc_zh: '清爽甘甜日式和風湯底', desc_en: 'light Japanese-style veggie broth', desc_vi: 'nước dùng kiểu Nhật thanh đạm', desc_id: 'kuah bening ala Jepang yang ringan' },
    '法式田園': { en: 'French Garden', vi: 'Rau Củ Kiểu Pháp', id: 'Taman Prancis', allergens: ['大豆', '牛奶'], desc_zh: '奶香清甜的法式田園時蔬湯底', desc_en: 'creamy French garden vegetable broth', desc_vi: 'nước dùng rau củ kiểu Pháp béo nhẹ', desc_id: 'kuah krim sayuran ala Prancis' }
  };

  const mainInfo = {
    '燒肉': { en: 'Grilled Pork Ramen', vi: 'Mì Ramen Thịt Nướng', id: 'Ramen Babi Panggang', cal: '600-750', allergens: ['小麥麩質'], veg: false, hp: true, tag_zh: '燒肉拉麵', tag_en: 'Pork Ramen', tag_vi: 'Ramen thịt nướng', tag_id: 'Ramen Babi' },
    '排骨': { en: 'Pork Rib Ramen', vi: 'Mì Ramen Sườn Heo', id: 'Ramen Iga Babi', cal: '680-820', allergens: ['小麥麩質'], veg: false, hp: true, tag_zh: '排骨拉麵', tag_en: 'Rib Ramen', tag_vi: 'Ramen sườn', tag_id: 'Ramen Iga' },
    '牛肉': { en: 'Beef Ramen', vi: 'Mì Ramen Thịt Bò', id: 'Ramen Daging Sapi', cal: '650-800', allergens: ['小麥麩質'], veg: false, hp: true, tag_zh: '牛肉拉麵', tag_en: 'Beef Ramen', tag_vi: 'Ramen bò', tag_id: 'Ramen Sapi' },
    '海鮮': { en: 'Seafood Ramen', vi: 'Mì Ramen Hải Sản', id: 'Ramen Seafood', cal: '520-650', allergens: ['小麥麩質', '甲殼類', '魚類'], veg: false, hp: true, tag_zh: '海鮮拉麵', tag_en: 'Seafood Ramen', tag_vi: 'Ramen hải sản', tag_id: 'Ramen Seafood' },
    '鮮蝦': { en: 'Fresh Shrimp Ramen', vi: 'Mì Ramen Tôm Tươi', id: 'Ramen Udang Segar', cal: '500-620', allergens: ['小麥麩質', '甲殼類'], veg: false, hp: true, tag_zh: '海鮮拉麵', tag_en: 'Shrimp Ramen', tag_vi: 'Ramen tôm', tag_id: 'Ramen Udang' },
    '大蝦': { en: 'Jumbo Prawn Ramen', vi: 'Mì Ramen Tôm Lớn', id: 'Ramen Udang Jumbo', cal: '550-680', allergens: ['小麥麩質', '甲殼類'], veg: false, hp: true, tag_zh: '海鮮拉麵', tag_en: 'Jumbo Prawn', tag_vi: 'Ramen tôm lớn', tag_id: 'Ramen Udang' },
    '蔬菜': { en: 'Vegetable Ramen', vi: 'Mì Ramen Rau Củ', id: 'Ramen Sayuran', cal: '420-520', allergens: ['小麥麩質'], veg: true, hp: false, tag_zh: '蔬菜拉麵', tag_en: 'Veg Ramen', tag_vi: 'Ramen rau củ', tag_id: 'Ramen Sayur' }
  };

  const ramenList = [
    // 燒肉手工拉麵
    ['sb1', '豚骨', '燒肉', '豚骨燒肉手工拉麵', 100],
    ['sb2', '味噌', '燒肉', '味噌燒肉手工拉麵', 110],
    ['sb3', '辣汁', '燒肉', '辣汁燒肉手工拉麵', 110],
    ['sb4', '榨菜', '燒肉', '榨菜燒肉手工拉麵', 110],
    ['sb5', '泡菜', '燒肉', '泡菜燒肉手工拉麵', 120],
    ['sb6', '黑胡椒', '燒肉', '黑胡椒燒肉手工拉麵', 120],
    ['sb7', '咖哩', '燒肉', '咖哩燒肉手工拉麵', 120],
    ['sb8', '茄汁', '燒肉', '茄汁燒肉手工拉麵', 120],
    // 排骨手工拉麵
    ['sb9', '蔥燒', '排骨', '蔥燒排骨手工拉麵', 130],
    ['sb10', '味噌', '排骨', '味噌排骨手工拉麵', 140],
    ['sb11', '辣味', '排骨', '辣味排骨手工拉麵', 140],
    ['sb12', '榨菜', '排骨', '榨菜排骨手工拉麵', 140],
    ['sb13', '泡菜', '排骨', '泡菜排骨手工拉麵', 150],
    ['sb14', '黑胡椒', '排骨', '黑胡椒排骨手工拉麵', 150],
    ['sb15', '咖哩', '排骨', '咖哩排骨手工拉麵', 150],
    ['sb16', '茄汁', '排骨', '茄汁排骨手工拉麵', 150],
    ['sb17', '田園', '排骨', '田園排骨手工拉麵', 150],
    // 牛肉手工拉麵
    ['sb18', '京燒', '牛肉', '京燒牛肉手工拉麵', 150],
    ['sb19', '香辣', '牛肉', '香辣牛肉手工拉麵', 160],
    ['sb20', '泡菜', '牛肉', '泡菜牛肉手工拉麵', 170],
    ['sb21', '黑胡椒', '牛肉', '黑胡椒牛肉手工拉麵', 170],
    ['sb22', '咖哩', '牛肉', '咖哩牛肉手工拉麵', 170],
    ['sb23', '茄汁', '牛肉', '茄汁牛肉手工拉麵', 170],
    ['sb24', '田園', '牛肉', '田園牛肉手工拉麵', 190],
    ['sb25', '蕃茄田園', '牛肉', '蕃茄田園牛肉手工拉麵', 190],
    // 海鮮手工拉麵
    ['sb26', '什錦', '海鮮', '什錦海鮮手工拉麵', 120],
    ['sb27', '味噌', '海鮮', '味噌海鮮手工拉麵', 130],
    ['sb28', '辣味', '海鮮', '辣味海鮮手工拉麵', 130],
    ['sb29', '泡菜', '海鮮', '泡菜海鮮手工拉麵', 140],
    ['sb30', '咖哩', '海鮮', '咖哩海鮮手工拉麵', 140],
    ['sb31', '茄汁', '海鮮', '茄汁海鮮手工拉麵', 140],
    ['sb32', '極品', '鮮蝦', '極品鮮蝦手工拉麵', 170],
    ['sb33', '頂級', '大蝦', '頂級大蝦手工拉麵', 250],
    // 蔬菜手工拉麵
    ['sb34', '和風', '蔬菜', '和風蔬菜手工拉麵', 90],
    ['sb35', '法式田園', '蔬菜', '法式田園蔬菜手工拉麵', 120],
    ['sb36', '咖哩', '蔬菜', '咖哩蔬菜手工拉麵', 120]
  ].map(([id, bKey, mKey, name_zh, price]) => {
    const b = brothInfo[bKey];
    const m = mainInfo[mKey];
    const allergens = Array.from(new Set([...b.allergens, ...m.allergens]));
    return {
      id, r_id, name_zh,
      name_en: `${b.en} ${m.en}`,
      name_vi: `${m.vi} ${b.vi}`,
      name_id: `${m.id} ${b.id}`,
      desc_zh: `蘇菠麵招牌Q彈手工拉麵，搭配${b.desc_zh}與主料「${mKey}」，香氣十足。`,
      desc_en: `Signature handmade chewy ramen served in ${b.desc_en} with ${m.en.toLowerCase()} toppings.`,
      desc_vi: `Mì ramen thủ công dai ngon kết hợp ${b.desc_vi}, cực kỳ hấp dẫn.`,
      desc_id: `Ramen buatan tangan kenyal disajikan dengan ${b.desc_id} yang nikmat.`,
      price, takeout: true, open_now: true, cal: m.cal, allergens,
      tags_zh: ['手工拉麵', m.tag_zh], tags_en: ['Ramen', m.tag_en], tags_vi: ['Ramen', m.tag_vi], tags_id: ['Ramen', m.tag_id],
      halal: false, veg: m.veg, low_carb: false, high_protein: m.hp
    };
  });

  // 單點品項
  const sides = [
    ['sb37', '單點：燒肉', 'Side: Grilled Pork', 'Gọi thêm: Thịt Nướng', 'Tambahan: Babi Panggang', 40, '200-260', ['大豆'], false, true, true, '單點香煎嫩燒肉一份。', 'Single side portion of savory grilled pork.', 'Một phần thịt nướng mềm thơm gọi thêm.', 'Satu porsi tambahan daging babi panggang gurih.'],
    ['sb38', '單點：蔬菜', 'Side: Seasonal Vegetables', 'Gọi thêm: Rau Xanh', 'Tambahan: Sayuran', 30, '60-90', ['大豆'], true, true, false, '單點新鮮燙青菜一份。', 'Single side portion of fresh seasonal greens.', 'Một phần rau xanh tươi luộc gọi thêm.', 'Satu porsi tambahan sayuran segar.'],
    ['sb39', '單點：海鮮', 'Side: Assorted Seafood', 'Gọi thêm: Hải Sản', 'Tambahan: Seafood Campur', 60, '150-220', ['甲殼類', '魚類'], false, true, true, '單點新鮮什錦海鮮配料一份。', 'Single side portion of assorted seafood.', 'Một phần hải sản thập cẩm tươi ngon.', 'Satu porsi tambahan aneka seafood segar.'],
    ['sb40', '單點：排骨', 'Side: Pork Rib', 'Gọi thêm: Sườn Heo', 'Tambahan: Iga Babi', 80, '320-400', ['小麥麩質', '大豆'], false, false, true, '單點香酥厚實排骨一份。', 'Single side portion of flavorful crispy pork rib.', 'Một phần sườn heo chiên thơm giòn gọi thêm.', 'Satu porsi tambahan iga babi goreng gurih.'],
    ['sb41', '單點：鮮蝦', 'Side: Fresh Shrimp', 'Gọi thêm: Tôm Tươi', 'Tambahan: Udang Segar', 80, '120-160', ['甲殼類'], false, true, true, '單點鮮甜彈牙鮮蝦一份。', 'Single side portion of sweet fresh shrimp.', 'Một phần tôm tươi ngọt thịt gọi thêm.', 'Satu porsi tambahan udang segar manis.'],
    ['sb42', '單點：牛肉', 'Side: Braised Beef', 'Gọi thêm: Thịt Bò', 'Tambahan: Daging Sapi', 100, '260-340', ['大豆'], false, true, true, '單點軟嫩入味牛肉一份。', 'Single side portion of tender braised beef.', 'Một phần thịt bò hầm mềm gọi thêm.', 'Satu porsi tambahan daging sapi empuk.'],
    ['sb43', '單點：大蝦（3支）', 'Side: Jumbo Prawns (3 pcs)', 'Gọi thêm: Tôm Sú Lớn (3 con)', 'Tambahan: Udang Jumbo (3 ekor)', 180, '180-240', ['甲殼類'], false, true, true, '單點豪華彈牙大蝦3支，海味爆棚。', 'Three succulent jumbo prawns—high-protein & low-carb.', '3 con tôm sú cỡ lớn tươi ngon chắc thịt.', 'Tiga ekor udang jumbo segar, tinggi protein dan rendah karbo.']
  ].map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh: ['單點'], tags_en: ['Side Order'], tags_vi: ['Gọi thêm'], tags_id: ['Tambahan'],
    halal: false, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id
  }));

  return [...ramenList, ...sides];
};

const buildChangXiangItems = () => {
  const r_id = 'ChIJefrKBuo4aTQRSzzdS3pn1WI';
  const commonZh = '內含香豆腐、鴨血、貢丸、金針菇、蔥。加湯不加價，加麵免費可加一次（兩人不得共食一碗）。';
  const commonEn = 'Includes braised tofu, duck blood, pork meatballs, enoki mushrooms & scallions. Free soup refills & 1 free noodle refill (no sharing 1 bowl for 2).';
  const commonVi = 'Gồm đậu hũ thơm, huyết vịt, thịt viên, nấm kim châm, hành. Miễn phí thêm nước dùng và thêm mì 1 lần (không ăn chung 1 tô 2 người).';
  const commonId = 'Berisi tahu harum, darah bebek, bakso, jamur enoki & daun bawang. Gratis tambah kuah & 1x tambah mie (tidak boleh 1 mangkuk berdua).';

  const mains = [
    ['cx1', '香豆腐鴨血－王子麵', 'Tofu & Duck Blood - Instant Noodles', 'Đậu Hũ Huyết Vịt - Mì Gói', 'Tahu & Darah Bebek - Mie Instan', 80, '580-700', ['小麥麩質', '大豆'], false],
    ['cx2', '香豆腐鴨血－白飯', 'Tofu & Duck Blood - Steamed Rice', 'Đậu Hũ Huyết Vịt - Cơm Trắng', 'Tahu & Darah Bebek - Nasi Putih', 80, '550-680', ['大豆'], false],
    ['cx3', '香豆腐鴨血－冬粉', 'Tofu & Duck Blood - Glass Vermicelli', 'Đậu Hũ Huyết Vịt - Miến', 'Tahu & Darah Bebek - Soun', 80, '450-560', ['大豆'], true],
    ['cx4', '香豆腐鴨血－粉條', 'Tofu & Duck Blood - Chewy Starch Noodles', 'Đậu Hũ Huyết Vịt - Bánh Canh Sợi Dai', 'Tahu & Darah Bebek - Mie Sagu Kenyal', 80, '500-620', ['大豆'], false],
    ['cx5', '香豆腐鴨血－鍋燒麵', 'Tofu & Duck Blood - Fried Yi Noodles', 'Đậu Hũ Huyết Vịt - Mì Chiên Nồi', 'Tahu & Darah Bebek - Mie Pot Goreng', 80, '600-720', ['小麥麩質', '大豆'], false],
    ['cx6', '香豆腐鴨血－米粉', 'Tofu & Duck Blood - Rice Vermicelli', 'Đậu Hũ Huyết Vịt - Bún Gạo', 'Tahu & Darah Bebek - Bihun', 80, '480-590', ['大豆'], false],
    ['cx7', '香豆腐鴨血－金絲麵', 'Tofu & Duck Blood - Golden Thread Noodles', 'Đậu Hũ Huyết Vịt - Mì Sợi Vàng', 'Tahu & Darah Bebek - Mie Benang Emas', 80, '560-680', ['小麥麩質', '大豆'], false],
    ['cx8', '香豆腐鴨血－烏龍麵', 'Tofu & Duck Blood - Udon Noodles', 'Đậu Hũ Huyết Vịt - Mì Udon', 'Tahu & Darah Bebek - Mie Udon', 80, '540-660', ['小麥麩質', '大豆'], false]
  ].map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, low_carb]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    desc_zh: commonZh, desc_en: commonEn, desc_vi: commonVi, desc_id: commonId,
    tags_zh: ['豆腐麵', '加湯加麵'], tags_en: ['Tofu Noodles', 'Free Refill'], tags_vi: ['Mì đậu hũ', 'Thêm mì miễn phí'], tags_id: ['Mie Tahu', 'Gratis Refill'],
    halal: false, veg: false, low_carb, high_protein: true
  }));

  const soups = [
    ['cx9', '香豆腐湯', 'Braised Tofu Soup', 'Canh Đậu Hũ Thơm', 'Sup Tahu Harum', 60, '220-300', ['大豆'], '吸飽特製湯頭的滿滿入味香豆腐，加湯不加價。', 'Hearty bowl of flavor-packed braised tofu in savory broth. Free soup refills.', 'Tô canh đầy đặn đậu hũ thấm vị thơm ngon, miễn phí thêm nước dùng.', 'Semangkuk tahu semur meresap kuah gurih. Gratis tambah kuah.'],
    ['cx10', '綜合湯（豆腐＋鴨血）', 'Combo Tofu & Duck Blood Soup', 'Canh Thập Cẩm (Đậu Hũ & Huyết Vịt)', 'Sup Komplit (Tahu & Darah Bebek)', 60, '200-280', ['大豆'], '一次享受入味香豆腐與滑嫩鴨血，低碳高蛋白。', 'Enjoy both braised tofu and silky duck blood in hot savory broth.', 'Thưởng thức cả đậu hũ thơm và huyết vịt mềm mượt trong nước dùng nóng.', 'Nikmati tahu harum dan darah bebek lembut dalam kuah hangat rendah karbo.'],
    ['cx11', '鴨血湯', 'Silky Duck Blood Soup', 'Canh Huyết Vịt', 'Sup Darah Bebek', 35, '120-180', ['大豆'], '滑嫩無腥味的滷鴨血湯，銅板價暖胃又低脂。', 'Tender, silky braised duck blood in warm savory broth—light and affordable.', 'Canh huyết vịt mềm mượt không tanh, giá bình dân ấm bụng.', 'Sup darah bebek lembut dalam kuah hangat, hemat dan rendah lemak.']
  ].map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    desc_zh, desc_en, desc_vi, desc_id,
    tags_zh: ['湯品', '豆腐鴨血'], tags_en: ['Soup', 'Low-carb'], tags_vi: ['Canh', 'Ít tinh bột'], tags_id: ['Sup', 'Rendah Karbo'],
    halal: false, veg: false, low_carb: true, high_protein: true
  }));

  return [...mains, ...soups];
};

const buildKuLeZhuItems = () => {
  const r_id = 'ChIJy9pQ_ek4aTQRbo6XSAh8mxk';
  const rows = [
    ['kl1', '千島豬排蓋飯', 'Thousand Island Pork Chop Don', 'Cơm Sườn Chiên Sốt Ngàn Đảo', 'Nasi Katsu Babi Saus Thousand Island', 95, '780-920', ['小麥麩質', '大豆', '牛奶'], ['蓋飯', '炸豬排'], ['Rice', 'Pork Chop'], ['Cơm', 'Sườn chiên'], ['Nasi', 'Katsu Babi'], '酥炸厚切豬排淋上酸甜滑順千島醬，經典人氣必點。', 'Crispy thick pork chop topped with creamy sweet-tangy Thousand Island dressing.', 'Sườn heo chiên giòn rưới sốt Ngàn Đảo chua ngọt béo ngậy.', 'Katsu babi renyah dengan siraman saus Thousand Island manis gurih.'],
    ['kl2', '千島G排蓋飯', 'Thousand Island Chicken Cutlet Don', 'Cơm Gà Chiên Sốt Ngàn Đảo', 'Nasi Katsu Ayam Saus Thousand Island', 95, '750-890', ['小麥麩質', '大豆', '牛奶'], ['蓋飯', '炸雞排'], ['Rice', 'Chicken'], ['Cơm', 'Gà chiên'], ['Nasi', 'Katsu Ayam'], '外酥內嫩的多汁炸雞排搭配香甜千島醬與熱騰騰白飯。', 'Juicy crispy chicken cutlet drizzled with Thousand Island dressing over rice.', 'Gà chiên giòn mọng nước ăn kèm sốt Ngàn Đảo béo thơm và cơm nóng.', 'Katsu ayam renyah juicy dengan saus Thousand Island di atas nasi hangat.'],
    ['kl3', '咖哩豬排蓋飯', 'Curry Pork Chop Don', 'Cơm Sườn Chiên Cà Ri', 'Nasi Kari Katsu Babi', 95, '780-920', ['小麥麩質', '大豆'], ['蓋飯', '咖哩', '炸豬排'], ['Rice', 'Curry'], ['Cơm', 'Cà ri'], ['Nasi', 'Kari'], '香濃微甜日式咖哩醬配上現炸金黃酥脆豬排，百吃不膩。', 'Rich aromatic curry sauce poured over crispy golden pork chop and rice.', 'Sốt cà ri đậm đà rưới lên sườn heo chiên vàng giòn rụm.', 'Saus kari harum kental disajikan dengan katsu babi renyah dan nasi.'],
    ['kl4', '咖哩G排蓋飯', 'Curry Chicken Cutlet Don', 'Cơm Gà Chiên Cà Ri', 'Nasi Kari Katsu Ayam', 95, '750-890', ['小麥麩質', '大豆'], ['蓋飯', '咖哩', '炸雞排'], ['Rice', 'Curry'], ['Cơm', 'Cà ri'], ['Nasi', 'Kari'], '濃郁咖哩醬汁搭配鮮嫩酥炸雞排，飽足感滿滿。', 'Savory curry sauce paired with a crispy, juicy chicken cutlet over rice.', 'Cơm gà chiên giòn phủ sốt cà ri thơm béo, no bụng cực đã.', 'Nasi hangat dengan katsu ayam renyah dan siraman kuah kari gurih.'],
    ['kl5', '泰式酸辣豬排蓋飯', 'Thai Sweet Chili Pork Chop Don', 'Cơm Sườn Chiên Sốt Thái Chua Cay', 'Nasi Katsu Babi Saus Pedas Manis Thai', 95, '740-880', ['小麥麩質', '大豆', '魚類'], ['蓋飯', '泰式', '辣'], ['Rice', 'Thai Chili'], ['Cơm', 'Sốt Thái'], ['Nasi', 'Pedas Thai'], '酸甜微辣的泰式醬汁完美化解炸豬排油膩感，超開胃。', 'Zesty Thai sweet chili sauce over crispy pork chop—refreshing and appetizing.', 'Sốt chua cay kiểu Thái giúp sườn chiên giòn thêm đậm đà, không bị ngấy.', 'Katsu babi renyah dengan saus asam pedas Thailand yang segar menggugah selera.'],
    ['kl6', '泰式酸辣G排蓋飯', 'Thai Sweet Chili Chicken Cutlet Don', 'Cơm Gà Chiên Sốt Thái Chua Cay', 'Nasi Katsu Ayam Saus Pedas Manis Thai', 95, '720-860', ['小麥麩質', '大豆', '魚類'], ['蓋飯', '泰式', '辣'], ['Rice', 'Thai Chili'], ['Cơm', 'Sốt Thái'], ['Nasi', 'Pedas Thai'], '酥脆多汁雞排淋上酸甜開胃泰式酸辣醬，夏天最受歡迎。', 'Crispy chicken cutlet topped with tangy-spicy Thai sweet chili sauce.', 'Gà chiên giòn rưới sốt Thái chua ngọt cay nhẹ, rất được yêu thích.', 'Katsu ayam renyah disiram saus asam pedas manis ala Thailand.'],
    ['kl7', '照燒豬排蓋飯', 'Teriyaki Pork Chop Don', 'Cơm Sườn Chiên Sốt Teriyaki', 'Nasi Katsu Babi Saus Teriyaki', 95, '750-890', ['小麥麩質', '大豆'], ['蓋飯', '照燒', '炸豬排'], ['Rice', 'Teriyaki'], ['Cơm', 'Teriyaki'], ['Nasi', 'Teriyaki'], '鹹甜日式照燒醬汁裹覆香酥豬排，醬香濃郁超下飯。', 'Crispy pork chop glazed with savory-sweet Japanese teriyaki sauce.', 'Sườn heo chiên giòn phủ sốt Teriyaki Nhật Bản mặn ngọt đưa cơm.', 'Katsu babi renyah dengan balutan saus teriyaki Jepang manis gurih.'],
    ['kl8', '照燒G排蓋飯', 'Teriyaki Chicken Cutlet Don', 'Cơm Gà Chiên Sốt Teriyaki', 'Nasi Katsu Ayam Saus Teriyaki', 95, '720-860', ['小麥麩質', '大豆'], ['蓋飯', '照燒', '炸雞排'], ['Rice', 'Teriyaki'], ['Cơm', 'Teriyaki'], ['Nasi', 'Teriyaki'], '香甜照燒醬汁搭配外酥內嫩雞排，大人小孩都愛。', 'Juicy fried chicken cutlet drizzled with sweet teriyaki glaze over rice.', 'Gà chiên giòn kết hợp sốt Teriyaki ngọt dịu thơm lừng.', 'Katsu ayam renyah dengan saus teriyaki manis gurih di atas nasi.'],
    ['kl9', '梅汁豬排蓋飯', 'Plum Sauce Pork Chop Don', 'Cơm Sườn Chiên Sốt Mơ Chua Ngọt', 'Nasi Katsu Babi Saus Plum', 95, '730-860', ['小麥麩質', '大豆'], ['蓋飯', '清爽', '炸豬排'], ['Rice', 'Plum Sauce'], ['Cơm', 'Sốt mơ'], ['Nasi', 'Saus Plum'], '酸甜果香的清爽梅汁淋在酥脆豬排上，解膩又開胃。', 'Crispy pork chop paired with fruity sweet-tart plum sauce.', 'Sốt mơ chua ngọt thanh mát giúp món sườn chiên trở nên cực kỳ dễ ăn.', 'Katsu babi renyah dengan saus plum asam manis segar yang tidak bikin eneg.'],
    ['kl10', '梅汁G排蓋飯', 'Plum Sauce Chicken Cutlet Don', 'Cơm Gà Chiên Sốt Mơ Chua Ngọt', 'Nasi Katsu Ayam Saus Plum', 95, '700-840', ['小麥麩質', '大豆'], ['蓋飯', '清爽', '炸雞排'], ['Rice', 'Plum Sauce'], ['Cơm', 'Sốt mơ'], ['Nasi', 'Saus Plum'], '酸甜梅汁襯托炸雞排鮮嫩多汁，清爽無負擔。', 'Golden chicken cutlet topped with refreshing sweet-and-sour plum glaze.', 'Gà chiên giòn kết hợp sốt mơ chua ngọt dịu nhẹ, ăn rất cuốn.', 'Katsu ayam keemasan disiram saus plum segar asam manis.'],
    ['kl11', '塔塔醬豬排蓋飯', 'Tartar Sauce Pork Chop Don', 'Cơm Sườn Chiên Sốt Tartar', 'Nasi Katsu Babi Saus Tartar', 95, '800-940', ['小麥麩質', '大豆', '牛奶'], ['蓋飯', '塔塔醬', '炸豬排'], ['Rice', 'Tartar'], ['Cơm', 'Sốt Tartar'], ['Nasi', 'Saus Tartar'], '香濃微酸的清爽塔塔醬搭配厚切炸豬排，口感層次豐富。', 'Creamy, zesty tartar sauce over crunchy thick-cut pork chop and rice.', 'Sốt Tartar béo mịn chua nhẹ ăn kèm sườn heo chiên giòn rụm.', 'Katsu babi tebal renyah dengan siraman saus tartar creamy segar.'],
    ['kl12', '塔塔醬G排蓋飯', 'Tartar Sauce Chicken Cutlet Don', 'Cơm Gà Chiên Sốt Tartar', 'Nasi Katsu Ayam Saus Tartar', 95, '770-910', ['小麥麩質', '大豆', '牛奶'], ['蓋飯', '塔塔醬', '炸雞排'], ['Rice', 'Tartar'], ['Cơm', 'Sốt Tartar'], ['Nasi', 'Saus Tartar'], '經典南蠻風味組合！香酥炸雞排加上濃郁塔塔醬超邪惡美味。', 'Crispy chicken cutlet topped with rich creamy tartar sauce over rice.', 'Sự kết hợp hoàn hảo giữa gà chiên giòn và sốt Tartar béo thơm.', 'Katsu ayam renyah dipadukan dengan saus tartar creamy yang nikmat.'],
    ['kl13', '豚肉壽喜燒蓋飯', 'Pork Sukiyaki Rice Bowl', 'Cơm Thịt Heo Sukiyaki', 'Nasi Sukiyaki Daging Babi', 100, '680-820', ['大豆'], ['蓋飯', '壽喜燒'], ['Rice', 'Sukiyaki'], ['Cơm', 'Sukiyaki'], ['Nasi', 'Sukiyaki'], '鮮嫩豬肉片與洋蔥以鹹甜日式壽喜燒醬汁燉煮，溫潤下飯。', 'Tender pork slices simmered with sweet onions in Japanese sukiyaki sauce.', 'Thịt heo mềm hầm hành tây trong sốt Sukiyaki Nhật Bản mặn ngọt.', 'Irisan daging babi empuk dimasak dengan bawang bombay dalam saus sukiyaki.'],
    ['kl14', '牛肉壽喜燒蓋飯（美國牛）', 'US Beef Sukiyaki Rice Bowl', 'Cơm Thịt Bò Mỹ Sukiyaki', 'Nasi Sukiyaki Sapi Amerika', 110, '720-860', ['大豆'], ['蓋飯', '壽喜燒', '含牛'], ['Rice', 'Beef Sukiyaki'], ['Cơm', 'Bò Sukiyaki'], ['Nasi', 'Sukiyaki Sapi'], '嚴選美國牛肉片搭配濃郁甘甜壽喜燒醬汁與洋蔥，香氣撲鼻。', 'Tender US beef slices simmered in savory-sweet sukiyaki broth over rice.', 'Thịt bò Mỹ mềm ngọt nấu cùng sốt Sukiyaki đậm đà và hành tây.', 'Irisan daging sapi Amerika empuk dalam saus sukiyaki manis gurih.'],
    ['kl15', '焗烤起司豬排蓋飯', 'Baked Cheese Pork Chop Don', 'Cơm Sườn Chiên Phô Mai Nướng', 'Nasi Katsu Babi Keju Panggang', 110, '850-1000', ['小麥麩質', '大豆', '牛奶'], ['蓋飯', '焗烤起司', '炸豬排'], ['Rice', 'Cheese'], ['Cơm', 'Phô mai'], ['Nasi', 'Keju'], '牽絲濃郁的雙色焗烤起司覆蓋在厚切炸豬排上，起司控必吃！', 'Melted golden baked cheese blanket over crispy pork chop and rice.', 'Phô mai nướng béo ngậy kéo sợi phủ đầy trên sườn heo chiên giòn.', 'Katsu babi renyah diselimuti lelehan keju panggang gurih yang melimpah.'],
    ['kl16', '焗烤起司G排蓋飯', 'Baked Cheese Chicken Cutlet Don', 'Cơm Gà Chiên Phô Mai Nướng', 'Nasi Katsu Ayam Keju Panggang', 110, '820-960', ['小麥麩質', '大豆', '牛奶'], ['蓋飯', '焗烤起司', '炸雞排'], ['Rice', 'Cheese'], ['Cơm', 'Phô mai'], ['Nasi', 'Keju'], '香濃拉絲焗烤起司搭配鮮嫩酥炸雞排，雙倍濃郁享受。', 'Bubbling melted cheese baked over a juicy crispy chicken cutlet.', 'Gà chiên giòn phủ lớp phô mai nướng vàng ươm thơm béo.', 'Katsu ayam renyah dengan taburan keju panggang meleleh yang nikmat.'],
    ['kl17', '鹹豬肉蓋飯', 'Taiwanese Salted Pork Rice Bowl', 'Cơm Thịt Heo Muối Nướng Đài Loan', 'Nasi Babi Panggang Bumbu Asin', 110, '720-860', ['大豆'], ['蓋飯', '台味'], ['Rice', 'Salted Pork'], ['Cơm', 'Thịt heo muối'], ['Nasi', 'Babi Asin'], '蒜香與黑胡椒醃製入味的焦香鹹豬肉，越嚼越香超配飯。', 'Aromatic garlic-pepper marinated Taiwanese salted pork slices over rice.', 'Thịt heo muối ướp tiêu tỏi nướng thơm lừng, càng nhai càng đậm vị.', 'Irisan daging babi bumbu bawang putih dan lada khas Taiwan yang gurih harum.'],
    ['kl18', '鹽烤牛排蓋飯（紐西蘭牛）', 'Salt-Grilled NZ Steak Rice Bowl', 'Cơm Bít Tết Bò New Zealand Nướng Muối', 'Nasi Steak Sapi Selandia Baru Panggang Garam', 125, '700-850', ['大豆'], ['蓋飯', '牛排', '含牛'], ['Rice', 'Steak'], ['Cơm', 'Bít tết'], ['Nasi', 'Steak Sapi'], '嚴選紐西蘭牛排簡單鹽烤鎖住肉汁，高蛋白大滿足！', 'Juicy salt-grilled New Zealand beef steak sliced over warm steamed rice.', 'Bít tết bò New Zealand nướng muối giữ trọn vị ngọt thịt, giàu đạm.', 'Steak sapi Selandia Baru panggang garam yang juicy di atas nasi hangat.']
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh, tags_en, tags_vi, tags_id, halal: false, veg: false, low_carb: false, high_protein: true,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

const buildBrayyItems = () => {
  const r_id = 'ChIJV-k6DK05aTQRFOUtc4F0W8s';
  const rows = [
    // 1. 飯食套餐（附贈原茶 5 選 1）
    ['br1', '檸香蒸鱸魚菲力飯', 'Lemon Steamed Sea Bass Fillet Set', 'Cơm Cá Vược Hấp Chanh (Tặng Trà)', 'Set Nasi Ikan Kakap Kukus Lemon', 390, '580-700', ['魚類', '大豆'], ['飯食套餐', '附原茶'], ['Rice Set', 'Fish'], ['Cơm phần', 'Cá'], ['Set Nasi', 'Ikan'], false, false, false, true, '附贈原茶 5 選 1。鮮嫩無刺鱸魚菲力清蒸鎖住海味，佐以清爽檸檬香氣，高蛋白無負擔。', 'Includes 1 choice of 5 house teas. Tender steamed sea bass fillet with zesty lemon aroma—light and high-protein.', 'Tặng kèm 1 ly trà nguyên chất (chọn 1 trong 5). Phi lê cá vược hấp chanh thơm mát, giàu đạm và thanh nhẹ.', 'Gratis 1 pilihan dari 5 teh murni. Fillet ikan kakap kukus lembut beraroma lemon segar, tinggi protein.'],
    ['br2', '琥珀金鳳鱸魚飯', 'Amber Golden Sea Bass Rice Set', 'Cơm Cá Vược Hổ Phách (Tặng Trà)', 'Set Nasi Ikan Kakap Saus Amber', 390, '650-780', ['魚類', '大豆'], ['飯食套餐', '附原茶'], ['Rice Set', 'Fish'], ['Cơm phần', 'Cá'], ['Set Nasi', 'Ikan'], false, false, false, true, '附贈原茶 5 選 1。主廚特製琥珀色鹹香醬汁襯托鮮甜鱸魚，配飯極佳。', 'Includes 1 choice of 5 house teas. Fresh sea bass glazed in chef’s savory amber sauce over steamed rice.', 'Tặng kèm 1 ly trà nguyên chất (chọn 1 trong 5). Cá vược tươi thấm đẫm sốt hổ phách đậm đà cực kỳ đưa cơm.', 'Gratis 1 pilihan dari 5 teh murni. Ikan kakap segar dengan saus amber gurih khas koki di atas nasi hangat.'],
    ['br3', '塔香三杯嫩雞飯', 'Three-Cup Basil Tender Chicken Set', 'Cơm Gà Kho Tam Bôi Lá Quế (Tặng Trà)', 'Set Nasi Ayam Tiga Cangkir Kemangi', 390, '700-850', ['大豆', '芝麻'], ['飯食套餐', '附原茶'], ['Rice Set', 'Chicken'], ['Cơm phần', 'Gà'], ['Set Nasi', 'Ayam'], false, false, false, true, '附贈原茶 5 選 1。麻油、醬油與九層塔爆炒出經典三杯香氣，雞肉滑嫩多汁。', 'Includes 1 choice of 5 house teas. Classic Taiwanese three-cup chicken braised with sesame oil, soy sauce, and fresh basil.', 'Tặng kèm 1 ly trà nguyên chất (chọn 1 trong 5). Gà kho dầu mè, nước tương và lá quế thơm lừng kiểu Đài Loan.', 'Gratis 1 pilihan dari 5 teh murni. Ayam empuk dimasak minyak wijen, kecap, dan kemangi harum khas Taiwan.'],
    ['br4', '秘製醬香紅燒肉飯', 'Secret Braised Pork Belly Rice Set', 'Cơm Thịt Kho Tàu Bí Truyền (Tặng Trà)', 'Set Nasi Babi Semur Kecap Rahasia', 390, '780-920', ['大豆'], ['飯食套餐', '附原茶'], ['Rice Set', 'Pork'], ['Cơm phần', 'Thịt kho'], ['Set Nasi', 'Babi'], false, false, false, true, '附贈原茶 5 選 1。慢火細燉的秘製紅燒肉肥而不膩、醬香濃郁，入口即化。', 'Includes 1 choice of 5 house teas. Slow-braised pork belly in rich house soy glaze—savory and melt-in-your-mouth.', 'Tặng kèm 1 ly trà nguyên chất (chọn 1 trong 5). Thịt ba chỉ kho bí truyền mềm tan, đậm vị mà không ngấy.', 'Gratis 1 pilihan dari 5 teh murni. Perut babi semur saus rahasia dimasak perlahan hingga empuk dan gurih.'],
    ['br5', '3人小美滿套餐（多人分享餐）', '3-Person Sharing Feast Set', 'Combo Chia Sẻ 3 Người', 'Paket Berbagi 3 Orang', 855, '1800-2200', ['小麥麩質', '大豆', '芝麻'], ['多人分享餐', '招牌'], ['Sharing Set', 'Signature'], ['Combo 3 người', 'Đặc trưng'], ['Paket Ramai', 'Andalan'], false, false, false, true, '原價 $940（依現場季節菜單供應）。內含多款招牌拌麵、油潑麵與麵線組合，聚餐超划算！', 'Orig. $940 (seasonal menu). Includes assorted signature dry noodles, chili oil noodles, and vermicelli—great for 3!', 'Giá gốc $940 (theo thực đơn mùa). Gồm nhiều món mì trộn, mì rưới dầu ớt và miến đặc trưng cho nhóm 3 người.', 'Harga normal $940 (sesuai musim). Berisi aneka mie kering andalan, mie minyak cabai, dan misua untuk 3 orang.'],

    // 2. 麵食類
    ['br6', '麻香素麵線（湯）（純素）', 'Sesame Oil Vegan Vermicelli Soup', 'Miến Dầu Mè Chay (Thuần Chay)', 'Sup Misua Minyak Wijen (Vegan)', 95, '380-460', ['小麥麩質', '芝麻', '大豆'], ['麵食', '純素'], ['Noodles', 'Vegan'], ['Mì nước', 'Thuần chay'], ['Mie Kuah', 'Vegan'], false, true, false, false, '純素可食！溫潤麻油香氣融入清爽湯頭與細滑麵線，暖胃又療癒。', '100% Vegan! Fragrant sesame oil broth with silky vermicelli—warm and comforting.', 'Thuần chay! Nước dùng dầu mè thơm dịu kết hợp sợi miến mềm mịn, ấm bụng.', '100% Vegan! Misua lembut dalam kuah kaldu minyak wijen hangat yang menenangkan.'],
    ['br7', '蛋煎麻香麵線（湯）（蛋奶素）', 'Sesame Oil Egg Vermicelli Soup (Veg)', 'Miến Dầu Mè Trứng Chiên (Chay Trứng Sữa)', 'Sup Misua Telur Minyak Wijen (Veg)', 100, '460-560', ['小麥麩質', '芝麻', '大豆'], ['麵食', '蛋奶素'], ['Noodles', 'Vegetarian'], ['Mì nước', 'Ăn chay'], ['Mie Kuah', 'Vegetarian'], false, true, false, true, '蛋奶素可食！麻油煎蛋香氣撲鼻，搭配滑順湯麵線，補氣又滿足。', 'Lacto-ovo vegetarian! Pan-fried sesame oil egg atop warm aromatic vermicelli soup.', 'Ăn chay trứng sữa! Trứng chiên dầu mè thơm lừng ăn kèm miến nước nóng hổi.', 'Vegetarian telur! Telur goreng minyak wijen harum di atas sup misua hangat.'],
    ['br8', '思源功夫麵（香菇肉燥手作麵）', 'Siyuan Handmade Mushroom Pork Noodles', 'Mì Thủ Công Thịt Băm Nấm Hương', 'Mie Buatan Tangan Babi Jamur', 110, '520-640', ['小麥麩質', '大豆'], ['麵食', '招牌'], ['Noodles', 'Handmade'], ['Mì thủ công', 'Thịt băm'], ['Mie Kering', 'Andalan'], false, false, false, false, '內用參考價約 $100。Q彈手作麵條拌入古早味香菇肉燥，鹹香耐吃。', 'Dine-in ref. ~$100. Chewy handmade noodles tossed with savory mushroom braised pork sauce.', 'Giá ăn tại chỗ ~$100. Mì thủ công dai ngon trộn sốt thịt băm nấm hương truyền thống.', 'Harga makan di tempat ~$100. Mie kenyal buatan tangan dengan saus babi cincang jamur gurih.'],
    ['br9', '辣籽酸爽油潑麵（辣）', 'Spicy Chili Oil Biang-Style Noodles', 'Mì Rưới Dầu Ớt Chua Cay', 'Mie Siram Minyak Cabai Asam Pedas', 110, '540-660', ['小麥麩質', '大豆', '芝麻'], ['麵食', '辣', '蛋奶素可'], ['Noodles', 'Spicy', 'Veg Option'], ['Mì trộn', 'Cay'], ['Mie', 'Pedas'], false, true, false, false, '可選蛋奶素！熱油激發辣椒籽與陳醋香氣，酸辣爽口讓人停不下來。', 'Vegetarian option available! Sizzling chili oil and tangy vinegar poured over chewy noodles.', 'Có lựa chọn chay trứng sữa! Dầu nóng rưới lên ớt và giấm thơm nồng, chua cay cực cuốn.', 'Tersedia opsi vegetarian! Mie kenyal disiram minyak cabai panas dan cuka asam pedas segar.'],
    ['br10', '溫煦麻醬拌麵', 'Warm Sesame Paste Dry Noodles', 'Mì Trộn Sốt Mè Trứng Bắc Thảo', 'Mie Kering Saus Wijen & Telur Pitan', 130, '580-700', ['小麥麩質', '芝麻', '大豆'], ['麵食', '麻醬', '蛋奶素可'], ['Noodles', 'Sesame', 'Veg Option'], ['Mì trộn', 'Sốt mè'], ['Mie', 'Saus Wijen'], false, true, false, true, '芝麻醬＋皮蛋＋番茄肉香，可選蛋奶素。濃郁芝麻醬結合皮蛋與酸甜番茄，層次豐富！', 'Sesame paste + century egg + tomato savory sauce (veg option available). Rich, creamy, and unique!', 'Sốt mè béo + trứng bắc thảo + sốt cà chua (có chọn chay). Hương vị đậm đà độc đáo.', 'Saus wijen kental + telur pitan + saus tomat gurih (bisa vegetarian). Kaya rasa dan unik!'],
    ['br11', '紅燒牛肉麵', 'Braised Beef Noodle Soup', 'Mì Bò Kho Hồng Xíu', 'Mie Kuah Sapi Semur', 230, '680-820', ['小麥麩質', '大豆'], ['麵食', '牛肉麵'], ['Noodles', 'Beef'], ['Mì bò', 'Món nước'], ['Mie Sapi', 'Kuah'], false, false, false, true, '現場供應參考價約 $230。醇厚紅燒湯頭搭配大塊軟嫩牛肉與Q彈麵條。', 'In-store ~$230. Rich slow-braised beef broth with tender beef chunks and chewy noodles.', 'Phục vụ tại quán ~$230. Nước dùng bò hầm đậm đà cùng thịt bò mềm và mì dai.', 'Tersedia di tempat ~$230. Kuah kaldu sapi semur kaya rasa dengan daging empuk dan mie kenyal.'],
    ['br12', '蕃茄牛肉麵（辣）', 'Spicy Tomato Beef Noodle Soup', 'Mì Bò Sốt Cà Chua Cay', 'Mie Kuah Sapi Tomat Pedas', 289, '700-850', ['小麥麩質', '大豆'], ['麵食', '牛肉麵', '辣'], ['Noodles', 'Beef', 'Spicy'], ['Mì bò', 'Cà chua cay'], ['Mie Sapi', 'Pedas'], false, false, false, true, '酸甜鮮番茄與微辣紅燒牛湯交織，湯頭濃郁回甘、牛肉軟嫩入味。', 'Tangy fresh tomatoes simmered in spicy braised beef broth with tender beef chunks.', 'Vị chua ngọt của cà chua tươi hòa quyện nước dùng bò cay nhẹ đậm đà.', 'Perpaduan tomat segar asam manis dan kuah sapi semur pedas dengan daging empuk.'],

    // 3. 茶食與炸物點心
    ['br13', '麻藥溏心蛋', 'Korean-Style Marinated Soft-Boiled Egg', 'Trứng Lòng Đào Ngâm Tương', 'Telur Setengah Matang Marinasi', 40, '110-140', ['大豆', '芝麻'], ['茶食', '小菜', '蛋奶素'], ['Snack', 'Egg'], ['Trứng lòng đào', 'Món phụ'], ['Camilan', 'Telur'], false, true, true, true, '吸飽蔥蒜芝麻甜鹹醬汁的滑嫩溏心蛋，配麵配飯都超邪惡。', 'Creamy soft-boiled egg steeped in sweet-savory garlic, scallion, and sesame soy marinade.', 'Trứng lòng đào béo ngậy ngâm sốt tương tỏi hành mè đậm đà, cực kỳ bắt miệng.', 'Telur setengah matang lembut dimarinasi kecap bawang wijen manis gurih.'],
    ['br14', '厚焙烏龍茶凍', 'Rich Roasted Oolong Tea Jelly', 'Thạch Trà Ô Long Rang Đậm', 'Jeli Teh Oolong Panggang', 65, '80-120', [], ['茶食', '甜點', '素食可'], ['Dessert', 'Tea Jelly'], ['Tráng miệng', 'Thạch trà'], ['Dessert', 'Jeli Teh'], true, true, true, false, '茶香濃郁、口感Q彈清爽的厚焙烏龍手作茶凍，飯後解膩首選。', 'Fragrant, refreshing handmade jelly crafted from deeply roasted oolong tea.', 'Thạch trà ô long rang đậm thơm nức, mềm mát giải ngấy tuyệt vời sau bữa ăn.', 'Jeli buatan tangan dari teh oolong panggang harum, segar untuk pencuci mulut.'],
    ['br15', '滑嫩皮蛋豆腐', 'Silky Century Egg & Chilled Tofu', 'Đậu Hũ Non Trứng Bắc Thảo', 'Tahu Sutra & Telur Pitan', 70, '180-240', ['大豆'], ['茶食', '小菜', '蛋奶素'], ['Side Dish', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], false, true, true, true, '冰涼嫩豆腐搭配Q彈皮蛋與特製醬汁，清爽開胃。', 'Chilled silky tofu topped with creamy century egg and savory house glaze.', 'Đậu hũ non mát lạnh kết hợp trứng bắc thảo và sốt tương đặc chế thanh mát.', 'Tahu sutra dingin dengan telur pitan lembut dan saus gurih segar.'],
    ['br16', '厚片系列（花生／香蒜／奶酥／巧克力）', 'Thick Toast (Peanut / Garlic / Milk Butter / Choco)', 'Bánh Mì Nướng Lát Dày (Đậu Phộng/Tỏi/Sữa/Sô-cô-la)', 'Roti Panggang Tebal (Kacang/Bawang/Susu/Cokelat)', 80, '380-480', ['小麥麩質', '牛奶', '花生'], ['茶食', '厚片', '蛋奶素'], ['Toast', 'Snack'], ['Bánh mì nướng', 'Ăn vặt'], ['Roti Panggang', 'Camilan'], false, true, false, false, '各 $80。外酥內軟的厚片吐司，提供花生、香蒜、奶酥、巧克力四種經典抹醬。', '$80 each. Crispy-outside, fluffy-inside thick toast with Peanut, Garlic, Milk Butter, or Chocolate spread.', 'Đồng giá $80. Bánh mì lát dày nướng giòn với 4 vị sốt: đậu phộng, bơ tỏi, kem sữa hoặc sô-cô-la.', 'Serba $80. Roti panggang tebal renyah dengan pilihan selai kacang, bawang, mentega susu, atau cokelat.'],
    ['br17', '椒麻玉米筍（辣）', 'Sichuan Peppercorn Spicy Baby Corn', 'Bắp Non Sốt Tê Cay', 'Jagung Muda Saus Mala Pedas', 80, '90-130', ['大豆', '芝麻'], ['茶食', '辣', '素食可'], ['Snack', 'Spicy', 'Veg'], ['Món phụ', 'Cay'], ['Camilan', 'Pedas'], false, true, true, false, '爽脆甜嫩的玉米筍拌入香麻花椒辣油，開胃又低卡。', 'Crisp, sweet baby corn tossed in fragrant numbing Sichuan chili oil.', 'Bắp non giòn ngọt trộn sốt tiêu tê cay thơm nồng, ít calo.', 'Jagung muda renyah manis diaduk saus minyak cabai mala yang segar dan rendah kalori.'],
    ['br18', '椒麻皮蛋（辣）', 'Spicy Sichuan Peppercorn Century Egg', 'Trứng Bắc Thảo Sốt Tê Cay', 'Telur Pitan Saus Mala Pedas', 80, '160-210', ['大豆', '芝麻'], ['茶食', '辣', '蛋奶素'], ['Snack', 'Spicy'], ['Trứng bắc thảo', 'Cay'], ['Telur Pitan', 'Pedas'], false, true, true, true, '香麻帶勁的特製椒麻醬完美襯托皮蛋濃郁風味，下茶必點。', 'Creamy century egg drizzled with aromatic numbing-spicy Sichuan pepper sauce.', 'Trứng bắc thảo béo bùi kết hợp sốt tê cay thơm lừng cực kỳ kích thích.', 'Telur pitan lembut disiram saus mala pedas harum yang menggugah selera.'],
    ['br19', '招牌蘿蔔糕', 'Signature Pan-Fried Radish Cake', 'Bánh Củ Cải Chiên Giòn', 'Kue Lobak Goreng Andalan', 100, '320-400', ['大豆'], ['茶食', '炸物點心'], ['Snack', 'Dim Sum'], ['Bánh củ cải', 'Điểm tâm'], ['Camilan', 'Dimsum'], false, false, false, false, '內用參考價約 $90。表皮煎得金黃酥脆、內裡綿密充滿蘿蔔清香。', 'Dine-in ref. ~$90. Golden crispy pan-fried Taiwanese turnip cake, soft and savory inside.', 'Giá ăn tại chỗ ~$90. Bánh củ cải chiên vàng giòn bên ngoài, mềm thơm bên trong.', 'Harga makan di tempat ~$90. Kue lobak goreng renyah keemasan di luar dan lembut di dalam.'],
    ['br20', '照燒酥皮捲', 'Teriyaki Flaky Pastry Roll', 'Bánh Cuộn Ngàn Lớp Sốt Teriyaki', 'Pastry Gulung Renyah Saus Teriyaki', 100, '350-440', ['小麥麩質', '大豆', '牛奶'], ['茶食', '點心'], ['Snack', 'Pastry'], ['Bánh cuộn', 'Ăn vặt'], ['Camilan', 'Pastry'], false, false, false, false, '層層酥脆的烤酥皮刷上鹹甜照燒醬，香氣迷人又涮嘴。', 'Crispy multi-layered pastry roll brushed with savory-sweet teriyaki glaze.', 'Vỏ bánh ngàn lớp giòn rụm phết sốt Teriyaki mặn ngọt thơm lừng.', 'Pastry berlapis renyah dengan olesan saus teriyaki manis gurih yang harum.'],
    ['br21', '脆皮薯條', 'Crispy Golden French Fries', 'Khoai Tây Chiên Giòn', 'Kentang Goreng Renyah', 100, '360-450', [], ['茶食', '炸物', '素食可'], ['Fries', 'Snack'], ['Khoai tây chiên', 'Ăn vặt'], ['Kentang Goreng', 'Camilan'], true, true, false, false, '現炸金黃酥脆馬鈴薯條，喝茶聊天必備的經典小點。', 'Freshly fried crispy golden potato fries—an essential tea-time snack.', 'Khoai tây chiên vàng giòn rụm, món ăn vặt không thể thiếu khi uống trà.', 'Kentang goreng renyah keemasan, camilan wajib untuk menemani minum teh.'],
    ['br22', '醬香高麗菜', 'Savory Glazed Cabbage', 'Bắp Cải Sốt Tương Thơm', 'Kol Tumis Saus Kecap Gurih', 100, '110-150', ['大豆'], ['茶食', '小菜', '素食可'], ['Veg', 'Side Dish'], ['Rau xanh', 'Món phụ'], ['Sayur', 'Lauk'], false, true, true, false, '清甜爽脆高麗菜淋上特製醬香滷汁，簡單解膩。', 'Crisp, sweet cabbage drizzled with savory aromatic house soy sauce.', 'Bắp cải giòn ngọt rưới nước sốt tương thơm đậm đà, thanh mát.', 'Kol segar renyah dengan siraman saus kecap harum yang nikmat.'],
    ['br23', '金磚豆腐塔', 'Golden Crispy Tofu Tower', 'Tháp Đậu Hũ Chiên Giòn', 'Menara Tahu Goreng Renyah', 105, '280-360', ['小麥麩質', '大豆'], ['茶食', '炸物', '素食可'], ['Snack', 'Tofu'], ['Đậu hũ chiên', 'Ăn vặt'], ['Tahu Goreng', 'Camilan'], false, true, false, true, '內用參考價約 $95。外皮金黃酥脆、內裡軟嫩爆汁的招牌炸豆腐。', 'Dine-in ref. ~$95. Golden crispy fried tofu cubes with a silky tender center.', 'Giá ăn tại chỗ ~$95. Đậu hũ chiên giòn rụm bên ngoài, mềm mịn bên trong.', 'Harga makan di tempat ~$95. Tahu goreng renyah keemasan di luar dan lembut di dalam.'],
    ['br24', '酥醒銀絲卷', 'Crispy Fried Silver Thread Roll', 'Bánh Bao Chiên Sợi Vàng', 'Roti Mantou Goreng Renyah', 105, '420-520', ['小麥麩質', '牛奶', '花生', '芝麻'], ['茶食', '炸物', '蛋奶素'], ['Snack', 'Sweet'], ['Bánh chiên', 'Ăn vặt'], ['Camilan', 'Manis'], false, true, false, false, '內用參考價約 $95。可選煉乳／花生／黑芝麻／巧克力／抹茶／檸檬塔塔／熔岩起司(+$5)。', 'Dine-in ~$95. Choice of Condensed Milk, Peanut, Black Sesame, Choco, Matcha, Lemon Tartar, or Lava Cheese (+$5).', 'Tại chỗ ~$95. Chọn sốt: Sữa đặc / Đậu phộng / Mè đen / Sô-cô-la / Matcha / Chanh Tartar / Phô mai tan chảy (+$5).', 'Di tempat ~$95. Pilihan saus: Susu Kental / Kacang / Wijen Hitam / Cokelat / Matcha / Lemon Tartar / Keju Lumer (+$5).'],
    ['br25', '鮮味紅油抄手（辣）', 'Savory Chili Oil Wontons', 'Hoành Thánh Dầu Ớt Cay', 'Pangsit Minyak Cabai Pedas', 105, '380-480', ['小麥麩質', '大豆', '芝麻'], ['茶食', '抄手', '辣'], ['Wontons', 'Spicy'], ['Hoành thánh', 'Cay'], ['Pangsit', 'Pedas'], false, false, false, true, '滑嫩飽滿鮮肉抄手拌入香辣紅油與花椒香氣，微辣過癮。', 'Plump pork wontons tossed in fragrant spicy red chili oil.', 'Hoành thánh nhân tươi mềm mượt trộn dầu ớt đỏ cay thơm hấp dẫn.', 'Pangsit lembut berisi daging segar diaduk minyak cabai pedas harum.'],
    ['br26', '經典香酥雞', 'Classic Taiwanese Crispy Chicken', 'Gà Chiên Giòn Kinh Điển', 'Ayam Goreng Renyah Klasik', 190, '480-600', ['小麥麩質', '大豆'], ['茶食', '炸物', '人氣'], ['Fried Chicken', 'Snack'], ['Gà chiên', 'Ăn vặt'], ['Ayam Goreng', 'Camilan'], false, false, false, true, '外酥內嫩、鎖住肉汁的經典台式香酥雞，聚會分享必點！', 'Juicy bite-sized Taiwanese crispy fried chicken—a must-order sharing snack.', 'Gà chiên giòn kiểu Đài Loan thơm ngon mọng nước, rất hợp nhâm nhi cùng bạn bè.', 'Potongan ayam goreng renyah juicy ala Taiwan, camilan wajib saat berkumpul.'],
    ['br27', '酸辣佐醬雞翅（辣）', 'Tangy & Spicy Glazed Chicken Wings', 'Cánh Gà Sốt Chua Cay', 'Sayap Ayam Saus Asam Pedas', 190, '450-560', ['大豆'], ['茶食', '炸物', '辣'], ['Chicken Wings', 'Spicy'], ['Cánh gà', 'Cay'], ['Sayap Ayam', 'Pedas'], false, false, false, true, '酥嫩雞翅裹上開胃酸辣特製佐醬，吮指回味。', 'Crispy tender chicken wings coated in zesty sweet-and-spicy glaze.', 'Cánh gà chiên giòn thấm đẫm sốt chua cay đậm đà khó cưỡng.', 'Sayap ayam renyah empuk berbalut saus asam pedas yang menggugah selera.'],
    ['br28', '豆干米血拚盤（辣）', 'Spicy Braised Dried Tofu & Rice Blood Cake Platter', 'Đĩa Đậu Hũ Khô & Dồi Huyết Nếp (Cay)', 'Platter Tahu Kering & Kue Beras Pedas', 190, '420-520', ['大豆', '芝麻'], ['茶食', '辣', '拚盤'], ['Platter', 'Spicy'], ['Món nhắm', 'Cay'], ['Platter', 'Pedas'], false, false, false, false, '茶館經典必點！入味Q彈豆干與米血糕淋上香辣秘醬，越吃越涮嘴。', 'Teahouse classic! Flavorful braised dried tofu and rice blood cake in spicy savory sauce.', 'Món kinh điển tại quán trà! Đậu hũ khô và bánh nếp huyết thấm sốt cay đậm đà.', 'Klasik kedai teh! Tahu kering dan kue beras kenyal dengan bumbu saus pedas gurih.'],
    ['br29', '純粹鱈魚條（附塔塔醬）', 'Crispy Cod Fish Sticks (w/ Tartar Sauce)', 'Cá Tuyết Chiên Giòn (Kèm Sốt Tartar)', 'Stik Ikan Kod Goreng (+Saus Tartar)', 220, '460-560', ['魚類', '小麥麩質', '牛奶'], ['茶食', '炸物', '海鮮'], ['Fish Sticks', 'Snack'], ['Cá chiên', 'Ăn vặt'], ['Ikan Goreng', 'Camilan'], false, false, false, true, '厚實鮮甜鱈魚條炸至金黃酥脆，沾上清爽酸甜塔塔醬超美味。', 'Golden crispy cod fish sticks served with creamy, zesty tartar dipping sauce.', 'Cá tuyết chiên vàng giòn rụm chấm cùng sốt Tartar béo thơm chua dịu.', 'Stik ikan kod goreng renyah keemasan disajikan dengan saus tartar creamy segar.'],
    ['br30', '現場小點：豆干細絲／浪脆海帶', 'In-Store Sides: Shredded Tofu / Crisp Kelp', 'Món Phụ Tại Quán: Đậu Hũ Sợi / Rong Biển Giòn', 'Lauk Kedai: Tahu Iris / Rumput Laut Renyah', 60, '90-140', ['大豆', '芝麻'], ['茶食', '小菜', '素食可'], ['Side Dish', 'Veg'], ['Món phụ', 'Ăn chay'], ['Lauk', 'Vegetarian'], false, true, true, false, '依現場菜單價格供應。清爽涼拌豆干細絲與脆口海帶，開胃百搭。', 'Priced per in-store menu. Refreshing marinated shredded dried tofu and crunchy kelp.', 'Giá theo thực đơn tại quán. Đậu hũ sợi và rong biển trộn giòn mát giải ngấy.', 'Harga sesuai menu di tempat. Irisan tahu kering dan rumput laut renyah bumbu segar.'],

    // 4. 燉湯類
    ['br31', '九尾草雞湯', 'Taiwanese Nine-Tail Herb Chicken Soup', 'Canh Gà Hầm Thảo Mộc Cỏ Đuôi Chồn', 'Sup Ayam Herbal Ekor Sembilan', 175, '280-360', [], ['燉湯', '養生'], ['Soup', 'Herbal Chicken'], ['Canh hầm', 'Gà thảo mộc'], ['Sup', 'Ayam Herbal'], false, false, true, true, '清甜回甘的古早味九尾草慢火燉雞，溫潤滋補且高蛋白低碳。', 'Slow-simmered chicken soup with sweet Taiwanese nine-tail herb—nourishing, low-carb & high-protein.', 'Canh gà hầm thảo mộc thanh ngọt bổ dưỡng, thịt gà mềm, giàu đạm ít tinh bột.', 'Sup ayam dimasak perlahan dengan herbal manis khas Taiwan, hangat dan tinggi protein.'],
    ['br32', '鮮嫩香菇雞湯', 'Tender Shiitake Mushroom Chicken Soup', 'Canh Gà Hầm Nấm Hương Tươi', 'Sup Ayam Jamur Shiitake Empuk', 190, '290-370', [], ['燉湯', '養生'], ['Soup', 'Chicken'], ['Canh hầm', 'Gà nấm'], ['Sup', 'Ayam Jamur'], false, false, true, true, '飽滿厚實香菇與鮮嫩雞肉慢燉出清香甘甜的溫潤湯頭。', 'Comforting slow-cooked chicken soup infused with aromatic shiitake mushrooms.', 'Thịt gà mềm và nấm hương thơm lừng hầm kỹ tạo nên nước dùng ngọt thanh tự nhiên.', 'Sup ayam empuk dengan jamur shiitake harum, kuah kaldu gurih alami dan hangat.'],

    // 5. 茶飲與鮮奶系列（L杯）
    ['br33', '原茶類（未焙烏龍／淺焙烏龍／獻里紅茶）', 'Pure Brewed Tea (L) (Oolong / Black Tea)', 'Trà Nguyên Chất Cỡ L (Ô Long / Hồng Trà)', 'Teh Murni (L) (Oolong / Teh Hitam)', 95, '0-20', [], ['茶飲', '原茶', '無糖可'], ['Tea', 'Zero Cal'], ['Trà nguyên chất', 'Thanh mát'], ['Teh Murni', 'Segar'], true, true, true, false, 'L杯 $95（內用參考價約 $65 起）。精選未焙烏龍、淺焙烏龍、獻里紅茶等現萃原葉好茶。', 'Large $95 (dine-in ~$65+). Freshly brewed Unroasted Oolong, Light Roasted Oolong, or Xianli Black Tea.', 'Cỡ L $95 (tại chỗ từ ~$65). Trà lá nguyên chất pha mới: Ô long xanh, Ô long rang nhẹ, Hồng trà.', 'Ukuran L $95 (di tempat mulai ~$65). Teh daun murni seduh segar: Oolong atau Teh Hitam.'],
    ['br34', '珍珠奶茶', 'Classic Bubble Milk Tea', 'Trà Sữa Trân Châu', 'Teh Susu Boba Klasik', 80, '380-480', ['牛奶'], ['茶飲', '鮮奶系列'], ['Boba Tea', 'Milk Tea'], ['Trà sữa', 'Trân châu'], ['Boba', 'Teh Susu'], false, true, false, false, '內用參考價約 $80。香濃茶底結合溫潤奶香與Q彈黑糖珍珠，茶館必喝。', 'Dine-in ref. ~$80. Fragrant brewed milk tea paired with chewy tapioca pearls.', 'Giá ăn tại chỗ ~$80. Trà sữa thơm béo kết hợp trân châu dai mềm hấp dẫn.', 'Harga makan di tempat ~$80. Teh susu harum creamy dipadukan dengan boba kenyal.'],
    ['br35', '荔香桂花烏龍（L杯）', 'Lychee Osmanthus Oolong Tea (L)', 'Trà Ô Long Hoa Quế Hương Vải (L)', 'Teh Oolong Osmanthus Leci (L)', 115, '110-160', [], ['茶飲', '風味茶'], ['Flavored Tea', 'Oolong'], ['Trà trái cây', 'Ô long'], ['Teh Rasa', 'Oolong'], true, true, false, false, 'L杯。淡雅桂花香與清甜荔枝果韻融入醇厚烏龍茶，清爽迷人。', 'Large. Delicate osmanthus floral notes and sweet lychee aroma blended with smooth oolong tea.', 'Cỡ L. Hương hoa quế dịu nhẹ và vị vải ngọt thanh hòa quyện cùng trà ô long mượt mà.', 'Ukuran L. Perpaduan harum bunga osmanthus dan manisnya leci dengan teh oolong segar.'],
    ['br36', '金桂花烏龍（L杯）', 'Golden Osmanthus Oolong Tea (L)', 'Trà Ô Long Hoa Quế Vàng (L)', 'Teh Oolong Bunga Osmanthus Emas (L)', 120, '80-130', [], ['茶飲', '風味茶'], ['Flavored Tea', 'Oolong'], ['Trà hoa', 'Ô long'], ['Teh Bunga', 'Oolong'], true, true, false, false, 'L杯。濃郁芬芳的金桂花蜜香與回甘烏龍交織，溫潤順口。', 'Large. Aromatic golden osmanthus blossoms steeped with crisp, sweet-finishing oolong tea.', 'Cỡ L. Hương mật hoa quế vàng thơm nồng hòa cùng vị trà ô long hậu ngọt dễ chịu.', 'Ukuran L. Teh oolong segar dengan aroma madu bunga osmanthus emas yang harum menenangkan.'],
    ['br37', '柚川鹽烏龍（L杯）', 'Pomelo Sea Salt Oolong Tea (L)', 'Trà Ô Long Bưởi Muối Biển (L)', 'Teh Oolong Jeruk Bali Garam Laut (L)', 125, '100-150', [], ['茶飲', '風味茶'], ['Flavored Tea', 'Oolong'], ['Trà bưởi', 'Ô long'], ['Teh Rasa', 'Oolong'], true, true, false, false, 'L杯。清新柚子果香點綴微鹹海鹽，襯托烏龍茶甘甜尾韻，解渴又獨特。', 'Large. Refreshing citrusy pomelo and a hint of sea salt elevating smooth oolong tea.', 'Cỡ L. Vị bưởi thanh mát điểm chút muối biển mặn nhẹ làm nổi bật hậu ngọt của trà ô long.', 'Ukuran L. Kesegaran jeruk bali dengan sentuhan garam laut yang memperkaya rasa teh oolong.']
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, halal, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh, tags_en, tags_vi, tags_id, halal, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

const buildLaoLiuItems = () => {
  const r_id = 'ChIJgYYgy6A5aTQR0D5rQpENpz8';
  const noodleOptsZh = '可選細麵／粗麵／刀削麵／陽春麵／南投意麵。';
  const noodleOptsEn = 'Choice of thin, thick, knife-cut, plain, or Nantou yi noodles. ';
  const noodleOptsVi = 'Chọn sợi: mì nhỏ / mì to / mì thái dao / mì truyền thống / mì Ý Nam Đầu. ';
  const noodleOptsId = 'Pilihan mie: tipis / tebal / potong pisau / klasik / mie Nantou. ';

  const beefOptsZh = '可選細麵／粗麵／刀削麵。';
  const beefOptsEn = 'Choice of thin, thick, or knife-cut noodles. ';
  const beefOptsVi = 'Chọn sợi: mì nhỏ / mì to / mì thái dao. ';
  const beefOptsId = 'Pilihan mie: tipis / tebal / potong pisau. ';

  const dumpOptsZh = '水餃口味可選高麗菜／韭菜。';
  const dumpOptsEn = 'Choice of cabbage or chive dumplings. ';
  const dumpOptsVi = 'Chọn nhân há cảo: bắp cải hoặc lá hẹ. ';
  const dumpOptsId = 'Pilihan isi pangsit: kol atau kucai. ';

  const rows = [
    // 麵類（小/大）
    ['ll1', '乾麵', 'Signature Dry Noodles', 'Mì Khô Truyền Thống', 'Mie Kering Klasik', 30, '420-560', ['小麥麩質', '大豆'], ['麵食', '銅板價'], ['Dry Noodles', 'Budget'], ['Mì khô', 'Giá rẻ'], ['Mie Kering', 'Hemat'], false, false, false, `小$30 / 大$50。${noodleOptsZh}古早味油蔥醬汁拌麵，平價又涮嘴。`, `Small $30 / Large $50. ${noodleOptsEn}Classic savory dry noodles tossed with fragrant shallot sauce.`, `Nhỏ $30 / Lớn $50. ${noodleOptsVi}Mì trộn sốt hành phi đậm đà giá bình dân.`, `Kecil $30 / Besar $50. ${noodleOptsId}Mie kering klasik berbumbu minyak bawang gurih.`],
    ['ll2', '湯麵', 'Classic Noodle Soup', 'Mì Nước Truyền Thống', 'Mie Kuah Klasik', 30, '380-500', ['小麥麩質', '大豆'], ['湯麵', '銅板價'], ['Soup Noodles', 'Budget'], ['Mì nước', 'Giá rẻ'], ['Mie Kuah', 'Hemat'], false, false, false, `小$30 / 大$50。${noodleOptsZh}清甜大骨高湯搭配滑順麵條，暖胃實惠。`, `Small $30 / Large $50. ${noodleOptsEn}Comforting noodles in light savory pork bone broth.`, `Nhỏ $30 / Lớn $50. ${noodleOptsVi}Nước dùng xương thanh ngọt, ấm bụng tiết kiệm.`, `Kecil $30 / Besar $50. ${noodleOptsId}Mie kuah kaldu bening hangat yang hemat.`],
    ['ll3', '麻醬麵', 'Sesame Paste Noodles', 'Mì Trộn Sốt Mè', 'Mie Saus Wijen', 40, '500-650', ['小麥麩質', '芝麻', '大豆'], ['麵食', '麻醬'], ['Noodles', 'Sesame'], ['Mì trộn', 'Sốt mè'], ['Mie', 'Saus Wijen'], true, false, false, `小$40 / 大$60。${noodleOptsZh}濃郁香醇的芝麻醬緊緊裹住麵條，香氣撲鼻。`, `Small $40 / Large $60. ${noodleOptsEn}Rich, creamy roasted sesame sauce coating every noodle strand.`, `Nhỏ $40 / Lớn $60. ${noodleOptsVi}Sốt mè rang béo thơm quyện đều từng sợi mì.`, `Kecil $40 / Besar $60. ${noodleOptsId}Mie kenyal dengan siraman saus wijen panggang yang kental harum.`],
    ['ll4', '餛飩麵', 'Wonton Noodle Soup', 'Mì Hoành Thánh', 'Mie Kuah Pangsit', 50, '480-620', ['小麥麩質', '大豆'], ['湯麵', '餛飩'], ['Wonton', 'Noodles'], ['Hoành thánh', 'Mì'], ['Pangsit', 'Mie'], false, false, true, `小$50 / 大$70。${noodleOptsZh}皮薄餡鮮的飽滿餛飩搭配清甜湯麵。`, `Small $50 / Large $70. ${noodleOptsEn}Plump pork wontons and noodles in hot savory broth.`, `Nhỏ $50 / Lớn $70. ${noodleOptsVi}Hoành thánh vỏ mỏng nhân tươi cùng nước dùng ngọt thanh.`, `Kecil $50 / Besar $70. ${noodleOptsId}Mie kuah gurih dengan pangsit isi daging segar.`],
    ['ll5', '空心菜肉麵', 'Water Spinach & Pork Noodles', 'Mì Rau Muống Thịt Nạc', 'Mie Kangkung & Daging Babi', 50, '480-620', ['小麥麩質', '大豆'], ['湯麵', '人氣'], ['Pork', 'Veggies'], ['Rau muống', 'Thịt'], ['Kangkung', 'Mie'], false, false, true, `小$50 / 大$70。${noodleOptsZh}爽脆空心菜搭配鮮嫩肉片，清爽解膩超順口。`, `Small $50 / Large $70. ${noodleOptsEn}Crisp water spinach and tender pork slices in light noodle soup.`, `Nhỏ $50 / Lớn $70. ${noodleOptsVi}Rau muống giòn xanh kết hợp thịt mềm thanh mát dễ ăn.`, `Kecil $50 / Besar $70. ${noodleOptsId}Mie kuah segar dengan kangkung renyah dan irisan daging empuk.`],
    // 牛肉麵與湯餃
    ['ll6', '紅燒牛肉麵', 'Braised Beef Noodle Soup', 'Mì Bò Kho Hồng Xíu', 'Mie Kuah Sapi Semur', 110, '650-800', ['小麥麩質', '大豆'], ['湯麵', '牛肉麵', '招牌'], ['Beef', 'Braised'], ['Mì bò', 'Hồng xíu'], ['Mie Sapi', 'Semur'], false, false, true, `${beefOptsZh}濃郁醇厚的紅燒湯頭搭配軟嫩大塊牛肉，只要$110超值必吃！`, `${beefOptsEn}Rich slow-braised beef broth with tender beef chunks—great value at $110.`, `${beefOptsVi}Nước dùng bò hầm đậm đà cùng thịt bò mềm tan, giá cực tốt $110.`, `${beefOptsId}Kuah kaldu sapi semur kaya rasa dengan daging empuk, sangat hemat $110.`],
    ['ll7', '清燉牛肉麵', 'Clear Broth Beef Noodle Soup', 'Mì Bò Nước Thanh', 'Mie Sapi Kuah Bening', 110, '600-740', ['小麥麩質'], ['湯麵', '牛肉麵', '清燉'], ['Beef', 'Clear Broth'], ['Mì bò', 'Nước thanh'], ['Mie Sapi', 'Bening'], false, false, true, `${beefOptsZh}清爽甘甜的清燉牛骨湯底，完整呈現牛肉原汁鮮甜。`, `${beefOptsEn}Light, aromatic clear beef broth highlighting sweet tender beef.`, `${beefOptsVi}Nước dùng xương bò hầm trong thanh ngọt, giữ trọn vị thịt bò.`, `${beefOptsId}Kuah kaldu bening ringan dan segar yang menonjolkan gurihnya daging sapi.`],
    ['ll8', '紅燒湯麵', 'Braised Beef Broth Noodles', 'Mì Nước Bò Hồng Xíu', 'Mie Kuah Kaldu Sapi Semur', 60, '420-520', ['小麥麩質', '大豆'], ['湯麵', '含牛'], ['Beef Broth', 'Noodles'], ['Nước bò', 'Mì'], ['Kaldu Sapi', 'Mie'], false, false, false, `${beefOptsZh}單純品嚐香濃紅燒牛肉湯與Q彈麵條的平價美味。`, `${beefOptsEn}Chewy noodles steeped in fragrant house braised beef broth.`, `${beefOptsVi}Mì dai ăn cùng nước dùng bò hồng xíu đậm đà giá bình dân.`, `${beefOptsId}Mie kenyal dalam kuah kaldu sapi semur harum tanpa daging.`],
    ['ll9', '清燉湯麵', 'Clear Beef Broth Noodles', 'Mì Nước Bò Thanh', 'Mie Kuah Kaldu Sapi Bening', 60, '380-480', ['小麥麩質'], ['湯麵', '含牛', '清燉'], ['Clear Broth', 'Noodles'], ['Nước thanh', 'Mì'], ['Kuah Bening', 'Mie'], false, false, false, `${beefOptsZh}溫潤回甘的清燉牛肉湯麵，清爽不油膩。`, `${beefOptsEn}Light and comforting clear beef broth served with chewy noodles.`, `${beefOptsVi}Mì nước dùng bò hầm thanh đạm, nhẹ bụng không ngấy.`, `${beefOptsId}Mie kuah kaldu sapi bening yang ringan dan hangat.`],
    ['ll10', '紅燒牛肉湯餃', 'Braised Beef Dumpling Soup', 'Canh Há Cảo Bò Hồng Xíu', 'Sup Pangsit Daging Sapi Semur', 120, '680-820', ['小麥麩質', '大豆'], ['湯餃', '含牛'], ['Beef', 'Dumplings'], ['Há cảo', 'Thịt bò'], ['Pangsit', 'Sapi'], false, false, true, `${dumpOptsZh}濃郁紅燒牛肉湯搭配飽滿手工水餃，雙重滿足。`, `${dumpOptsEn}Juicy handmade dumplings simmered in rich braised beef soup with beef chunks.`, `${dumpOptsVi}Há cảo đầy đặn trong nước dùng bò hồng xíu đậm đà cùng thịt bò.`, `${dumpOptsId}Pangsit lembut dalam kuah sapi semur lengkap dengan potongan daging sapi.`],
    ['ll11', '清燉牛肉湯餃', 'Clear Broth Beef Dumpling Soup', 'Canh Há Cảo Bò Nước Thanh', 'Sup Pangsit Sapi Kuah Bening', 120, '620-760', ['小麥麩質', '大豆'], ['湯餃', '含牛', '清燉'], ['Beef', 'Dumplings'], ['Há cảo', 'Nước thanh'], ['Pangsit', 'Sapi'], false, false, true, `${dumpOptsZh}甘甜清燉牛肉湯配上鮮甜水餃，暖心又飽足。`, `${dumpOptsEn}Tender beef and plump dumplings in a fragrant clear simmered broth.`, `${dumpOptsVi}Thịt bò mềm và há cảo tươi trong nước dùng hầm thanh ngọt.`, `${dumpOptsId}Daging sapi empuk dan pangsit dalam kuah kaldu bening hangat.`],
    ['ll12', '紅燒湯餃', 'Braised Broth Dumpling Soup', 'Canh Há Cảo Nước Hồng Xíu', 'Sup Pangsit Kuah Semur', 70, '460-580', ['小麥麩質', '大豆'], ['湯餃', '含牛'], ['Dumplings', 'Soup'], ['Há cảo', 'Món nước'], ['Pangsit', 'Kuah'], false, false, true, `${dumpOptsZh}香濃紅燒牛肉原湯搭配飽滿水餃，CP值超高。`, `${dumpOptsEn}Plump boiled dumplings served in savory braised beef broth.`, `${dumpOptsVi}Há cảo tươi ăn kèm nước dùng bò hồng xíu đậm vị.`, `${dumpOptsId}Pangsit rebus disajikan dalam kuah kaldu sapi semur yang gurih.`],
    ['ll13', '清燉湯餃', 'Clear Broth Dumpling Soup', 'Canh Há Cảo Nước Thanh', 'Sup Pangsit Kuah Bening', 70, '440-550', ['小麥麩質', '大豆'], ['湯餃', '含牛', '清燉'], ['Dumplings', 'Clear Broth'], ['Há cảo', 'Nước thanh'], ['Pangsit', 'Bening'], false, false, true, `${dumpOptsZh}爽口清燉湯頭襯托水餃鮮甜內餡。`, `${dumpOptsEn}Juicy dumplings in light, aromatic clear beef broth.`, `${dumpOptsVi}Nước dùng thanh nhẹ làm nổi bật vị ngọt của nhân há cảo.`, `${dumpOptsId}Pangsit lembut dalam kuah kaldu bening yang segar.`],
    ['ll14', '酸辣湯餃', 'Hot & Sour Dumpling Soup', 'Canh Há Cảo Chua Cay', 'Sup Pangsit Asam Pedas', 60, '480-600', ['小麥麩質', '大豆', '芝麻'], ['湯餃', '辣'], ['Dumplings', 'Hot & Sour'], ['Há cảo', 'Chua cay'], ['Pangsit', 'Asam Pedas'], false, false, true, `${dumpOptsZh}料多實在的微辣酸辣湯配上飽滿水餃，超開胃。`, `${dumpOptsEn}Hearty tangy hot-and-sour soup loaded with plump dumplings.`, `${dumpOptsVi}Canh chua cay đầy ắp topping kết hợp cùng há cảo nóng hổi.`, `${dumpOptsId}Sup asam pedas kental kaya isi dipadukan dengan pangsit lembut.`],
    ['ll15', '水餃（份／5顆）', 'Boiled Dumplings (5 pcs)', 'Há Cảo Luộc (5 viên)', 'Pangsit Rebus (5 pcs)', 30, '240-300', ['小麥麩質', '大豆'], ['水餃', '銅板價'], ['Dumplings', 'Budget'], ['Há cảo', 'Giá rẻ'], ['Pangsit', 'Hemat'], false, false, false, `一份5顆只要$30！${dumpOptsZh}小鳥胃或加點都超方便。`, `5 pcs for $30! ${dumpOptsEn}Great as a light meal or side add-on.`, `5 viên chỉ $30! ${dumpOptsVi}Rất tiện để ăn nhẹ hoặc gọi thêm.`, `5 buah hanya $30! ${dumpOptsId}Pas untuk porsi ringan atau tambahan.`],
    // 飯類與酸辣麵
    ['ll16', '酸辣飯', 'Hot & Sour Soup Rice', 'Cơm Canh Chua Cay', 'Nasi Kuah Asam Pedas', 50, '520-640', ['大豆', '芝麻'], ['飯食', '辣'], ['Rice', 'Hot & Sour'], ['Cơm', 'Chua cay'], ['Nasi', 'Asam Pedas'], false, false, false, '香濃滑順的酸辣羹湯澆在熱騰騰白飯上，酸香開胃。', 'Warm steamed rice smothered in hearty Taiwanese hot & sour soup.', 'Cơm trắng nóng hổi chan canh chua cay sánh mịn cực kỳ dễ ăn.', 'Nasi hangat disiram kuah sup asam pedas kental yang segar.' ],
    ['ll17', '酸辣麵', 'Hot & Sour Noodle Soup', 'Mì Chua Cay', 'Mie Kuah Asam Pedas', 50, '500-620', ['小麥麩質', '大豆', '芝麻'], ['湯麵', '辣'], ['Noodles', 'Hot & Sour'], ['Mì', 'Chua cay'], ['Mie', 'Asam Pedas'], false, false, false, '經典台式酸辣湯搭配滑順麵條，胡椒與烏醋香氣十足。', 'Classic peppery hot & sour soup loaded with chewy noodles.', 'Mì nước chua cay chuẩn vị Đài Loan thơm mùi tiêu và giấm đen.', 'Mie kuah asam pedas klasik harum lada dan cuka hitam khas Taiwan.' ],
    ['ll18', '肉燥飯', 'Braised Pork Rice', 'Cơm Thịt Băm Kho', 'Nasi Babi Cincang Semur', 30, '420-520', ['大豆'], ['飯食', '銅板價'], ['Rice', 'Budget'], ['Cơm', 'Giá rẻ'], ['Nasi', 'Hemat'], false, false, false, '只要$30的古早味鹹香肉燥飯，學生最愛省錢首選。', 'Savory homestyle braised pork over steamed rice for just $30.', 'Cơm thịt băm kho truyền thống đậm đà chỉ $30, rất hợp túi tiền sinh viên.', 'Nasi hangat dengan taburan daging babi semur gurih hanya $30.' ],
    ['ll19', '雞肉飯', 'Shredded Chicken Rice', 'Cơm Thịt Gà Xé', 'Nasi Ayam Suwir', 30, '400-500', ['大豆'], ['飯食', '銅板價'], ['Rice', 'Chicken'], ['Cơm gà', 'Giá rẻ'], ['Nasi Ayam', 'Hemat'], false, false, true, '軟嫩雞肉絲淋上特製油蔥雞油，清香不膩、只要$30。', 'Tender shredded chicken drizzled with fragrant shallot chicken oil over rice.', 'Thịt gà xé mềm rưới mỡ hành thơm lừng trên cơm nóng, chỉ $30.', 'Nasi ayam suwir empuk dengan minyak bawang harum hanya $30.' ],
    ['ll20', '雞肉便當', 'Shredded Chicken Bento', 'Cơm Hộp Gà Xé', 'Nasi Kotak Ayam Suwir', 60, '620-750', ['大豆'], ['便當', '銅板價'], ['Bento', 'Chicken'], ['Cơm hộp', 'Thịt gà'], ['Nasi Kotak', 'Ayam'], false, false, true, '超值$60雞肉便當！滑嫩雞肉絲搭配家常配菜，營養飽足。', 'Super affordable $60 chicken bento with shredded chicken and homestyle sides.', 'Cơm hộp gà xé siêu tiết kiệm chỉ $60 kèm các món rau gia đình.', 'Nasi kotak ayam suwir super hemat $60 lengkap dengan lauk sayur.' ],
    // 湯類
    ['ll21', '油豆腐湯', 'Fried Tofu Soup', 'Canh Đậu Hũ Chiên', 'Sup Tahu Goreng', 20, '110-150', ['大豆'], ['湯品', '素食可'], ['Soup', 'Tofu'], ['Canh', 'Đậu hũ'], ['Sup', 'Tahu'], true, true, false, '吸飽清甜高湯的多汁油豆腐，暖心銅板湯品。', 'Savory fried tofu puffs steeped in light clear broth.', 'Đậu hũ chiên thấm nước dùng thanh ngọt nóng hổi.', 'Tahu goreng lembut dalam kuah kaldu bening hangat.' ],
    ['ll22', '滷豆腐湯', 'Braised Tofu Soup', 'Canh Đậu Hũ Kho', 'Sup Tahu Semur', 20, '120-160', ['大豆'], ['湯品', '素食可'], ['Soup', 'Tofu'], ['Canh', 'Đậu hũ'], ['Sup', 'Tahu'], true, true, true, '先滷後入湯的招牌嫩豆腐，豆香與滷香兼具。', 'Signature soy-braised soft tofu served in warm savory broth.', 'Đậu hũ kho thấm vị kết hợp nước dùng nóng ấm bụng.', 'Tahu semur lembut khas disajikan dalam kuah kaldu hangat.' ],
    ['ll23', '貢丸湯', 'Pork Meatball Soup', 'Canh Thịt Viên', 'Sup Bakso Babi', 20, '150-200', ['大豆'], ['湯品'], ['Soup', 'Meatball'], ['Canh', 'Thịt viên'], ['Sup', 'Bakso'], false, true, true, '彈牙多汁的台式貢丸搭配清甜大骨湯。', 'Bouncy Taiwanese pork meatballs in light scallion broth.', 'Thịt viên dai giòn trong nước dùng thanh ngọt rắc hành lá.', 'Bakso babi kenyal khas Taiwan dalam kuah kaldu bening.' ],
    ['ll24', '餛飩湯', 'Wonton Soup', 'Canh Hoành Thánh', 'Sup Pangsit', 30, '180-240', ['小麥麩質', '大豆'], ['湯品', '餛飩'], ['Soup', 'Wonton'], ['Canh', 'Hoành thánh'], ['Sup', 'Pangsit'], false, false, true, '顆顆飽滿的鮮肉餛飩搭配爽口高湯，配乾麵絕配。', 'Delicate juicy wontons in hot savory soup—ideal with dry noodles.', 'Hoành thánh nhân thịt tươi nóng hổi, rất hợp ăn kèm mì khô.', 'Sup hangat berisi pangsit daging lembut, pas untuk teman mie kering.' ],
    ['ll25', '酸辣湯', 'Hot & Sour Soup', 'Canh Chua Cay', 'Sup Asam Pedas', 30, '180-250', ['大豆', '芝麻'], ['湯品', '辣'], ['Soup', 'Hot & Sour'], ['Canh', 'Chua cay'], ['Sup', 'Asam Pedas'], false, false, false, '豆腐、木耳、筍絲與蛋花滿滿配料，酸香微辣超順口。', 'Classic hearty soup loaded with tofu, wood ear mushrooms, bamboo shoots, and egg.', 'Canh chua cay đầy ắp đậu hũ, mộc nhĩ, măng sợi và trứng tan.', 'Sup asam pedas klasik kaya isi tahu, jamur kuping, rebung, dan telur.' ],
    ['ll26', '粉腸湯', 'Pork Small Intestine Soup', 'Canh Lòng Heo', 'Sup Usus Babi Empuk', 30, '200-260', ['大豆'], ['湯品'], ['Soup', 'Taiwanese'], ['Canh', 'Lòng heo'], ['Sup', 'Tradisional'], false, true, true, '清洗乾淨、燉煮軟嫩無腥味的粉腸搭配薑絲清湯。', 'Clean, tender pork intestine simmered in light ginger broth.', 'Lòng heo làm sạch hầm mềm không tanh trong nước dùng gừng ấm.', 'Usus babi bersih dimasak empuk dalam kuah kaldu jahe hangat.' ],
    ['ll27', '大骨湯', 'Pork Bone Soup', 'Canh Xương Ống Hầm', 'Sup Tulang Babi', 50, '240-320', ['大豆'], ['湯品', '高蛋白'], ['Soup', 'Pork Bone'], ['Canh xương', 'Bổ dưỡng'], ['Sup Tulang', 'Hangat'], false, true, true, '慢火熬煮的濃郁大骨與骨邊肉，鮮甜暖胃又過癮。', 'Slow-simmered meaty pork bones in rich comforting broth.', 'Xương ống hầm mềm nhiều thịt bên xương, nước dùng ngọt đậm đà.', 'Tulang babi berdaging dimasak perlahan dalam kuah kaldu gurih.' ],
    ['ll28', '紅燒牛肉湯', 'Braised Beef Soup', 'Canh Bò Hồng Xíu', 'Sup Daging Sapi Semur', 100, '350-450', ['大豆'], ['湯品', '含牛'], ['Soup', 'Beef'], ['Canh bò', 'Hồng xíu'], ['Sup Sapi', 'Semur'], false, true, true, '滿滿大塊軟嫩牛肉浸潤在香濃紅燒湯中，低碳高蛋白。', 'Generous tender beef chunks in rich braised broth—low-carb & high-protein.', 'Nhiều thịt bò hầm mềm trong nước dùng hồng xíu đậm đà, giàu đạm.', 'Potongan daging sapi empuk melimpah dalam kuah semur kaya rasa.' ],
    ['ll29', '清燉牛肉湯', 'Clear Broth Beef Soup', 'Canh Bò Nước Thanh', 'Sup Daging Sapi Bening', 100, '300-400', [], ['湯品', '含牛', '清燉'], ['Soup', 'Beef'], ['Canh bò', 'Nước thanh'], ['Sup Sapi', 'Bening'], false, true, true, '清爽甘甜的清燉牛肉湯，無負擔補充優質蛋白質。', 'Tender beef chunks in light, sweet clear broth—great high-protein choice.', 'Thịt bò mềm trong nước dùng hầm thanh ngọt, bổ sung đạm lành mạnh.', 'Sup daging sapi empuk kuah bening segar, rendah karbo dan tinggi protein.' ],
    // 其他小菜與紅油抄手
    ['ll30', '招牌滷豆腐', 'Signature Braised Tofu', 'Đậu Hũ Kho Đặc Trưng', 'Tahu Semur Andalan', 20, '120-160', ['大豆'], ['小菜', '招牌', '素食可'], ['Side Dish', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], true, true, true, '店內必點招牌！滷到入味且內部滑嫩多汁的板豆腐。', 'House specialty! Tender tofu thoroughly infused with savory soy braising sauce.', 'Món đặc trưng của quán! Đậu hũ mềm thấm đẫm nước kho đậm đà.', 'Menu andalan kedai! Tahu lembut yang meresap sempurna bumbu semur kecap.' ],
    ['ll31', '油豆腐', 'Braised Fried Tofu', 'Đậu Hũ Chiên Kho', 'Tahu Goreng Semur', 20, '130-170', ['大豆'], ['小菜', '素食可'], ['Side Dish', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], true, true, true, '外皮微彈、內裡多汁的經典滷油豆腐。', 'Juicy soy-braised fried tofu side dish.', 'Đậu hũ chiên kho mềm thơm đậm vị.', 'Tahu goreng semur kecap yang gurih dan lembut.' ],
    ['ll32', '貢丸（小菜）', 'Pork Meatballs (Side)', 'Thịt Viên (Món Phụ)', 'Bakso Babi (Lauk)', 20, '150-200', ['大豆'], ['小菜'], ['Side Dish', 'Meatball'], ['Món phụ', 'Thịt viên'], ['Lauk', 'Bakso'], false, true, true, '單點彈牙多汁滷貢丸，配飯配麵都適合。', 'Juicy bouncy Taiwanese pork meatballs served as a side.', 'Thịt viên dai ngon gọi thêm ăn kèm mì hoặc cơm.', 'Bakso babi kenyal sebagai lauk pendamping.' ],
    ['ll33', '滷蛋', 'Braised Egg', 'Trứng Kho', 'Telur Semur Kecap', 10, '80-100', ['大豆'], ['小菜', '蛋奶素', '銅板價'], ['Side Dish', 'Egg'], ['Món phụ', 'Trứng'], ['Lauk', 'Telur'], true, true, true, '只要$10的超佛心滷蛋！入味鹹香。', 'Savory soy-braised egg for just $10.', 'Trứng kho nước tương đậm đà chỉ $10.', 'Telur semur kecap gurih hanya $10.' ],
    ['ll34', '燙青菜', 'Blanched Seasonal Greens', 'Rau Xanh Luộc', 'Sayur Rebus Segar', 30, '60-90', ['大豆'], ['小菜', '素食可'], ['Side Dish', 'Veg'], ['Món phụ', 'Rau xanh'], ['Lauk', 'Sayur'], true, true, false, '現燙鮮脆時蔬淋上油蔥醬汁，爽口均衡。', 'Fresh blanched seasonal greens drizzled with savory shallot sauce.', 'Rau xanh theo mùa luộc giòn rưới sốt hành phi thơm ngon.', 'Sayuran segar rebus dengan siraman saus bawang gurih.' ],
    ['ll35', '皮蛋豆腐', 'Century Egg & Chilled Tofu', 'Đậu Hũ Trứng Bắc Thảo', 'Tahu Dingin & Telur Pitan', 30, '180-240', ['大豆'], ['小菜', '蛋奶素'], ['Side Dish', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], true, true, true, '冰涼滑嫩豆腐配上皮蛋與醬油膏，只要$30超划算！', 'Silky chilled tofu with century egg and sweet soy glaze—only $30!', 'Đậu hũ non mát lạnh ăn kèm trứng bắc thảo chỉ $30 siêu rẻ.', 'Tahu sutra dingin dengan telur pitan dan kecap manis, hanya $30!' ],
    ['ll36', '紅油抄手（大辣／中辣／小辣）', 'Spicy Chili Oil Wontons', 'Hoành Thánh Dầu Ớt (Cay Vừa/Ít/Nhiều)', 'Pangsit Minyak Cabai Pedas', 50, '380-480', ['小麥麩質', '大豆', '芝麻'], ['抄手', '辣'], ['Wontons', 'Spicy'], ['Hoành thánh', 'Cay'], ['Pangsit', 'Pedas'], false, false, true, '可選大辣、中辣或小辣！滑嫩鮮肉抄手拌入香辣紅油，開胃過癮。', 'Choose mild, medium, or hot spice! Plump wontons tossed in fragrant chili oil.', 'Chọn độ cay: ít / vừa / nhiều! Hoành thánh mềm mượt trộn dầu ớt thơm nồng.', 'Pilihan pedas ringan/sedang/ekstra! Pangsit lembut dengan minyak cabai harum.' ],
    // 雞蛋仔（特色點心）
    ['ll37', '雞蛋仔－原味', 'Original Hong Kong Egg Waffle', 'Bánh Trứng Gà Non Vị Nguyên Bản', 'Wafel Telur Hong Kong Original', 40, '320-400', ['小麥麩質', '牛奶'], ['雞蛋仔', '點心', '蛋奶素'], ['Egg Waffle', 'Snack'], ['Bánh trứng', 'Ăn vặt'], ['Wafel Telur', 'Camilan'], true, false, false, '老六麵館隱藏特色！現烤外酥內Q的經典港式原味雞蛋仔，蛋香濃郁。', 'House hidden gem! Freshly baked crispy-outside, chewy-inside original egg waffle.', 'Món ăn vặt độc đáo của quán! Bánh trứng gà non nướng nóng giòn ngoài mềm trong.', 'Camilan spesial kedai! Wafel telur Hong Kong panggang hangat renyah di luar lembut di dalam.' ],
    ['ll38', '雞蛋仔－巧克力', 'Chocolate Hong Kong Egg Waffle', 'Bánh Trứng Gà Non Sô-cô-la', 'Wafel Telur Hong Kong Cokelat', 50, '380-460', ['小麥麩質', '牛奶'], ['雞蛋仔', '點心', '蛋奶素'], ['Egg Waffle', 'Chocolate'], ['Bánh trứng', 'Sô-cô-la'], ['Wafel Telur', 'Cokelat'], true, false, false, '香濃苦甜巧克力風味現烤雞蛋仔，飯後甜點絕佳選擇。', 'Freshly baked crispy chocolate-flavored egg waffle—a sweet after-meal treat.', 'Bánh trứng gà non vị sô-cô-la thơm ngọt đậm đà, tráng miệng cực đỉnh.', 'Wafel telur renyah rasa cokelat kaya rasa, cocok untuk pencuci mulut.' ],
    ['ll39', '雞蛋仔－起司', 'Cheese Hong Kong Egg Waffle', 'Bánh Trứng Gà Non Phô Mai', 'Wafel Telur Hong Kong Keju', 60, '400-490', ['小麥麩質', '牛奶'], ['雞蛋仔', '點心', '蛋奶素'], ['Egg Waffle', 'Cheese'], ['Bánh trứng', 'Phô mai'], ['Wafel Telur', 'Keju'], true, false, false, '鹹香濃郁起司融入熱騰騰現烤雞蛋仔，鹹甜交織超涮嘴！', 'Warm crispy egg waffle filled with savory melted cheese—sweet and salty perfection.', 'Bánh trứng gà non nướng nóng hòa quyện vị phô mai mặn béo cực cuốn.', 'Wafel telur panggang hangat dengan keju gurih meleleh, perpaduan manis asin nikmat.' ]
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh, tags_en, tags_vi, tags_id, halal: false, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

const buildYunnanItems = () => {
  const r_id = 'ChIJGc7X0tU5aTQRpW4et8799Gk';
  const drySoupZh = '可選乾／湯。';
  const drySoupEn = 'Choice of dry or soup. ';
  const drySoupVi = 'Tùy chọn khô hoặc nước. ';
  const drySoupId = 'Pilihan kering atau kuah. ';

  const rows = [
    // 主餐
    ['yn1', '蕃茄滷肉飯', 'Tomato Braised Pork Rice', 'Cơm Thịt Kho Cà Chua', 'Nasi Babi Semur Tomat', 40, '480-600', ['大豆'], ['飯食', '銅板價'], ['Rice', 'Tomato Pork'], ['Cơm', 'Cà chua'], ['Nasi', 'Tomat'], false, false, false, '雲南風味微酸蕃茄肉燥淋在白飯上，清爽不油膩又超下飯！', 'Yunnan-style tangy tomato minced pork over steamed rice—savory and refreshing.', 'Thịt băm kho cà chua chua dịu kiểu Vân Nam rưới cơm nóng cực kỳ đưa cơm.', 'Nasi hangat dengan daging babi cincang saus tomat segar khas Yunnan.' ],
    ['yn2', '蕃茄米線（乾／湯）', 'Tomato Rice Noodles (Dry/Soup)', 'Bún Gạo Cà Chua (Khô/Nước)', 'Bihun Tomat Yunnan (Kering/Kuah)', 70, '450-560', ['大豆'], ['米線', '招牌'], ['Rice Noodles', 'Tomato'], ['Bún gạo', 'Cà chua'], ['Bihun', 'Tomat'], false, false, false, `${drySoupZh}滑順細米線搭配特製雲南酸香蕃茄肉醬，經典人氣首選。`, `${drySoupEn}Silky Yunnan rice noodles paired with savory-tangy tomato meat sauce.`, `${drySoupVi}Bún gạo mềm mượt kết hợp sốt thịt cà chua chua thanh đặc trưng Vân Nam.`, `${drySoupId}Bihun lembut dengan saus daging tomat asam gurih khas Yunnan.` ],
    ['yn3', '豬肉米線（乾／湯）', 'Pork Rice Noodles (Dry/Soup)', 'Bún Gạo Thịt Heo (Khô/Nước)', 'Bihun Daging Babi (Kering/Kuah)', 70, '480-600', ['大豆'], ['米線'], ['Rice Noodles', 'Pork'], ['Bún gạo', 'Thịt heo'], ['Bihun', 'Babi'], false, false, true, `${drySoupZh}軟嫩豬肉片搭配雲南滑順米線與爽口配料。`, `${drySoupEn}Tender pork slices served with silky rice noodles and fresh toppings.`, `${drySoupVi}Thịt heo thái lát mềm ăn cùng bún gạo mượt mà và rau thơm.`, `${drySoupId}Irisan daging babi empuk disajikan dengan bihun lembut khas Yunnan.` ],
    ['yn4', '雞肉米線（乾／湯）', 'Chicken Rice Noodles (Dry/Soup)', 'Bún Gạo Thịt Gà (Khô/Nước)', 'Bihun Daging Ayam (Kering/Kuah)', 70, '440-550', ['大豆'], ['米線', '高蛋白'], ['Rice Noodles', 'Chicken'], ['Bún gạo', 'Thịt gà'], ['Bihun', 'Ayam'], false, false, true, `${drySoupZh}清爽鮮嫩雞肉搭配無麩質滑順米線，高蛋白無負擔。`, `${drySoupEn}Tender chicken with gluten-free silky rice noodles—light and satisfying.`, `${drySoupVi}Thịt gà mềm ngọt ăn cùng bún gạo thanh nhẹ, giàu đạm.`, `${drySoupId}Daging ayam empuk dengan bihun lembut bebas gluten, ringan dan gurih.` ],
    ['yn5', '蕃茄麵（乾／湯）', 'Tomato Noodles (Dry/Soup)', 'Mì Cà Chua (Khô/Nước)', 'Mie Tomat Yunnan (Kering/Kuah)', 60, '460-580', ['小麥麩質', '大豆'], ['麵食'], ['Noodles', 'Tomato'], ['Mì', 'Cà chua'], ['Mie', 'Tomat'], false, false, false, `${drySoupZh}Q彈麵條拌入酸甜鮮香的雲南蕃茄肉醬，平價開胃。`, `${drySoupEn}Chewy wheat noodles paired with signature Yunnan tomato meat sauce.`, `${drySoupVi}Mì dai ăn cùng sốt thịt cà chua Vân Nam chua ngọt dễ ăn.`, `${drySoupId}Mie kenyal dengan saus daging tomat segar khas Yunnan.` ],
    ['yn6', '蕃茄巴巴絲（乾／湯）', 'Tomato Babasi Flat Rice Noodles', 'Phở Sợi Babasi Cà Chua (Khô/Nước)', 'Kwetiau Babasi Tomat (Kering/Kuah)', 70, '470-580', ['大豆'], ['巴巴絲', '雲南特色'], ['Flat Rice Noodles', 'Tomato'], ['Phở Babasi', 'Cà chua'], ['Babasi', 'Tomat'], false, false, false, `${drySoupZh}雲南特色寬扁米線「巴巴絲」口感滑Q彈牙，吸附滿滿蕃茄肉醬超夠味！`, `${drySoupEn}Traditional Yunnan flat chewy rice noodles (Babasi) coated in savory tomato sauce.`, `${drySoupVi}Sợi phở gạo dẹt Babasi đặc sản Vân Nam dai ngon thấm đẫm sốt cà chua.`, `${drySoupId}Mie beras pipih khas Yunnan (Babasi) yang kenyal dengan saus tomat gurih.` ],
    ['yn7', '豬肉巴巴絲（乾／湯）', 'Pork Babasi Flat Rice Noodles', 'Phở Sợi Babasi Thịt Heo (Khô/Nước)', 'Kwetiau Babasi Babi (Kering/Kuah)', 70, '500-620', ['大豆'], ['巴巴絲', '雲南特色'], ['Flat Rice Noodles', 'Pork'], ['Phở Babasi', 'Thịt heo'], ['Babasi', 'Babi'], false, false, true, `${drySoupZh}滑Q有嚼勁的雲南巴巴絲搭配鮮嫩豬肉，口感極佳。`, `${drySoupEn}Chewy Yunnan flat rice noodles served with tender pork slices.`, `${drySoupVi}Sợi Babasi dai mượt ăn kèm thịt heo mềm ngọt hấp dẫn.`, `${drySoupId}Kwetiau Babasi kenyal khas Yunnan disajikan dengan irisan daging babi.` ],
    ['yn8', '雞肉巴巴絲（乾／湯）', 'Chicken Babasi Flat Rice Noodles', 'Phở Sợi Babasi Thịt Gà (Khô/Nước)', 'Kwetiau Babasi Ayam (Kering/Kuah)', 70, '460-570', ['大豆'], ['巴巴絲', '雲南特色'], ['Flat Rice Noodles', 'Chicken'], ['Phở Babasi', 'Thịt gà'], ['Babasi', 'Ayam'], false, false, true, `${drySoupZh}特色寬扁米線巴巴絲搭配鮮嫩雞肉，清爽滑順。`, `${drySoupEn}Chewy Yunnan flat rice noodles paired with tender chicken.`, `${drySoupVi}Sợi Babasi đặc sản Vân Nam kết hợp thịt gà mềm thanh mát.`, `${drySoupId}Kwetiau Babasi khas Yunnan dengan potongan daging ayam empuk.` ],
    ['yn9', '雞肉黃麵（乾／湯）', 'Chicken Yellow Noodles (Dry/Soup)', 'Mì Vàng Thịt Gà (Khô/Nước)', 'Mie Kuning Ayam (Kering/Kuah)', 70, '500-620', ['小麥麩質', '大豆'], ['麵食'], ['Yellow Noodles', 'Chicken'], ['Mì vàng', 'Thịt gà'], ['Mie Kuning', 'Ayam'], false, false, true, `${drySoupZh}彈牙油香黃麵搭配鮮嫩雞肉，經典耐吃。`, `${drySoupEn}Springy yellow wheat noodles served with tender chicken.`, `${drySoupVi}Mì sợi vàng dai thơm kết hợp thịt gà mềm ngon.`, `${drySoupId}Mie kuning kenyal disajikan dengan daging ayam empuk.` ],
    ['yn10', '豬肉黃麵（乾／湯）', 'Pork Yellow Noodles (Dry/Soup)', 'Mì Vàng Thịt Heo (Khô/Nước)', 'Mie Kuning Babi (Kering/Kuah)', 70, '520-650', ['小麥麩質', '大豆'], ['麵食'], ['Yellow Noodles', 'Pork'], ['Mì vàng', 'Thịt heo'], ['Mie Kuning', 'Babi'], false, false, true, `${drySoupZh}Q彈黃麵搭配嫩豬肉與特製高湯或拌醬，飽足感十足。`, `${drySoupEn}Springy yellow noodles paired with savory pork slices.`, `${drySoupVi}Mì vàng dai ngon ăn kèm thịt heo mềm đậm đà.`, `${drySoupId}Mie kuning kenyal dengan irisan daging babi yang gurih.` ],
    ['yn11', '涼麵（大／小）', 'Chilled Sesame Cold Noodles', 'Mì Lạnh Trộn Sốt Mè (Lớn/Nhỏ)', 'Mie Dingin Saus Wijen (Besar/Kecil)', 40, '450-580', ['小麥麩質', '芝麻', '花生', '大豆'], ['涼麵', '清爽'], ['Cold Noodles', 'Sesame'], ['Mì lạnh', 'Sốt mè'], ['Mie Dingin', 'Segar'], true, false, false, '小$40 / 大$50。冰涼滑順麵條淋上特製雲南酸香芝麻醬，夏天必吃！', 'Small $40 / Large $50. Refreshing cold noodles tossed in tangy Yunnan sesame peanut sauce.', 'Nhỏ $40 / Lớn $50. Mì lạnh thanh mát trộn sốt mè đậu phộng chua dịu kiểu Vân Nam.', 'Kecil $40 / Besar $50. Mie dingin segar dengan saus wijen kacang khas Yunnan.' ],
    // 小菜
    ['yn12', '泰式木瓜涼拌（大辣／中辣／小辣）', 'Thai Spicy Green Papaya Salad', 'Gỏi Đu Đủ Thái (Cay Ít/Vừa/Nhiều)', 'Salad Pepaya Muda Pedas Thai', 55, '120-180', ['花生', '魚類', '甲殼類'], ['小菜', '泰式', '辣'], ['Salad', 'Thai', 'Spicy'], ['Gỏi đu đủ', 'Cay'], ['Salad Thai', 'Pedas'], false, true, false, '可選大辣、中辣或小辣！爽脆青木瓜絲佐檸檬魚露與碎花生，酸辣超開胃。', 'Choose mild, medium, or hot! Crisp shredded green papaya tossed with lime, fish sauce, and peanuts.', 'Chọn độ cay! Đu đủ xanh bào giòn trộn chanh, nước mắm và đậu phộng chua cay cực cuốn.', 'Pilihan level pedas! Salad pepaya muda renyah dengan jeruk nipis, kecap ikan, dan kacang.' ],
    ['yn13', '滷味一份', 'Assorted Braised Side Plate', 'Đĩa Món Kho Thập Cẩm', 'Porsi Lauk Semur Campur', 30, '160-240', ['大豆'], ['小菜', '銅板價'], ['Side Dish', 'Braised'], ['Món phụ', 'Món kho'], ['Lauk', 'Hemat'], false, true, true, '只要$30的超值綜合滷味小菜，配米線或涼麵最對味。', 'Affordable $30 plate of savory Taiwanese braised side dishes.', 'Đĩa món kho thập cẩm đậm đà chỉ $30, rất hợp ăn kèm bún hoặc mì lạnh.', 'Seporsi aneka lauk semur gurih hanya $30, cocok teman makan mie.' ],
    // 湯
    ['yn14', '貢丸湯', 'Pork Meatball Soup', 'Canh Thịt Viên', 'Sup Bakso Babi', 20, '150-200', ['大豆'], ['湯品'], ['Soup', 'Meatball'], ['Canh', 'Thịt viên'], ['Sup', 'Bakso'], false, true, true, '彈牙多汁貢丸搭配清甜熱湯。', 'Bouncy pork meatballs in hot clear broth.', 'Canh thịt viên dai ngon nóng hổi.', 'Sup kaldu hangat dengan bakso babi kenyal.' ],
    ['yn15', '脆丸湯', 'Crispy Meatball Soup', 'Canh Cá Viên Giòn', 'Sup Bakso Renyah', 20, '130-180', ['魚類'], ['湯品'], ['Soup', 'Meatball'], ['Canh', 'Viên giòn'], ['Sup', 'Bakso'], false, true, true, '口感爽脆彈牙的脆丸湯，清爽鮮甜。', 'Crunchy, bouncy meatballs in light savory broth.', 'Canh viên giòn sần sật trong nước dùng thanh ngọt.', 'Sup hangat dengan bakso tekstur renyah gurih.' ],
    ['yn16', '油豆腐湯', 'Fried Tofu Soup', 'Canh Đậu Hũ Chiên', 'Sup Tahu Goreng', 20, '110-150', ['大豆'], ['湯品', '素食可'], ['Soup', 'Tofu'], ['Canh', 'Đậu hũ'], ['Sup', 'Tahu'], true, true, false, '滑嫩吸湯的油豆腐清湯，平價暖胃。', 'Juicy fried tofu puffs in warm clear broth.', 'Canh đậu hũ chiên mềm ngọt ấm bụng.', 'Sup tahu goreng lembut dalam kuah bening hangat.' ],
    ['yn17', '豬血湯', 'Pork Blood Curd Soup', 'Canh Huyết Heo', 'Sup Darah Babi Lembut', 20, '100-150', ['大豆'], ['湯品', '低碳'], ['Soup', 'Low-carb'], ['Canh', 'Huyết heo'], ['Sup', 'Rendah Karbo'], false, true, true, '軟嫩無腥味的古早味豬血湯搭配韭菜與酸菜，補鐵又低卡。', 'Silky pork blood curd in savory chive and pickled mustard broth—low-carb & iron-rich.', 'Canh huyết heo mềm không tanh nấu cùng lá hẹ, ít calo bổ máu.', 'Sup darah babi lembut dengan kucai segar, rendah kalori dan gurih.' ],
    ['yn18', '綜合湯', 'Assorted Combo Soup', 'Canh Thập Cẩm', 'Sup Komplit', 25, '160-220', ['大豆', '魚類'], ['湯品'], ['Soup', 'Combo'], ['Canh', 'Thập cẩm'], ['Sup', 'Komplit'], false, true, true, '一次喝到多種丸類、油豆腐與配料的超值綜合湯。', 'Hearty combo soup with assorted meatballs and tofu.', 'Canh thập cẩm nhiều loại viên và đậu hũ cực kỳ tiết kiệm.', 'Sup komplit berisi aneka bakso dan tahu yang hemat dan hangat.' ],
    ['yn19', '餛飩湯', 'Wonton Soup', 'Canh Hoành Thánh', 'Sup Pangsit', 25, '180-240', ['小麥麩質', '大豆'], ['湯品', '餛飩'], ['Soup', 'Wonton'], ['Canh', 'Hoành thánh'], ['Sup', 'Pangsit'], false, false, true, '皮薄鮮甜的手工餛飩湯，只要$25。', 'Tender handmade wontons in hot savory broth for just $25.', 'Canh hoành thánh vỏ mỏng nhân tươi nóng hổi chỉ $25.', 'Sup pangsit lembut hangat hanya $25.' ]
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh, tags_en, tags_vi, tags_id, halal: false, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

const buildZuoAnItems = () => {
  const r_id = 'ChIJ_7qlNdg5aTQR-O5Duu0QjDs';
  const rows = [
    // 飯類
    ['za1', '爌肉便當', 'Braised Pork Belly Bento', 'Cơm Hộp Thịt Kho Tàu', 'Nasi Kotak Perut Babi Semur', 85, '720-880', ['大豆'], ['便當', '招牌'], ['Bento', 'Pork Belly'], ['Cơm hộp', 'Thịt kho'], ['Nasi Kotak', 'Babi'], false, false, true, '入味軟嫩的大塊台式爌肉搭配豐富家常配菜，飽足感十足。', 'Tender soy-braised pork belly served with rice and homestyle side dishes.', 'Thịt ba chỉ kho tàu mềm tan thấm vị ăn kèm cơm và các món rau gia đình.', 'Perut babi semur kecap empuk dengan nasi dan aneka lauk rumahan.'],
    ['za2', '雞腿便當', 'Braised Chicken Leg Bento', 'Cơm Hộp Đùi Gà Kho', 'Nasi Kotak Paha Ayam Semur', 85, '680-820', ['大豆'], ['便當', '雞腿'], ['Bento', 'Chicken Leg'], ['Cơm hộp', 'Đùi gà'], ['Nasi Kotak', 'Ayam'], false, false, true, '大支鮮嫩滷雞腿搭配季節配菜與白飯，學生最愛經典便當。', 'Juicy braised whole chicken leg with steamed rice and daily sides.', 'Đùi gà kho mềm mọng nước ăn kèm cơm nóng và rau theo ngày.', 'Paha ayam semur utuh yang lembut dengan nasi dan lauk harian.'],
    ['za3', '肉燥便當', 'Braised Minced Pork Bento', 'Cơm Hộp Thịt Băm Kho', 'Nasi Kotak Babi Cincang Semur', 75, '620-760', ['大豆'], ['便當', '銅板價'], ['Bento', 'Budget'], ['Cơm hộp', 'Giá rẻ'], ['Nasi Kotak', 'Hemat'], false, false, false, '香噴噴古早味肉燥飯加上多樣配菜，平價又營養均衡。', 'Savory braised minced pork over rice with assorted homestyle sides.', 'Cơm thịt băm kho thơm ngon kèm nhiều món rau, giá bình dân.', 'Nasi babi cincang semur gurih lengkap dengan aneka sayur, hemat dan kenyang.'],
    ['za4', '爌肉飯', 'Braised Pork Belly Rice', 'Cơm Thịt Ba Chỉ Kho', 'Nasi Perut Babi Semur', 50, '580-720', ['大豆'], ['飯食', '招牌'], ['Rice', 'Pork Belly'], ['Cơm', 'Thịt kho'], ['Nasi', 'Babi'], false, false, true, '小$50 / 大$55。肥瘦適中的銷魂滷爌肉蓋在熱騰騰白飯上，鹹香下飯。', 'Small $50 / Large $55. Melt-in-your-mouth braised pork belly over steamed rice.', 'Nhỏ $50 / Lớn $55. Thịt ba chỉ kho mềm béo vừa phải phủ trên cơm nóng.', 'Kecil $50 / Besar $55. Perut babi semur lembut gurih di atas nasi hangat.'],
    ['za5', '雞腿飯', 'Chicken Leg Rice', 'Cơm Đùi Gà', 'Nasi Paha Ayam', 50, '550-680', ['大豆'], ['飯食', '雞腿'], ['Rice', 'Chicken'], ['Cơm', 'Đùi gà'], ['Nasi', 'Ayam'], false, false, true, '小$50 / 大$55。軟嫩多汁滷雞腿搭配香Q白飯與滷汁，簡單滿足。', 'Small $50 / Large $55. Tender braised chicken leg over steamed rice.', 'Nhỏ $50 / Lớn $55. Đùi gà kho mềm thơm ăn kèm cơm trắng rưới nước kho.', 'Kecil $50 / Besar $55. Paha ayam semur empuk disajikan di atas nasi hangat.'],
    ['za6', '肉燥飯', 'Braised Minced Pork Rice', 'Cơm Thịt Băm Kho', 'Nasi Babi Cincang Semur', 30, '420-540', ['大豆'], ['飯食', '銅板價'], ['Rice', 'Budget'], ['Cơm', 'Giá rẻ'], ['Nasi', 'Hemat'], false, false, false, '小$30 / 大$45。古早味鹹香滷肉燥淋在白飯上，銅板價首選。', 'Small $30 / Large $45. Classic Taiwanese braised minced pork over rice.', 'Nhỏ $30 / Lớn $45. Cơm thịt băm kho Đài Loan đậm đà giá siêu rẻ.', 'Kecil $30 / Besar $45. Nasi babi cincang kecap klasik Taiwan, super hemat.'],
    ['za7', '爌肉（單點）', 'Braised Pork Belly (Single)', 'Thịt Ba Chỉ Kho (Gọi lẻ)', 'Perut Babi Semur (Satuan)', 40, '280-360', ['大豆'], ['單點', '肉類'], ['Side', 'Pork Belly'], ['Gọi lẻ', 'Thịt kho'], ['Tambahan', 'Babi'], false, true, true, '單點一塊軟嫩入味招牌爌肉，加菜好選擇。', 'Single piece of tender house-braised pork belly.', 'Một miếng thịt ba chỉ kho mềm đậm đà gọi thêm.', 'Satu potong perut babi semur empuk sebagai lauk tambahan.'],
    ['za8', '雞腿（單點）', 'Braised Chicken Leg (Single)', 'Đùi Gà Kho (Gọi lẻ)', 'Paha Ayam Semur (Satuan)', 40, '240-320', ['大豆'], ['單點', '高蛋白'], ['Side', 'Chicken'], ['Gọi lẻ', 'Đùi gà'], ['Tambahan', 'Ayam'], false, true, true, '單點一支鮮嫩多汁滷雞腿，補充優質蛋白質。', 'Single tender soy-braised chicken leg—great protein boost.', 'Một chiếc đùi gà kho mềm ngọt gọi thêm, bổ sung đạm.', 'Satu potong paha ayam semur lembut, kaya protein.'],
    // 麵類
    ['za9', '麻醬麵', 'Sesame Paste Noodles', 'Mì Trộn Sốt Mè', 'Mie Saus Wijen', 40, '500-640', ['小麥麩質', '芝麻', '大豆'], ['麵食', '麻醬'], ['Noodles', 'Sesame'], ['Mì trộn', 'Sốt mè'], ['Mie', 'Saus Wijen'], true, false, false, '小$40 / 大$55。濃郁香醇芝麻醬均勻拌入Q彈麵條，香氣迷人。', 'Small $40 / Large $55. Chewy noodles coated in rich roasted sesame paste.', 'Nhỏ $40 / Lớn $55. Mì dai trộn sốt mè rang béo thơm đậm đà.', 'Kecil $40 / Besar $55. Mie kenyal dengan balutan saus wijen panggang harum.'],
    ['za10', '陽春麵', 'Plain Classic Noodles (Dry/Soup)', 'Mì Truyền Thống (Khô/Nước)', 'Mie Klasik (Kering/Kuah)', 35, '380-480', ['小麥麩質', '大豆'], ['麵食', '銅板價'], ['Noodles', 'Budget'], ['Mì', 'Giá rẻ'], ['Mie', 'Hemat'], false, false, false, '小$35 / 大$50（可選乾／湯）。純粹古早味油蔥與清甜高湯的經典美味。', 'Small $35 / Large $50 (Dry or Soup). Classic Taiwanese noodles with shallot oil.', 'Nhỏ $35 / Lớn $50 (Khô/Nước). Mì truyền thống thơm mùi hành phi giá bình dân.', 'Kecil $35 / Besar $50 (Kering/Kuah). Mie klasik Taiwan gurih dan hemat.'],
    ['za11', '油麵', 'Yellow Oil Noodles (Dry/Soup)', 'Mì Vàng (Khô/Nước)', 'Mie Kuning (Kering/Kuah)', 35, '420-540', ['小麥麩質', '大豆'], ['麵食', '銅板價'], ['Yellow Noodles', 'Budget'], ['Mì vàng', 'Giá rẻ'], ['Mie Kuning', 'Hemat'], false, false, false, '小$35 / 大$50（可選乾／湯）。滑順彈牙的傳統黃油麵，乾拌或煮湯都好吃。', 'Small $35 / Large $50 (Dry or Soup). Springy yellow noodles served dry or in broth.', 'Nhỏ $35 / Lớn $50 (Khô/Nước). Mì sợi vàng dai ngon, ăn khô hay nước đều hợp.', 'Kecil $35 / Besar $50 (Kering/Kuah). Mie kuning kenyal disajikan kering atau berkuah.'],
    ['za12', '米粉', 'Rice Vermicelli (Dry/Soup)', 'Bún Gạo (Khô/Nước)', 'Bihun (Kering/Kuah)', 35, '360-460', ['大豆'], ['麵食', '銅板價'], ['Rice Noodles', 'Budget'], ['Bún gạo', 'Giá rẻ'], ['Bihun', 'Hemat'], false, false, false, '小$35 / 大$50（可選乾／湯）。細緻彈牙的傳統米粉，吸附肉燥與高湯精華。', 'Small $35 / Large $50 (Dry or Soup). Delicate rice vermicelli with savory sauce or broth.', 'Nhỏ $35 / Lớn $50 (Khô/Nước). Bún gạo thanh mảnh thấm đẫm vị nước dùng hoặc sốt.', 'Kecil $35 / Besar $50 (Kering/Kuah). Bihun lembut yang meresap kuah gurih.'],
    ['za13', '冬粉', 'Glass Vermicelli (Dry/Soup)', 'Miến (Khô/Nước)', 'Soun (Kering/Kuah)', 35, '320-420', ['大豆'], ['麵食', '輕負擔'], ['Vermicelli', 'Light'], ['Miến', 'Nhẹ bụng'], ['Soun', 'Ringan'], false, true, false, '小$35 / 大$50（可選乾／湯）。滑順低負擔的冬粉，想吃輕爽一點的好選擇。', 'Small $35 / Large $50 (Dry or Soup). Light, silky glass noodles—lower calorie option.', 'Nhỏ $35 / Lớn $50 (Khô/Nước). Miến mềm mượt nhẹ bụng, ít calo hơn.', 'Kecil $35 / Besar $50 (Kering/Kuah). Soun lembut ringan dengan kalori lebih rendah.'],
    ['za14', '粄條', 'Flat Rice Noodles (Dry/Soup)', 'Phở Bản To (Khô/Nước)', 'Kwetiau (Kering/Kuah)', 35, '420-540', ['大豆'], ['麵食', '銅板價'], ['Flat Noodles', 'Budget'], ['Phở bản to', 'Giá rẻ'], ['Kwetiau', 'Hemat'], false, false, false, '小$35 / 大$50（可選乾／湯）。Q彈滑嫩的客家寬粄條，口感極佳。', 'Small $35 / Large $50 (Dry or Soup). Silky, chewy Hakka-style flat rice noodles.', 'Nhỏ $35 / Lớn $50 (Khô/Nước). Sợi phở gạo bản to mềm dẻo đậm vị.', 'Kecil $35 / Besar $50 (Kering/Kuah). Kwetiau kenyal lembut khas Hakka.'],
    ['za15', '餛飩麵', 'Wonton Noodles (Dry/Soup)', 'Mì Hoành Thánh (Khô/Nước)', 'Mie Pangsit (Kering/Kuah)', 55, '500-640', ['小麥麩質', '大豆'], ['麵食', '餛飩'], ['Wonton', 'Noodles'], ['Hoành thánh', 'Mì'], ['Pangsit', 'Mie'], false, false, true, '小$55 / 大$65（可選乾／湯，麵體可選陽春／油麵／冬粉）。鮮嫩餛飩與麵條雙重享受。', 'Small $55 / Large $65 (Dry or Soup). Plump pork wontons with your choice of noodles.', 'Nhỏ $55 / Lớn $65 (Khô/Nước). Hoành thánh nhân thịt tươi ăn kèm sợi mì tùy chọn.', 'Kecil $55 / Besar $65 (Kering/Kuah). Pangsit daging segar dengan pilihan mie.'],
    ['za16', '榨菜肉絲麵', 'Pickled Mustard & Pork Noodles', 'Mì Dưa Cải Thịt Sợi', 'Mie Sawi Asin & Babi Suwir', 50, '480-600', ['小麥麩質', '大豆'], ['麵食', '招牌'], ['Pickled Veg', 'Pork'], ['Dưa cải', 'Thịt sợi'], ['Sawi Asin', 'Mie'], false, false, false, '小$50 / 大$60（可選乾／湯）。爽脆榨菜與嫩肉絲搭配清甜湯頭，百吃不膩。', 'Small $50 / Large $60 (Dry or Soup). Crunchy pickled mustard greens and shredded pork.', 'Nhỏ $50 / Lớn $60 (Khô/Nước). Dưa cải giòn và thịt sợi thơm ngon thanh mát.', 'Kecil $50 / Besar $60 (Kering/Kuah). Sawi asin renyah dan suwiran babi gurih.'],
    // 湯品
    ['za17', '豆腐湯', 'Soft Tofu Soup', 'Canh Đậu Hũ Non', 'Sup Tahu Lembut', 15, '80-120', ['大豆'], ['湯品', '銅板價'], ['Soup', 'Tofu'], ['Canh', 'Đậu hũ'], ['Sup', 'Tahu'], true, true, false, '只要$15！滑嫩白豆腐搭配清爽大骨湯，簡單暖胃。', 'Only $15! Silky tofu cubes in light warm broth.', 'Chỉ $15! Đậu hũ mềm trong nước dùng thanh ngọt ấm bụng.', 'Hanya $15! Potongan tahu lembut dalam kuah kaldu hangat.'],
    ['za18', '油豆腐湯', 'Fried Tofu Soup', 'Canh Đậu Hũ Chiên', 'Sup Tahu Goreng', 15, '110-150', ['大豆'], ['湯品', '銅板價'], ['Soup', 'Tofu'], ['Canh', 'Đậu hũ'], ['Sup', 'Tahu'], true, true, false, '吸飽湯汁的多汁油豆腐清湯，平價只要$15。', 'Juicy fried tofu puffs in clear broth for just $15.', 'Canh đậu hũ chiên thấm vị nóng hổi chỉ $15.', 'Sup tahu goreng lembut dalam kuah hangat hanya $15.'],
    ['za19', '菜頭湯', 'White Radish Soup', 'Canh Củ Cải Trắng', 'Sup Lobak Putih', 15, '60-90', [], ['湯品', '素食可'], ['Soup', 'Radish'], ['Canh', 'Củ cải'], ['Sup', 'Lobak'], true, true, false, '燉煮至甘甜入味的白蘿蔔清湯，清爽解膩。', 'Sweet, tender simmered white radish in clear light broth.', 'Canh củ cải trắng hầm mềm ngọt thanh, giải ngấy cực tốt.', 'Sup lobak putih rebus manis alami, ringan dan menyegarkan.'],
    ['za20', '脆丸湯', 'Crispy Meatball Soup', 'Canh Cá Viên Giòn', 'Sup Bakso Renyah', 20, '130-180', ['魚類'], ['湯品'], ['Soup', 'Meatball'], ['Canh', 'Viên giòn'], ['Sup', 'Bakso'], false, true, true, '彈牙爽脆的脆丸搭配清甜湯頭，口感滿分。', 'Bouncy, crisp meatballs in light scallion broth.', 'Viên giòn sần sật trong nước dùng thanh ngọt.', 'Sup hangat dengan bakso bertekstur renyah gurih.'],
    ['za21', '貢丸湯', 'Pork Meatball Soup', 'Canh Thịt Viên', 'Sup Bakso Babi', 25, '160-210', ['大豆'], ['湯品'], ['Soup', 'Meatball'], ['Canh', 'Thịt viên'], ['Sup', 'Bakso'], false, true, true, '飽滿多汁的經典台式貢丸湯。', 'Classic juicy Taiwanese pork meatballs in warm broth.', 'Canh thịt viên Đài Loan dai ngon đậm vị.', 'Sup bakso babi kenyal klasik khas Taiwan.'],
    ['za22', '綜合湯', 'Assorted Combo Soup', 'Canh Thập Cẩm', 'Sup Komplit', 25, '160-230', ['大豆', '魚類'], ['湯品', '人氣'], ['Soup', 'Combo'], ['Canh', 'Thập cẩm'], ['Sup', 'Komplit'], false, true, true, '一次喝到豆腐、蘿蔔與丸類等多樣配料，CP值超高！', 'Great-value combo soup with tofu, radish, and assorted meatballs.', 'Canh thập cẩm nhiều topping gồm đậu hũ, củ cải và thịt viên.', 'Sup komplit hemat berisi tahu, lobak, dan aneka bakso.'],
    ['za23', '餛飩湯', 'Wonton Soup', 'Canh Hoành Thánh', 'Sup Pangsit', 30, '180-240', ['小麥麩質', '大豆'], ['湯品', '餛飩'], ['Soup', 'Wonton'], ['Canh', 'Hoành thánh'], ['Sup', 'Pangsit'], false, false, true, '皮薄餡鮮的飽滿手工餛飩湯，配飯配乾麵都百搭。', 'Delicate pork wontons in hot savory clear soup.', 'Canh hoành thánh nhân tươi nóng hổi rất hợp ăn kèm cơm hay mì khô.', 'Sup pangsit daging lembut hangat, pas untuk teman makan nasi atau mie.'],
    ['za24', '豆皮湯', 'Tofu Skin Soup', 'Canh Tàu Hũ Ky', 'Sup Kulit Tahu', 20, '130-180', ['大豆'], ['湯品', '素食可'], ['Soup', 'Tofu Skin'], ['Canh', 'Tàu hũ ky'], ['Sup', 'Kulit Tahu'], true, true, true, '滑嫩豆香濃郁的豆皮清湯，清爽又富含植物蛋白。', 'Tender tofu skin steeped in warm light broth—rich in plant protein.', 'Canh tàu hũ ky mềm thơm mùi đậu nành, giàu đạm thực vật.', 'Sup kulit tahu lembut dalam kuah hangat, kaya protein nabati.'],
    ['za25', '蛋花湯', 'Egg Drop Soup', 'Canh Trứng Tan', 'Sup Telur Kocok', 25, '120-160', [], ['湯品', '蛋奶素'], ['Soup', 'Egg'], ['Canh', 'Trứng'], ['Sup', 'Telur'], true, true, true, '滑嫩蛋花與青蔥煮出的家常暖心湯品。', 'Comforting homestyle egg drop soup with fresh scallions.', 'Canh trứng tan mềm mịn thơm hành lá chuẩn vị gia đình.', 'Sup telur kocok lembut hangat dengan taburan daun bawang.'],
    ['za26', '米血湯', 'Pig Blood Rice Cake Soup', 'Canh Bánh Nếp Huyết', 'Sup Kue Beras Darah Babi', 25, '200-260', ['大豆'], ['湯品', '台味'], ['Soup', 'Rice Cake'], ['Canh', 'Bánh huyết'], ['Sup', 'Tradisional'], false, false, false, '軟Q不爛的米血糕搭配薑絲清湯，傳統台灣好滋味。', 'Chewy Taiwanese rice blood cake simmered in aromatic ginger broth.', 'Bánh nếp huyết mềm dẻo trong nước dùng gừng ấm đặc trưng Đài Loan.', 'Kue beras ketan darah babi kenyal dalam kuah jahe hangat khas Taiwan.'],
    ['za27', '粉腸湯', 'Pork Intestine Soup', 'Canh Lòng Heo', 'Sup Usus Babi', 35, '200-270', ['大豆'], ['湯品'], ['Soup', 'Taiwanese'], ['Canh', 'Lòng heo'], ['Sup', 'Tradisional'], false, true, true, '處理乾淨且軟嫩彈牙的粉腸搭配薑絲清湯，鮮甜無腥味。', 'Clean, tender pork intestine in light ginger broth.', 'Lòng heo làm sạch hầm mềm ngọt trong nước dùng gừng.', 'Usus babi bersih dimasak empuk dalam kuah jahe segar.'],
    ['za28', '骨仔肉湯', 'Tender Pork Bone Meat Soup', 'Canh Thịt Sụn Xương Heo', 'Sup Daging Tulang Babi', 35, '220-290', ['大豆'], ['湯品', '高蛋白'], ['Soup', 'Pork'], ['Canh', 'Thịt xương'], ['Sup', 'Daging'], false, true, true, '大骨慢燉剔下的軟嫩骨仔肉，滿滿肉量與鮮甜湯頭，高蛋白超值！', 'Tender meat carved from simmered pork bones in rich clear soup.', 'Thịt mềm gỡ từ xương hầm ngọt nước, nhiều thịt và giàu đạm.', 'Daging empuk dari rebusan tulang babi dalam kuah gurih tinggi protein.'],
    ['za29', '榨菜肉絲湯', 'Pickled Mustard & Pork Soup', 'Canh Dưa Cải Thịt Sợi', 'Sup Sawi Asin & Babi', 20, '90-130', ['大豆'], ['湯品'], ['Soup', 'Pickled Veg'], ['Canh', 'Dưa cải'], ['Sup', 'Sawi Asin'], false, true, false, '爽脆榨菜與肉絲煮出開胃清湯，只要$20。', 'Savory clear soup with crisp pickled mustard greens and pork.', 'Canh dưa cải giòn và thịt sợi thanh mát chỉ $20.', 'Sup kuah segar dengan sawi asin renyah dan daging babi suwir.'],
    // 小菜
    ['za30', '燙青菜', 'Blanched Seasonal Greens', 'Rau Xanh Luộc', 'Sayur Rebus Segar', 25, '60-90', ['大豆'], ['小菜', '素食可'], ['Side', 'Veg'], ['Món phụ', 'Rau xanh'], ['Lauk', 'Sayur'], true, true, false, '現燙鮮脆時蔬淋上特製肉燥或醬油膏，只要$25。', 'Fresh blanched seasonal greens drizzled with savory sauce.', 'Rau xanh luộc tươi giòn rưới nước sốt đậm đà chỉ $25.', 'Sayuran hijau rebus segar dengan saus gurih hanya $25.'],
    ['za31', '白菜滷', 'Braised Napa Cabbage', 'Bắp Cải Thảo Hầm Mềm', 'Sawi Putih Semur Lembut', 25, '110-150', ['大豆', '甲殼類'], ['小菜', '台味'], ['Side', 'Cabbage'], ['Món phụ', 'Cải thảo'], ['Lauk', 'Sayur'], false, true, false, '燉煮至入口即化的古早味白菜滷，鮮甜濃郁超配飯。', 'Traditional Taiwanese slow-braised napa cabbage—sweet and savory.', 'Cải thảo hầm nhừ đậm đà truyền thống, ăn cực kỳ đưa cơm.', 'Sawi putih dimasak perlahan khas Taiwan, lembut dan gurih manis.'],
    ['za32', '筍干', 'Braised Bamboo Shoots', 'Măng Khô Kho', 'Rebung Semur Gurih', 20, '80-120', ['大豆'], ['小菜', '素食可'], ['Side', 'Bamboo'], ['Món phụ', 'Măng kho'], ['Lauk', 'Rebung'], true, true, false, '爽脆入味的古早味滷筍干，配爌肉飯或肉燥飯絕配。', 'Tender savory braised bamboo shoots—classic pairing for braised pork rice.', 'Măng kho giòn thấm vị, ăn kèm cơm thịt kho hết ý.', 'Rebung semur renyah gurih, pasangan pas untuk nasi babi kecap.'],
    ['za33', '皮蛋豆腐', 'Century Egg & Chilled Tofu', 'Đậu Hũ Trứng Bắc Thảo', 'Tahu Dingin & Telur Pitan', 35, '180-240', ['大豆'], ['小菜', '蛋奶素'], ['Side', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], true, true, true, '冰涼嫩豆腐搭配皮蛋與甜鹹醬油膏，清爽開胃。', 'Chilled silky tofu topped with century egg and sweet soy glaze.', 'Đậu hũ non mát lạnh ăn kèm trứng bắc thảo và nước tương sệt.', 'Tahu sutra dingin dengan telur pitan dan kecap manis.'],
    ['za34', '骨仔肉', 'Tender Pork Bone Meat Plate', 'Đĩa Thịt Gỡ Xương Heo', 'Porsi Daging Tulang Babi', 35, '210-280', ['大豆'], ['小菜', '高蛋白'], ['Side', 'Pork'], ['Món phụ', 'Thịt heo'], ['Lauk', 'Daging'], false, true, true, '軟嫩彈牙的川燙骨仔肉佐薑絲與醬油膏，低碳高蛋白必點！', 'Tender blanched pork bone meat with ginger strips and soy glaze.', 'Thịt gỡ xương luộc mềm ăn kèm gừng sợi và nước tương, giàu đạm.', 'Daging tulang babi rebus empuk dengan jahe dan kecap, tinggi protein.'],
    ['za35', '乾粉腸', 'Blanched Pork Intestine Plate', 'Lòng Heo Luộc Chấm Tương', 'Usus Babi Rebus', 35, '200-260', ['大豆'], ['小菜'], ['Side', 'Taiwanese'], ['Món phụ', 'Lòng heo'], ['Lauk', 'Tradisional'], false, true, true, '鮮甜無腥味的川燙粉腸搭配薑絲與油膏，古早味黑白切。', 'Tender blanched pork intestine served with ginger and sweet soy paste.', 'Lòng heo luộc mềm ngọt ăn kèm gừng sợi và tương đen.', 'Usus babi rebus empuk disajikan dengan irisan jahe dan kecap manis.'],
    ['za36', '瘦肉', 'Blanched Lean Pork Slices', 'Thịt Nạc Luộc Thái Lát', 'Irisan Daging Babi Tanpa Lemak', 40, '180-240', ['大豆'], ['小菜', '高蛋白'], ['Side', 'Lean Pork'], ['Món phụ', 'Thịt nạc'], ['Lauk', 'Daging'], false, true, true, '低脂高蛋白的鮮嫩川燙瘦肉片，健身或想加肉首選。', 'Lean, tender blanched pork slices—ideal low-fat, high-protein side.', 'Thịt nạc luộc thái lát mềm ngọt, ít béo giàu đạm.', 'Irisan daging babi rebus tanpa lemak yang empuk dan tinggi protein.'],
    ['za37', '豬耳朵', 'Braised Pig Ears', 'Tai Heo Kho Giòn', 'Telinga Babi Semur Renyah', 25, '190-250', ['大豆'], ['小菜'], ['Side', 'Pig Ears'], ['Món phụ', 'Tai heo'], ['Lauk', 'Tradisional'], false, true, true, '滷得入味且帶有脆骨口感的Q彈豬耳朵，越嚼越香。', 'Savory soy-braised pig ears with a delightful crunchy cartilage texture.', 'Tai heo kho đậm đà giòn sần sật, càng nhai càng thơm.', 'Telinga babi semur kecap bertekstur kenyal renyah gurih.'],
    ['za38', '豬頭皮', 'Braised Pork Cheek', 'Thịt Đầu Heo Kho', 'Daging Pipi Babi Semur', 20, '210-280', ['大豆'], ['小菜', '銅板價'], ['Side', 'Pork'], ['Món phụ', 'Thịt heo'], ['Lauk', 'Daging'], false, true, true, '滿滿膠質、軟Q入味的傳統滷豬頭皮，只要$20。', 'Flavorful collagen-rich braised pork cheek for just $20.', 'Thịt đầu heo kho mềm dẻo giàu collagen chỉ $20.', 'Daging pipi babi semur empuk kaya kolagen hanya $20.'],
    ['za39', '乾米血', 'Blanched Rice Blood Cake', 'Bánh Nếp Huyết Chấm Tương', 'Kue Beras Darah Babi', 25, '220-280', ['大豆'], ['小菜', '台味'], ['Side', 'Rice Cake'], ['Món phụ', 'Bánh huyết'], ['Lauk', 'Tradisional'], false, false, false, '軟糯Q彈的現燙米血糕淋上醬油膏與薑絲，涮嘴小點。', 'Soft chewy rice blood cake drizzled with sweet soy glaze and ginger.', 'Bánh nếp huyết mềm dẻo rưới tương đen và gừng sợi.', 'Kue beras ketan darah babi lembut dengan kecap manis dan jahe.'],
    ['za40', '海帶', 'Braised Kelp', 'Rong Biển Kho', 'Rumput Laut Semur', 10, '30-50', ['大豆'], ['小菜', '素食可', '銅板價'], ['Side', 'Kelp'], ['Món phụ', 'Rong biển'], ['Lauk', 'Rumput Laut'], true, true, false, '只要$10！爽脆入味的經典滷海帶。', 'Only $10! Tender, savory soy-braised kelp.', 'Chỉ $10! Rong biển kho mềm đậm đà.', 'Hanya $10! Rumput laut semur gurih dan rendah kalori.'],
    ['za41', '豆干', 'Braised Dried Tofu', 'Đậu Hũ Khô Kho', 'Tahu Kering Semur', 10, '90-130', ['大豆'], ['小菜', '素食可', '銅板價'], ['Side', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], true, true, true, '只要$10的經典入味滷豆干，平價補充植物蛋白。', 'Classic savory braised dried tofu for just $10.', 'Đậu hũ khô kho đậm vị chỉ $10, giàu đạm thực vật.', 'Tahu kering semur kecap klasik hanya $10.'],
    ['za42', '豆皮絲', 'Seasoned Shredded Tofu Skin', 'Tàu Hũ Ky Sợi Trộn', 'Irisan Kulit Tahu Bumbu', 10, '100-140', ['大豆'], ['小菜', '素食可', '銅板價'], ['Side', 'Tofu Skin'], ['Món phụ', 'Tàu hũ ky'], ['Lauk', 'Kulit Tahu'], true, true, true, '只要$10的清爽滑嫩豆皮絲，配飯配麵都超值。', 'Light, tender seasoned tofu skin strips for just $10.', 'Tàu hũ ky sợi mềm ngon chỉ $10.', 'Irisan kulit tahu lembut berbumbu gurih hanya $10.'],
    ['za43', '油豆腐', 'Braised Fried Tofu', 'Đậu Hũ Chiên Kho', 'Tahu Goreng Semur', 15, '120-160', ['大豆'], ['小菜', '素食可', '銅板價'], ['Side', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], true, true, true, '吸飽鹹香滷汁的軟嫩油豆腐，只要$15。', 'Juicy soy-braised fried tofu side dish for $15.', 'Đậu hũ chiên kho thấm vị chỉ $15.', 'Tahu goreng semur kecap lembut hanya $15.'],
    ['za44', '荷包蛋', 'Pan-Fried Egg', 'Trứng Ốp La', 'Telur Mata Sapi', 15, '110-140', [], ['小菜', '蛋奶素', '銅板價'], ['Side', 'Egg'], ['Món phụ', 'Trứng'], ['Lauk', 'Telur'], true, true, true, '現煎香酥蛋白與滑嫩蛋黃的經典荷包蛋，蓋在肉燥飯上最銷魂！', 'Freshly pan-fried egg—the ultimate topping for braised pork rice.', 'Trứng ốp la chiên nóng thơm ngon, đặt lên cơm thịt kho cực đỉnh.', 'Telur mata sapi goreng hangat, pelengkap sempurna untuk nasi atau mie.'],
    ['za45', '滷蛋', 'Braised Egg', 'Trứng Kho', 'Telur Semur Kecap', 15, '80-100', ['大豆'], ['小菜', '蛋奶素', '銅板價'], ['Side', 'Egg'], ['Món phụ', 'Trứng'], ['Lauk', 'Telur'], true, true, true, '滷到入味Q彈的古早味滷蛋，只要$15。', 'Classic savory soy-braised egg for $15.', 'Trứng kho nước tương đậm đà chỉ $15.', 'Telur semur kecap gurih hanya $15.'],
    ['za46', '涼拌粉肝', 'Chilled Marinated Pork Liver', 'Gan Heo Luộc Mềm Trộn', 'Hati Babi Dingin Marinasi', 25, '150-200', ['大豆', '芝麻'], ['小菜', '高蛋白'], ['Side', 'Pork Liver'], ['Món phụ', 'Gan heo'], ['Lauk', 'Hati Babi'], false, true, true, '口感綿密如粉、完全不柴的招牌涼拌粉肝，補鐵又美味。', 'Silky, creamy chilled marinated pork liver—tender and iron-rich.', 'Gan heo luộc mềm mịn như tan trong miệng, giàu sắt và thơm ngon.', 'Hati babi dingin lembut tidak keras, kaya zat besi dan gurih.']
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh, tags_en, tags_vi, tags_id, halal: false, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

const buildRuyiVegItems = () => {
  const r_id = 'r_ruyi_veg';
  const crepeNoteZh = '每日新鮮手煎軟Q餅皮＋自製醬料（可加醬油／蕃茄醬／+起士$10），全品項蛋奶素可客製全素。';
  const crepeNoteEn = 'Fresh handmade soft crepe with house sauce (+cheese $10). Lacto-ovo veg; vegan customizable.';
  const crepeNoteVi = 'Vỏ bánh tráng tay mềm dẻo kèm sốt nhà làm (+phô mai $10). Ăn chay trứng sữa, có thể làm thuần chay.';
  const crepeNoteId = 'Kulit dadar buatan tangan lembut dengan saus racikan (+keju $10). Ramah vegetarian & bisa vegan.';

  const toastNoteZh = '內含新鮮生菜、黃瓜、蕃茄（+起士$10 / +蛋$15），蛋奶素可客製全素。';
  const toastNoteEn = 'Includes fresh lettuce, cucumber & tomato (+cheese $10 / +egg $15). Veg friendly.';
  const toastNoteVi = 'Gồm rau xà lách, dưa leo, cà chua tươi (+phô mai $10 / +trứng $15). Phù hợp người ăn chay.';
  const toastNoteId = 'Isi selada, timun & tomat segar (+keju $10 / +telur $15). Ramah vegetarian.';

  const rows = [
    // 軟Q手工蛋餅
    ['ry1', '原味招牌蛋餅', 'Signature Original Egg Crepe', 'Bánh Trứng Cuộn Nguyên Bản', 'Crepe Telur Original', 30, '280-340', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Egg Crepe'], ['Bữa sáng', 'Bánh trứng'], ['Sarapan', 'Crepe'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry2', '玉米蛋餅', 'Sweet Corn Egg Crepe', 'Bánh Trứng Cuộn Bắp Ngọt', 'Crepe Telur Jagung Manis', 35, '310-380', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Corn'], ['Bữa sáng', 'Bắp'], ['Sarapan', 'Jagung'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry3', '紅蘿蔔蛋餅', 'Carrot Egg Crepe', 'Bánh Trứng Cuộn Cà Rốt', 'Crepe Telur Wortel', 38, '300-360', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Carrot'], ['Bữa sáng', 'Cà rốt'], ['Sarapan', 'Wortel'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry4', '塔香蛋餅', 'Thai Basil Egg Crepe', 'Bánh Trứng Cuộn Lá Quế', 'Crepe Telur Kemangi', 38, '290-350', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Basil'], ['Bữa sáng', 'Lá quế'], ['Sarapan', 'Kemangi'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry5', '青椒蛋餅', 'Green Bell Pepper Egg Crepe', 'Bánh Trứng Cuộn Ớt Chuông', 'Crepe Telur Paprika Hijau', 40, '300-360', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Bell Pepper'], ['Bữa sáng', 'Ớt chuông'], ['Sarapan', 'Paprika'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry6', '起士蛋餅', 'Cheese Egg Crepe', 'Bánh Trứng Cuộn Phô Mai', 'Crepe Telur Keju', 40, '360-430', ['小麥麩質', '牛奶'], ['早午餐', '蛋餅', '起士'], ['Brunch', 'Cheese'], ['Bữa sáng', 'Phô mai'], ['Sarapan', 'Keju'], false, true, `已含香濃起士與蛋。${crepeNoteZh}`, `Includes melted cheese & egg. ${crepeNoteEn}`, `Đã gồm phô mai và trứng. ${crepeNoteVi}`, `Sudah termasuk keju & telur. ${crepeNoteId}`],
    ['ry7', '金針菇蛋餅', 'Enoki Mushroom Egg Crepe', 'Bánh Trứng Cuộn Nấm Kim Châm', 'Crepe Telur Jamur Enoki', 40, '300-360', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Enoki'], ['Bữa sáng', 'Nấm'], ['Sarapan', 'Jamur'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry8', '高麗菜蛋餅', 'Cabbage Egg Crepe', 'Bánh Trứng Cuộn Bắp Cải', 'Crepe Telur Kol Segar', 43, '310-370', ['小麥麩質'], ['早午餐', '蛋餅', '高纖'], ['Brunch', 'Cabbage'], ['Bữa sáng', 'Bắp cải'], ['Sarapan', 'Kol'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry9', '馬鈴薯蛋餅', 'Potato Egg Crepe', 'Bánh Trứng Cuộn Khoai Tây', 'Crepe Telur Kentang', 43, '350-420', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Potato'], ['Bữa sáng', 'Khoai tây'], ['Sarapan', 'Kentang'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry10', '地瓜蛋餅', 'Sweet Potato Egg Crepe', 'Bánh Trứng Cuộn Khoai Lang', 'Crepe Telur Ubi Manis', 43, '360-430', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Sweet Potato'], ['Bữa sáng', 'Khoai lang'], ['Sarapan', 'Ubi'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry11', '南瓜蛋餅', 'Pumpkin Egg Crepe', 'Bánh Trứng Cuộn Bí Đỏ', 'Crepe Telur Labu Kuning', 43, '330-400', ['小麥麩質'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Pumpkin'], ['Bữa sáng', 'Bí đỏ'], ['Sarapan', 'Labu'], false, true, crepeNoteZh, crepeNoteEn, crepeNoteVi, crepeNoteId],
    ['ry12', '總匯蛋餅', 'Deluxe Assorted Egg Crepe', 'Bánh Trứng Cuộn Thập Cẩm', 'Crepe Telur Komplit Spesial', 58, '450-540', ['小麥麩質', '牛奶'], ['早午餐', '蛋餅', '人氣'], ['Brunch', 'Deluxe'], ['Bữa sáng', 'Thập cẩm'], ['Sarapan', 'Komplit'], false, true, `已含起士與蛋，料多超滿足！${crepeNoteZh}`, `Hearty combo with cheese & egg! ${crepeNoteEn}`, `Nhân đầy đặn gồm phô mai và trứng! ${crepeNoteVi}`, `Porsi komplit dengan keju & telur! ${crepeNoteId}`],
    // 元氣吐司
    ['ry13', '玉米蛋吐司', 'Corn & Egg Toast Sandwich', 'Bánh Mì Kẹp Trứng Bắp', 'Roti Bakar Telur Jagung', 38, '340-410', ['小麥麩質'], ['早午餐', '吐司', '蛋奶素'], ['Brunch', 'Toast'], ['Bữa sáng', 'Bánh mì'], ['Sarapan', 'Roti'], false, true, `已含蛋。${toastNoteZh}`, `Includes egg. ${toastNoteEn}`, `Đã gồm trứng. ${toastNoteVi}`, `Termasuk telur. ${toastNoteId}`],
    ['ry14', '水果吐司', 'Fresh Fruit Toast Sandwich', 'Bánh Mì Kẹp Trái Cây Tươi', 'Roti Bakar Buah Segar', 38, '300-360', ['小麥麩質'], ['早午餐', '吐司', '全素可'], ['Brunch', 'Fruit Toast'], ['Bữa sáng', 'Trái cây'], ['Sarapan', 'Buah'], false, false, `清爽當季水果搭配生菜吐司。${toastNoteZh}`, `Refreshing seasonal fruit sandwich. ${toastNoteEn}`, `Bánh mì kẹp trái cây tươi thanh mát. ${toastNoteVi}`, `Roti isi buah segar dan sayuran. ${toastNoteId}`],
    ['ry15', '香煎馬鈴薯吐司', 'Pan-Fried Potato Toast', 'Bánh Mì Kẹp Khoai Tây Áp Chảo', 'Roti Bakar Kentang Panggang', 40, '360-430', ['小麥麩質'], ['早午餐', '吐司', '全素可'], ['Brunch', 'Potato'], ['Bữa sáng', 'Khoai tây'], ['Sarapan', 'Kentang'], false, false, `綿密香煎馬鈴薯片夾入元氣吐司。${toastNoteZh}`, `Golden pan-fried potato slices in veggie toast. ${toastNoteEn}`, `Khoai tây áp chảo thơm bùi kẹp bánh mì rau củ. ${toastNoteVi}`, `Irisan kentang panggang gurih dalam roti sayur. ${toastNoteId}`],
    ['ry16', '香煎地瓜吐司', 'Pan-Fried Sweet Potato Toast', 'Bánh Mì Kẹp Khoai Lang Áp Chảo', 'Roti Bakar Ubi Manis', 40, '370-440', ['小麥麩質'], ['早午餐', '吐司', '全素可'], ['Brunch', 'Sweet Potato'], ['Bữa sáng', 'Khoai lang'], ['Sarapan', 'Ubi'], false, false, `香甜鬆軟地瓜片搭配爽脆生菜。${toastNoteZh}`, `Sweet pan-fried sweet potato slices with fresh veggies. ${toastNoteEn}`, `Khoai lang áp chảo ngọt bùi kèm rau tươi. ${toastNoteVi}`, `Ubi manis panggang lembut dengan sayuran segar. ${toastNoteId}`],
    ['ry17', '歐姆起司蛋吐司', 'Omelette & Cheese Toast', 'Bánh Mì Trứng Ốp La Phô Mai', 'Roti Bakar Omelet Keju', 43, '400-480', ['小麥麩質', '牛奶'], ['早午餐', '吐司', '起司'], ['Brunch', 'Omelette'], ['Bữa sáng', 'Phô mai'], ['Sarapan', 'Omelet'], false, true, `已含起司與嫩蛋。${toastNoteZh}`, `Fluffy omelette with melted cheese. ${toastNoteEn}`, `Trứng cuộn mềm mịn kèm phô mai béo. ${toastNoteVi}`, `Omelet lembut dengan keju meleleh. ${toastNoteId}`],
    ['ry18', '南瓜蛋吐司', 'Pumpkin & Egg Toast', 'Bánh Mì Kẹp Bí Đỏ Trứng', 'Roti Bakar Labu & Telur', 50, '370-450', ['小麥麩質'], ['早午餐', '吐司', '蛋奶素'], ['Brunch', 'Pumpkin'], ['Bữa sáng', 'Bí đỏ'], ['Sarapan', 'Labu'], false, true, `綿密香甜南瓜泥搭配煎蛋。${toastNoteZh}`, `Sweet pumpkin and egg in fresh veggie toast. ${toastNoteEn}`, `Bí đỏ bùi ngọt kết hợp trứng và rau tươi. ${toastNoteVi}`, `Labu manis lembut dan telur dalam roti sayur. ${toastNoteId}`],
    ['ry19', '馬鈴薯歐姆蛋吐司', 'Potato Omelette Cheese Toast', 'Bánh Mì Khoai Tây Trứng Phô Mai', 'Roti Bakar Kentang Omelet Keju', 58, '460-550', ['小麥麩質', '牛奶'], ['早午餐', '吐司', '人氣'], ['Brunch', 'Potato Omelette'], ['Bữa sáng', 'Khoai tây'], ['Sarapan', 'Kentang'], false, true, `香煎馬鈴薯與濃郁起司歐姆蛋雙重滿足！${toastNoteZh}`, `Pan-fried potato and cheesy omelette combo. ${toastNoteEn}`, `Khoai tây áp chảo cùng trứng phô mai siêu no bụng. ${toastNoteVi}`, `Kombinasi kentang panggang dan omelet keju mantap. ${toastNoteId}`],
    ['ry20', '地瓜歐姆蛋吐司', 'Sweet Potato Omelette Toast', 'Bánh Mì Khoai Lang Trứng Phô Mai', 'Roti Bakar Ubi Omelet Keju', 58, '470-560', ['小麥麩質', '牛奶'], ['早午餐', '吐司', '人氣'], ['Brunch', 'Sweet Potato'], ['Bữa sáng', 'Khoai lang'], ['Sarapan', 'Ubi'], false, true, `香甜地瓜搭配滑嫩起司歐姆蛋。${toastNoteZh}`, `Sweet potato paired with creamy cheese omelette. ${toastNoteEn}`, `Khoai lang ngọt bùi kết hợp trứng phô mai béo ngậy. ${toastNoteVi}`, `Ubi manis dipadukan dengan omelet keju gurih. ${toastNoteId}`],
    ['ry21', '地瓜總匯吐司', 'Sweet Potato Club Sandwich', 'Bánh Mì Thập Cẩm Khoai Lang', 'Roti Club Sandwich Ubi Manis', 68, '540-640', ['小麥麩質', '牛奶'], ['早午餐', '吐司', '總匯'], ['Brunch', 'Club'], ['Bữa sáng', 'Thập cẩm'], ['Sarapan', 'Komplit'], false, true, `份量滿點！含地瓜、起司、蛋與豐富時蔬。${toastNoteZh}`, `Loaded club sandwich with sweet potato, cheese & egg. ${toastNoteEn}`, `Phần lớn đầy đặn với khoai lang, phô mai và trứng. ${toastNoteVi}`, `Club sandwich jumbo isi ubi, keju, telur & sayur. ${toastNoteId}`],
    ['ry22', '馬鈴薯總匯吐司', 'Potato Club Sandwich', 'Bánh Mì Thập Cẩm Khoai Tây', 'Roti Club Sandwich Kentang', 68, '530-630', ['小麥麩質', '牛奶'], ['早午餐', '吐司', '總匯'], ['Brunch', 'Club'], ['Bữa sáng', 'Thập cẩm'], ['Sarapan', 'Komplit'], false, true, `份量滿點！含香煎馬鈴薯、起司、蛋與豐富時蔬。${toastNoteZh}`, `Loaded club sandwich with potato, cheese & egg. ${toastNoteEn}`, `Phần lớn đầy đặn với khoai tây, phô mai và trứng. ${toastNoteVi}`, `Club sandwich jumbo isi kentang, keju, telur & sayur. ${toastNoteId}`],
    // 活力單點
    ['ry23', '花生吐司', 'Peanut Butter Toast', 'Bánh Mì Nướng Bơ Đậu Phộng', 'Roti Panggang Selai Kacang', 20, '260-320', ['小麥麩質', '花生'], ['早午餐', '單點', '銅板價'], ['Toast', 'Peanut'], ['Bánh mì', 'Đậu phộng'], ['Roti', 'Kacang'], false, false, '只要$20的香濃顆粒花生厚抹吐司。', 'Creamy peanut butter spread on warm toast for $20.', 'Bánh mì nướng phết bơ đậu phộng thơm béo chỉ $20.', 'Roti panggang hangat dengan selai kacang gurih hanya $20.'],
    ['ry24', '巧克力吐司', 'Chocolate Spread Toast', 'Bánh Mì Nướng Sô-cô-la', 'Roti Panggang Cokelat', 20, '260-320', ['小麥麩質', '牛奶'], ['早午餐', '單點', '銅板價'], ['Toast', 'Chocolate'], ['Bánh mì', 'Sô-cô-la'], ['Roti', 'Cokelat'], false, false, '香甜濃郁的經典巧克力吐司。', 'Classic sweet chocolate spread on warm toasted bread.', 'Bánh mì nướng sô-cô-la ngọt ngào quen thuộc.', 'Roti panggang hangat dengan olesan cokelat manis.'],
    ['ry25', '芝麻吐司', 'Black Sesame Toast', 'Bánh Mì Nướng Mè Đen', 'Roti Panggang Wijen Hitam', 25, '270-330', ['小麥麩質', '芝麻'], ['早午餐', '單點', '銅板價'], ['Toast', 'Sesame'], ['Bánh mì', 'Mè đen'], ['Roti', 'Wijen'], false, false, '濃醇黑芝麻抹醬烤吐司，香氣迷人又養生。', 'Fragrant roasted black sesame spread on crispy toast.', 'Bánh mì nướng phết sốt mè đen rang thơm bùi bổ dưỡng.', 'Roti panggang renyah dengan selai wijen hitam harum.'],
    ['ry26', '香煎馬鈴薯片', 'Pan-Fried Potato Slices', 'Khoai Tây Áp Chảo', 'Kentang Panggang Iris', 40, '220-280', [], ['早午餐', '單點', '無麩質'], ['Side', 'Potato'], ['Món phụ', 'Khoai tây'], ['Camilan', 'Kentang'], false, false, '現煎外微酥內鬆軟的新鮮馬鈴薯片，全素無麩質。', 'Freshly pan-fried golden potato slices—vegan & gluten-free.', 'Khoai tây cắt lát áp chảo vàng thơm, thuần chay không gluten.', 'Irisan kentang panggang keemasan, vegan dan bebas gluten.'],
    ['ry27', '香煎地瓜片', 'Pan-Fried Sweet Potato Slices', 'Khoai Lang Áp Chảo', 'Ubi Manis Panggang Iris', 40, '240-300', [], ['早午餐', '單點', '無麩質'], ['Side', 'Sweet Potato'], ['Món phụ', 'Khoai lang'], ['Camilan', 'Ubi'], false, false, '自然甘甜的現煎地瓜片，全素健康好選擇。', 'Naturally sweet pan-fried sweet potato slices—vegan & gluten-free.', 'Khoai lang cắt lát áp chảo ngọt tự nhiên, lành mạnh.', 'Irisan ubi manis panggang alami, sehat dan bebas gluten.'],
    ['ry28', '厚蛋歐姆', 'Thick Cheesy Omelette', 'Trứng Cuộn Dày Phô Mai', 'Omelet Telur Tebal Keju', 40, '260-320', ['牛奶'], ['早午餐', '單點', '低碳高蛋白'], ['Omelette', 'Low-carb'], ['Trứng cuộn', 'Giàu đạm'], ['Omelet', 'Tinggi Protein'], true, true, '軟嫩多汁厚蛋捲入濃郁起司，健身低碳高蛋白首選！', 'Fluffy thick omelette with melted cheese—low-carb & high-protein.', 'Trứng cuộn dày mềm mịn nhân phô mai, ít tinh bột giàu đạm.', 'Omelet tebal lembut isi keju meleleh, rendah karbo dan tinggi protein.'],
    // 活力飲品
    ['ry29', '非基改豆漿', 'Non-GMO Soy Milk', 'Sữa Đậu Nành Không Biến Đổi Gen', 'Susu Kedelai Non-GMO', 20, '110-150', ['大豆'], ['飲品', '早午餐', '高蛋白'], ['Drink', 'Soy Milk'], ['Đồ uống', 'Sữa đậu nành'], ['Minuman', 'Susu Kedelai'], true, true, '香濃順口的非基改手作豆漿，只要$20。', 'Freshly brewed non-GMO soy milk for just $20.', 'Sữa đậu nành nguyên chất không biến đổi gen chỉ $20.', 'Susu kedelai segar Non-GMO hanya $20.'],
    ['ry30', '高山紅茶', 'High Mountain Black Tea', 'Hồng Trà Núi Cao', 'Teh Hitam Pegunungan', 20, '50-80', [], ['飲品', '早午餐', '銅板價'], ['Drink', 'Black Tea'], ['Đồ uống', 'Hồng trà'], ['Minuman', 'Teh Hitam'], true, false, '甘甜不澀口的現泡古早味高山紅茶。', 'Smooth, refreshing high-mountain Taiwanese black tea.', 'Hồng trà núi cao pha tươi thanh ngọt không chát.', 'Teh hitam pegunungan segar yang lembut dan nikmat.'],
    ['ry31', '豆漿紅茶', 'Soy Milk Black Tea', 'Hồng Trà Sữa Đậu Nành', 'Teh Hitam Susu Kedelai', 20, '100-140', ['大豆'], ['飲品', '早午餐', '人氣'], ['Drink', 'Soy Tea'], ['Đồ uống', 'Trà đậu nành'], ['Minuman', 'Teh Kedelai'], true, false, '非基改豆漿與高山紅茶黃金比例調配，清爽無乳糖負擔。', 'Classic blend of non-GMO soy milk and black tea—dairy-free delight.', 'Sự kết hợp hoàn hảo giữa sữa đậu nành và hồng trà, không chứa sữa bò.', 'Perpaduan klasik susu kedelai Non-GMO dan teh hitam, bebas susu sapi.'],
    ['ry32', '芝麻豆漿', 'Black Sesame Soy Milk', 'Sữa Đậu Nành Mè Đen', 'Susu Kedelai Wijen Hitam', 25, '160-210', ['大豆', '芝麻'], ['飲品', '早午餐', '養生'], ['Drink', 'Sesame Soy'], ['Đồ uống', 'Mè đen'], ['Minuman', 'Wijen'], true, true, '香醇黑芝麻融入非基改豆漿，營養滿分。', 'Nutty roasted black sesame blended into creamy non-GMO soy milk.', 'Sữa đậu nành hòa quyện mè đen rang thơm bùi bổ dưỡng.', 'Susu kedelai gurih dipadukan dengan wijen hitam panggang bergizi.']
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh, tags_en, tags_vi, tags_id, halal: true, veg: true, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

const build50LanItems = () => {
  const r_id = 'r_50lan';
  const rows = [
    // 找好茶
    ['fl1', '茉莉綠茶', 'Jasmine Green Tea', 'Trà Xanh Hoa Nhài', 'Teh Hijau Melati', 25, 30, '0-120', [], ['茶飲', '找好茶'], ['Pure Tea', 'Green Tea'], ['Trà nguyên chất', 'Trà xanh'], ['Teh Murni', 'Teh Hijau'], true],
    ['fl2', '阿薩姆紅茶', 'Assam Black Tea', 'Hồng Trà Assam', 'Teh Hitam Assam', 25, 30, '0-120', [], ['茶飲', '找好茶'], ['Pure Tea', 'Black Tea'], ['Trà nguyên chất', 'Hồng trà'], ['Teh Murni', 'Teh Hitam'], true],
    ['fl3', '四季春青茶', 'Four Seasons Oolong Tea', 'Trà Xuân Tứ Quý', 'Teh Oolong Four Seasons', 25, 30, '0-120', [], ['茶飲', '找好茶'], ['Pure Tea', 'Oolong'], ['Trà nguyên chất', 'Trà xanh'], ['Teh Murni', 'Oolong'], true],
    ['fl4', '黃金烏龍', 'Golden Oolong Tea', 'Trà Ô Long Vàng', 'Teh Oolong Emas', 25, 30, '0-120', [], ['茶飲', '找好茶'], ['Pure Tea', 'Oolong'], ['Trà nguyên chất', 'Ô long'], ['Teh Murni', 'Oolong'], true],
    ['fl5', '1號（四季春珍波椰）', 'No.1 Four Seasons Tea (Pearls, Boba & Coconut Jelly)', 'Trà Số 1 (Trân Châu, Boba & Thạch Dừa)', 'Teh No.1 (Boba, Mutiara & Nata de Coco)', 35, 45, '240-360', [], ['茶飲', '招牌', '咀嚼系'], ['Signature', 'Toppings'], ['Đặc trưng', 'Topping'], ['Andalan', 'Topping'], false],
    ['fl6', '波霸綠／紅', 'Boba Green / Black Tea', 'Trà Xanh / Hồng Trà Trân Châu Đen', 'Teh Hijau / Hitam Boba', 35, 45, '220-340', [], ['茶飲', '咀嚼系'], ['Tea', 'Boba'], ['Trà', 'Trân châu'], ['Teh', 'Boba'], false],
    ['fl7', '微檸檬紅／青', 'Light Lemon Black / Oolong Tea', 'Hồng Trà / Trà Xuân Chanh Nhẹ', 'Teh Hitam / Oolong Lemon Ringan', 35, 45, '90-160', [], ['茶飲', '果茶'], ['Tea', 'Lemon'], ['Trà chanh', 'Thanh mát'], ['Teh Lemon', 'Segar'], false],
    ['fl8', '檸檬綠／青', 'Fresh Lemon Green / Oolong Tea', 'Trà Xanh / Trà Xuân Chanh Tươi', 'Teh Hijau / Oolong Lemon Segar', 40, 55, '130-210', [], ['茶飲', '果茶'], ['Tea', 'Lemon'], ['Trà chanh', 'Chua ngọt'], ['Teh Lemon', 'Segar'], false],
    ['fl9', '梅の綠', 'Plum Green Tea', 'Trà Xanh Xí Muội', 'Teh Hijau Plum', 40, 55, '120-200', [], ['茶飲', '果茶'], ['Tea', 'Plum'], ['Trà xanh', 'Xí muội'], ['Teh', 'Plum'], false],
    ['fl10', '8冰綠', 'Kumquat Plum Green Tea (8-Ice Green)', 'Trà Xanh Tắc Xí Muội (8 Băng)', 'Teh Hijau Jeruk Kalamansi Plum', 40, 55, '150-240', [], ['茶飲', '招牌'], ['Tea', 'Kumquat'], ['Trà tắc', 'Đặc trưng'], ['Teh', 'Segar'], false],
    ['fl11', '多多綠', 'Yakult Green Tea', 'Trà Xanh Yakult', 'Teh Hijau Yakult', 40, 55, '220-320', ['牛奶'], ['茶飲', '多多'], ['Tea', 'Yakult'], ['Trà xanh', 'Yakult'], ['Teh', 'Yakult'], false],
    ['fl12', '旺來紅', 'Pineapple Black Tea', 'Hồng Trà Dứa', 'Teh Hitam Nanas', 40, 55, '150-230', [], ['茶飲', '果茶'], ['Tea', 'Pineapple'], ['Hồng trà', 'Dứa'], ['Teh', 'Nanas'], false],
    ['fl13', '柚子紅', 'Citron Yuzu Black Tea', 'Hồng Trà Bưởi Mật Ong', 'Teh Hitam Yuzu', 40, 55, '140-220', [], ['茶飲', '果茶'], ['Tea', 'Yuzu'], ['Hồng trà', 'Bưởi'], ['Teh', 'Yuzu'], false],
    ['fl14', '鮮柚綠（季節限定）', 'Fresh Grapefruit Green Tea (Seasonal)', 'Trà Xanh Bưởi Hồng Tươi (Theo mùa)', 'Teh Hijau Grapefruit Segar (Musiman)', 50, 65, '140-220', [], ['茶飲', '果茶', '季節限定'], ['Seasonal', 'Grapefruit'], ['Theo mùa', 'Bưởi hồng'], ['Musiman', 'Segar'], false],
    // 找奶茶（奶精）
    ['fl15', '奶茶／奶綠', 'Classic Milk Tea / Green Milk Tea', 'Trà Sữa Truyền Thống / Trà Xanh Sữa', 'Teh Susu Klasik / Teh Hijau Susu', 40, 55, '320-460', ['牛奶'], ['奶茶', '找奶茶'], ['Milk Tea'], ['Trà sữa'], ['Teh Susu'], false],
    ['fl16', '烏龍奶', 'Oolong Milk Tea', 'Trà Sữa Ô Long', 'Teh Susu Oolong', 40, 55, '320-460', ['牛奶'], ['奶茶', '找奶茶'], ['Milk Tea', 'Oolong'], ['Trà sữa', 'Ô long'], ['Teh Susu', 'Oolong'], false],
    ['fl17', '珍珠奶茶', 'Small Pearl Milk Tea', 'Trà Sữa Trân Châu Nhỏ', 'Teh Susu Mutiara Kecil', 40, 55, '420-560', ['牛奶'], ['奶茶', '咀嚼系'], ['Milk Tea', 'Pearls'], ['Trà sữa', 'Trân châu'], ['Teh Susu', 'Boba'], false],
    ['fl18', '波霸奶茶', 'Boba Milk Tea', 'Trà Sữa Trân Châu Đen Lớn', 'Teh Susu Boba Klasik', 40, 55, '440-580', ['牛奶'], ['奶茶', '招牌'], ['Milk Tea', 'Boba'], ['Trà sữa', 'Boba'], ['Teh Susu', 'Boba'], false],
    ['fl19', '燕麥奶茶', 'Oat Milk Tea', 'Trà Sữa Yến Mạch', 'Teh Susu Oat', 40, 55, '400-520', ['牛奶', '小麥麩質'], ['奶茶', '咀嚼系'], ['Milk Tea', 'Oats'], ['Trà sữa', 'Yến mạch'], ['Teh Susu', 'Oat'], false],
    ['fl20', '椰果奶茶', 'Coconut Jelly Milk Tea', 'Trà Sữa Thạch Dừa', 'Teh Susu Nata de Coco', 40, 55, '380-500', ['牛奶'], ['奶茶', '咀嚼系'], ['Milk Tea', 'Coconut Jelly'], ['Trà sữa', 'Thạch dừa'], ['Teh Susu', 'Nata'], false],
    ['fl21', '阿華田', 'Ovaltine Chocolate Malt', 'Sữa Mạch Nha Sô-cô-la Ovaltine', 'Ovaltine Cokelat Malt', 45, 60, '380-500', ['牛奶', '小麥麩質'], ['奶茶', '巧克力'], ['Ovaltine', 'Chocolate'], ['Ovaltine', 'Sô-cô-la'], ['Ovaltine', 'Cokelat'], false],
    // 找拿鐵（鮮奶）
    ['fl22', '紅茶拿鐵', 'Black Tea Latte (Fresh Milk)', 'Hồng Trà Sữa Tươi Latte', 'Black Tea Latte (Susu Segar)', 50, 65, '240-340', ['牛奶'], ['鮮奶', '找拿鐵'], ['Tea Latte', 'Fresh Milk'], ['Trà sữa tươi'], ['Teh Susu Segar'], false],
    ['fl23', '珍珠紅茶拿鐵', 'Pearl Black Tea Latte', 'Hồng Trà Sữa Tươi Trân Châu Nhỏ', 'Black Tea Latte Mutiara', 50, 65, '350-470', ['牛奶'], ['鮮奶', '咀嚼系'], ['Tea Latte', 'Pearls'], ['Trà sữa tươi', 'Trân châu'], ['Teh Susu Segar', 'Boba'], false],
    ['fl24', '波霸紅茶拿鐵', 'Boba Black Tea Latte', 'Hồng Trà Sữa Tươi Trân Châu Đen', 'Black Tea Latte Boba', 50, 65, '360-490', ['牛奶'], ['鮮奶', '招牌'], ['Tea Latte', 'Boba'], ['Trà sữa tươi', 'Boba'], ['Teh Susu Segar', 'Boba'], false],
    ['fl25', '燕麥紅茶拿鐵', 'Oat Black Tea Latte', 'Hồng Trà Sữa Tươi Yến Mạch', 'Black Tea Latte Oat', 50, 65, '330-450', ['牛奶', '小麥麩質'], ['鮮奶', '咀嚼系'], ['Tea Latte', 'Oats'], ['Trà sữa tươi', 'Yến mạch'], ['Teh Susu Segar', 'Oat'], false],
    ['fl26', '椰果紅茶拿鐵', 'Coconut Jelly Black Tea Latte', 'Hồng Trà Sữa Tươi Thạch Dừa', 'Black Tea Latte Nata de Coco', 50, 65, '310-420', ['牛奶'], ['鮮奶', '咀嚼系'], ['Tea Latte', 'Coconut Jelly'], ['Trà sữa tươi', 'Thạch dừa'], ['Teh Susu Segar', 'Nata'], false],
    ['fl27', '阿華田拿鐵', 'Ovaltine Fresh Milk Latte', 'Ovaltine Sữa Tươi Latte', 'Ovaltine Latte Susu Segar', 55, 75, '350-480', ['牛奶', '小麥麩質'], ['鮮奶', '巧克力'], ['Ovaltine', 'Fresh Milk'], ['Ovaltine', 'Sữa tươi'], ['Ovaltine', 'Susu Segar'], false],
    // 找新鮮（無咖啡因）
    ['fl28', '8冰茶（無咖啡因）', 'Kumquat Plum Juice (Caffeine-Free)', 'Trà Tắc Xí Muội (Không Caffeine)', 'Minuman Kalamansi Plum (Bebas Kafein)', 40, 55, '160-240', [], ['果汁', '無咖啡因'], ['Caffeine-Free', 'Kumquat'], ['Không caffeine', 'Tắc'], ['Bebas Kafein', 'Segar'], false],
    ['fl29', '柚子茶（無咖啡因）', 'Honey Yuzu Citron Tea (Caffeine-Free)', 'Trà Bưởi Mật Ong (Không Caffeine)', 'Teh Yuzu Madu (Bebas Kafein)', 40, 55, '150-230', [], ['果汁', '無咖啡因'], ['Caffeine-Free', 'Yuzu'], ['Không caffeine', 'Bưởi'], ['Bebas Kafein', 'Yuzu'], false],
    ['fl30', '檸檬汁（無咖啡因）', 'Fresh Lemon Juice', 'Nước Chanh Tươi', 'Jus Lemon Segar', 50, 65, '140-210', [], ['果汁', '無咖啡因'], ['Juice', 'Lemon'], ['Nước ép', 'Chanh'], ['Jus', 'Lemon'], false],
    ['fl31', '葡萄柚汁（季節限定）', 'Fresh Grapefruit Juice (Seasonal)', 'Nước Ép Bưởi Hồng Tươi', 'Jus Grapefruit Segar (Musiman)', 50, 65, '150-220', [], ['果汁', '無咖啡因', '季節限定'], ['Juice', 'Grapefruit'], ['Nước ép', 'Bưởi hồng'], ['Jus', 'Musiman'], false],
    ['fl32', '金桔檸檬（無咖啡因）', 'Kumquat Lemon Juice', 'Nước Tắc Chanh Tươi', 'Jus Kalamansi Lemon', 50, 65, '150-220', [], ['果汁', '無咖啡因'], ['Juice', 'Kumquat'], ['Nước ép', 'Tắc chanh'], ['Jus', 'Segar'], false],
    ['fl33', '檸檬梅汁（無咖啡因）', 'Lemon Plum Juice', 'Nước Chanh Xí Muội', 'Jus Lemon Plum', 50, 65, '160-230', [], ['果汁', '無咖啡因'], ['Juice', 'Plum'], ['Nước ép', 'Chanh xí muội'], ['Jus', 'Plum'], false],
    ['fl34', '檸檬多多（無咖啡因）', 'Lemon Yakult', 'Chanh Tươi Yakult', 'Lemon Yakult Segar', 55, 75, '240-340', ['牛奶'], ['多多', '無咖啡因'], ['Yakult', 'Lemon'], ['Yakult', 'Chanh'], ['Yakult', 'Lemon'], false],
    ['fl35', '葡萄柚多多（季節限定）', 'Grapefruit Yakult (Seasonal)', 'Bưởi Hồng Yakult (Theo mùa)', 'Grapefruit Yakult (Musiman)', 55, 75, '250-350', ['牛奶'], ['多多', '無咖啡因', '季節限定'], ['Yakult', 'Grapefruit'], ['Yakult', 'Bưởi hồng'], ['Yakult', 'Musiman'], false],
    // 找冰淇淋
    ['fl36', '冰淇淋紅茶', 'Vanilla Ice Cream Black Tea', 'Hồng Trà Kem Vani', 'Teh Hitam Es Krim Vanila', 40, 55, '280-390', ['牛奶'], ['茶飲', '冰淇淋', '招牌'], ['Ice Cream', 'Black Tea'], ['Kem vani', 'Hồng trà'], ['Es Krim', 'Teh'], false],
    ['fl37', '芒果青', 'Mango Four Seasons Tea', 'Trà Xuân Xoài', 'Teh Oolong Mangga', 40, 55, '180-260', [], ['茶飲', '果茶'], ['Mango', 'Tea'], ['Trà xoài'], ['Teh Mangga'], false],
    ['fl38', '荔枝烏龍', 'Lychee Oolong Tea', 'Trà Ô Long Vải', 'Teh Oolong Leci', 40, 55, '170-250', [], ['茶飲', '果茶'], ['Lychee', 'Oolong'], ['Trà vải', 'Ô long'], ['Teh Leci', 'Oolong'], false],
    ['fl39', '冰淇淋奶茶', 'Ice Cream Milk Tea', 'Trà Sữa Kem Vani', 'Teh Susu Es Krim', 50, 65, '450-580', ['牛奶'], ['奶茶', '冰淇淋'], ['Ice Cream', 'Milk Tea'], ['Kem vani', 'Trà sữa'], ['Es Krim', 'Teh Susu'], false],
    ['fl40', '冰淇淋紅茶拿鐵', 'Ice Cream Black Tea Latte', 'Hồng Trà Sữa Tươi Kem Vani', 'Black Tea Latte Es Krim', 55, 75, '380-500', ['牛奶'], ['鮮奶', '冰淇淋'], ['Ice Cream', 'Tea Latte'], ['Kem vani', 'Sữa tươi'], ['Es Krim', 'Latte'], false]
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, mPrice, lPrice, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, low_carb]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price: mPrice, takeout: true, open_now: true, cal, allergens,
    tags_zh, tags_en, tags_vi, tags_id, halal: true, veg: true, low_carb, high_protein: false,
    desc_zh: `M $${mPrice} / L $${lPrice}。50嵐經典現調手搖飲，甜度冰塊皆可客製（來店買五送一）。`,
    desc_en: `M $${mPrice} / L $${lPrice}. Classic 50 Lan freshly shaken drink with customizable sugar & ice.`,
    desc_vi: `Cỡ M $${mPrice} / L $${lPrice}. Đồ uống pha chế tươi từ 50 Lan, tùy chỉnh đường đá theo ý thích.`,
    desc_id: `M $${mPrice} / L $${lPrice}. Minuman segar khas 50 Lan dengan pilihan gula & es sesuai selera.`
  }));
};

const buildCowMamaItems = () => {
  const r_id = 'r_cow_mama';
  const rows = [
    // 茶飲系列
    ['cm1', '阿薩姆紅茶', 'Assam Black Tea', 'Hồng Trà Assam', 'Teh Hitam Assam', 20, '0-100', [], '茶飲系列', true],
    ['cm2', '咖啡紅茶', 'Traditional Coffee-Aroma Black Tea', 'Hồng Trà Hương Cà Phê', 'Teh Hitam Aroma Kopi', 20, '20-120', [], '茶飲系列', true],
    ['cm3', '茉香綠茶', 'Jasmine Green Tea', 'Trà Xanh Hoa Nhài', 'Teh Hijau Melati', 20, '0-100', [], '茶飲系列', true],
    ['cm4', '高山青茶', 'High Mountain Green Oolong', 'Trà Xanh Núi Cao', 'Teh Oolong Pegunungan', 20, '0-100', [], '茶飲系列', true],
    ['cm5', '決明子麥茶', 'Roasted Cassia Barley Tea', 'Trà Lúa Mạch Thảo Quyết Minh', 'Teh Jelai Panggang', 20, '0-80', ['小麥麩質'], '茶飲系列', true],
    ['cm6', '碳焙烏龍茶', 'Charcoal Roasted Oolong Tea', 'Trà Ô Long Rang Than', 'Teh Oolong Panggang Arang', 20, '0-100', [], '茶飲系列', true],
    ['cm7', '碳焙烏龍綠', 'Roasted Oolong Green Tea', 'Trà Xanh Ô Long Rang', 'Teh Hijau Oolong Panggang', 20, '0-100', [], '茶飲系列', true],
    ['cm8', '桂花釀綠茶', 'Osmanthus Honey Green Tea', 'Trà Xanh Mật Hoa Quế', 'Teh Hijau Madu Osmanthus', 20, '80-150', [], '茶飲系列', false],
    ['cm9', '桂花釀紅茶', 'Osmanthus Honey Black Tea', 'Hồng Trà Mật Hoa Quế', 'Teh Hitam Madu Osmanthus', 20, '80-150', [], '茶飲系列', false],
    ['cm10', '桂花青茶', 'Osmanthus Oolong Tea', 'Trà Xuân Hoa Quế', 'Teh Oolong Osmanthus', 20, '80-150', [], '茶飲系列', false],
    ['cm11', '桂花烏龍青', 'Osmanthus Green Oolong', 'Trà Ô Long Xanh Hoa Quế', 'Teh Oolong Hijau Osmanthus', 20, '80-150', [], '茶飲系列', false],
    ['cm12', '碳焙烏龍麥', 'Roasted Oolong Barley Tea', 'Trà Ô Long Lúa Mạch', 'Teh Oolong Jelai', 20, '0-100', ['小麥麩質'], '茶飲系列', true],
    ['cm13', '麥香紅茶', 'Barley Black Tea', 'Hồng Trà Lúa Mạch', 'Teh Hitam Jelai', 20, '20-110', ['小麥麩質'], '茶飲系列', true],
    ['cm14', '麥香綠茶', 'Barley Green Tea', 'Trà Xanh Lúa Mạch', 'Teh Hijau Jelai', 20, '20-110', ['小麥麩質'], '茶飲系列', true],
    ['cm15', '話梅綠茶', 'Salted Plum Green Tea', 'Trà Xanh Xí Muội', 'Teh Hijau Plum Asin', 25, '100-170', [], '茶飲系列', false],
    ['cm16', '話梅青茶', 'Salted Plum Oolong Tea', 'Trà Xuân Xí Muội', 'Teh Oolong Plum Asin', 25, '100-170', [], '茶飲系列', false],
    ['cm17', '百香紅／綠', 'Passion Fruit Black / Green Tea', 'Trà Chanh Dây (Hồng/Xanh)', 'Teh Markisa (Hitam/Hijau)', 25, '130-200', [], '茶飲系列', false],
    ['cm18', '珍珠紅／綠', 'Pearl Black / Green Tea', 'Trà Trân Châu (Hồng/Xanh)', 'Teh Boba (Hitam/Hijau)', 25, '220-310', [], '茶飲系列', false],
    ['cm19', '桑葚紅／綠', 'Mulberry Black / Green Tea', 'Trà Dâu Tằm (Hồng/Xanh)', 'Teh Murbei (Hitam/Hijau)', 25, '120-190', [], '茶飲系列', false],
    ['cm20', '蜂蜜紅／綠', 'Honey Black / Green Tea', 'Trà Mật Ong (Hồng/Xanh)', 'Teh Madu (Hitam/Hijau)', 30, '110-180', [], '茶飲系列', false],
    // 奶茶系列
    ['cm21', '泡沫奶茶', 'Classic Shaken Milk Tea', 'Trà Sữa Truyền Thống', 'Teh Susu Kocok Klasik', 30, '300-420', ['牛奶'], '奶茶系列', false],
    ['cm22', '咖啡紅奶茶', 'Coffee-Aroma Milk Tea', 'Trà Sữa Hồng Trà Cà Phê', 'Teh Susu Aroma Kopi', 30, '310-430', ['牛奶'], '奶茶系列', false],
    ['cm23', '茉香奶綠', 'Jasmine Green Milk Tea', 'Trà Xanh Sữa Hoa Nhài', 'Teh Hijau Susu Melati', 30, '300-420', ['牛奶'], '奶茶系列', false],
    ['cm24', '碳焙烏龍奶', 'Charcoal Roasted Oolong Milk Tea', 'Trà Sữa Ô Long Rang Than', 'Teh Susu Oolong Panggang', 30, '300-420', ['牛奶'], '奶茶系列', false],
    ['cm25', '高山青奶', 'High Mountain Green Milk Tea', 'Trà Sữa Núi Cao', 'Teh Susu Pegunungan', 30, '300-420', ['牛奶'], '奶茶系列', false],
    ['cm26', '桂花奶茶', 'Osmanthus Milk Tea', 'Trà Sữa Hoa Quế', 'Teh Susu Osmanthus', 30, '320-430', ['牛奶'], '奶茶系列', false],
    ['cm27', '麥香奶茶', 'Barley Milk Tea', 'Trà Sữa Lúa Mạch', 'Teh Susu Jelai', 30, '310-420', ['牛奶', '小麥麩質'], '奶茶系列', false],
    ['cm28', '冬瓜奶茶', 'Winter Melon Milk Tea', 'Trà Sữa Bí Đao', 'Teh Susu Kundur', 35, '330-450', ['牛奶'], '奶茶系列', false],
    ['cm29', '珍珠奶茶', 'Boba Milk Tea', 'Trà Sữa Trân Châu', 'Teh Susu Boba', 35, '400-520', ['牛奶'], '奶茶系列', false],
    ['cm30', '小珍珠奶茶', 'Mini Pearl Milk Tea', 'Trà Sữa Trân Châu Nhỏ', 'Teh Susu Mutiara Kecil', 35, '400-520', ['牛奶'], '奶茶系列', false],
    ['cm31', '雙珠奶茶', 'Double Pearl Milk Tea', 'Trà Sữa Trân Châu Đôi', 'Teh Susu Boba Ganda', 35, '420-540', ['牛奶'], '奶茶系列', false],
    ['cm32', 'QQ奶茶', 'QQ Milk Tea (Pearls & Coconut Jelly)', 'Trà Sữa QQ (Trân Châu & Thạch Dừa)', 'Teh Susu QQ (Boba & Nata)', 35, '410-530', ['牛奶'], '奶茶系列', false],
    ['cm33', '特製三寶奶', 'Special 3-Topping Milk Tea', 'Trà Sữa Tam Bảo Đặc Biệt', 'Teh Susu 3 Topping Spesial', 35, '440-560', ['牛奶'], '奶茶系列', false],
    ['cm34', '焦糖奶茶', 'Caramel Milk Tea', 'Trà Sữa Caramel', 'Teh Susu Karamel', 35, '350-460', ['牛奶'], '奶茶系列', false],
    ['cm35', '統一布丁奶', 'Uni-Pudding Milk Tea', 'Trà Sữa Bánh Pudding', 'Teh Susu Puding Klasik', 40, '420-540', ['牛奶'], '奶茶系列', false],
    ['cm36', '魔力咖啡凍奶', 'Coffee Jelly Milk Tea', 'Trà Sữa Thạch Cà Phê', 'Teh Susu Jeli Kopi', 40, '360-480', ['牛奶'], '奶茶系列', false],
    ['cm37', '阿華田', 'Ovaltine Malt Drink', 'Ovaltine Mạch Nha Sô-cô-la', 'Ovaltine Cokelat Malt', 40, '360-470', ['牛奶', '小麥麩質'], '奶茶系列', false],
    ['cm38', '巧克力奶茶', 'Chocolate Milk Tea', 'Trà Sữa Sô-cô-la', 'Teh Susu Cokelat', 40, '380-490', ['牛奶'], '奶茶系列', false],
    ['cm39', '紅豆奶茶', 'Red Bean Milk Tea', 'Trà Sữa Đậu Đỏ', 'Teh Susu Kacang Merah', 40, '400-520', ['牛奶'], '奶茶系列', false],
    ['cm40', '抹茶奶綠', 'Matcha Green Milk Tea', 'Trà Sữa Matcha', 'Teh Susu Matcha', 45, '360-470', ['牛奶'], '奶茶系列', false],
    // 鮮奶系列
    ['cm41', '鮮奶紅茶', 'Fresh Milk Black Tea', 'Hồng Trà Sữa Tươi', 'Teh Hitam Susu Segar', 40, '220-320', ['牛奶'], '鮮奶系列', false],
    ['cm42', '鮮奶綠茶', 'Fresh Milk Green Tea', 'Trà Xanh Sữa Tươi', 'Teh Hijau Susu Segar', 40, '220-320', ['牛奶'], '鮮奶系列', false],
    ['cm43', '鮮奶烏龍', 'Fresh Milk Oolong', 'Ô Long Sữa Tươi', 'Oolong Susu Segar', 40, '220-320', ['牛奶'], '鮮奶系列', false],
    ['cm44', '鮮奶青茶', 'Fresh Milk Green Oolong', 'Trà Xuân Sữa Tươi', 'Teh Oolong Hijau Susu Segar', 40, '220-320', ['牛奶'], '鮮奶系列', false],
    ['cm45', '鮮奶麥茶', 'Fresh Milk Barley Tea', 'Trà Lúa Mạch Sữa Tươi', 'Teh Jelai Susu Segar', 40, '220-320', ['牛奶', '小麥麩質'], '鮮奶系列', false],
    ['cm46', '咖啡紅鮮奶', 'Coffee-Aroma Black Tea Fresh Milk', 'Hồng Trà Cà Phê Sữa Tươi', 'Teh Aroma Kopi Susu Segar', 40, '230-330', ['牛奶'], '鮮奶系列', false],
    ['cm47', '桂花鮮奶', 'Osmanthus Fresh Milk', 'Sữa Tươi Hoa Quế', 'Susu Segar Osmanthus', 40, '250-350', ['牛奶'], '鮮奶系列', false],
    ['cm48', '蜂蜜鮮奶', 'Honey Fresh Milk', 'Sữa Tươi Mật Ong', 'Susu Segar Madu', 40, '260-360', ['牛奶'], '鮮奶系列', false],
    ['cm49', '焦糖鮮奶', 'Caramel Fresh Milk', 'Sữa Tươi Caramel', 'Susu Segar Karamel', 40, '270-370', ['牛奶'], '鮮奶系列', false],
    ['cm50', '仙草凍鮮奶茶', 'Grass Jelly Fresh Milk Tea', 'Trà Sữa Tươi Sương Sáo', 'Teh Susu Segar Cincau', 45, '280-380', ['牛奶'], '鮮奶系列', false],
    ['cm51', '咖啡鮮奶', 'Fresh Milk Coffee Latte', 'Cà Phê Sữa Tươi', 'Kopi Susu Segar', 45, '230-320', ['牛奶'], '鮮奶系列', false],
    ['cm52', '冬瓜鮮奶', 'Winter Melon Fresh Milk', 'Bí Đao Sữa Tươi', 'Kundur Susu Segar', 45, '260-360', ['牛奶'], '鮮奶系列', false],
    ['cm53', '薏仁鮮奶', 'Job’s Tears Fresh Milk', 'Sữa Tươi Ý Dĩ', 'Susu Segar Jali-Jali', 45, '290-390', ['牛奶'], '鮮奶系列', false],
    ['cm54', '阿華田鮮奶', 'Ovaltine Fresh Milk', 'Ovaltine Sữa Tươi', 'Ovaltine Susu Segar', 50, '340-450', ['牛奶', '小麥麩質'], '鮮奶系列', false],
    ['cm55', '巧克力鮮奶', 'Chocolate Fresh Milk', 'Sữa Tươi Sô-cô-la', 'Cokelat Susu Segar', 50, '340-450', ['牛奶'], '鮮奶系列', false],
    ['cm56', '紅豆鮮奶', 'Red Bean Fresh Milk', 'Sữa Tươi Đậu Đỏ', 'Kacang Merah Susu Segar', 55, '360-470', ['牛奶'], '鮮奶系列', false],
    ['cm57', '抹茶鮮奶', 'Matcha Fresh Milk', 'Matcha Sữa Tươi', 'Matcha Susu Segar', 55, '290-390', ['牛奶'], '鮮奶系列', false],
    // 豆漿系列
    ['cm58', '豆漿紅茶', 'Soy Milk Black Tea', 'Hồng Trà Sữa Đậu Nành', 'Teh Hitam Susu Kedelai', 30, '160-240', ['大豆'], '豆漿系列', false],
    ['cm59', '豆漿綠茶', 'Soy Milk Green Tea', 'Trà Xanh Sữa Đậu Nành', 'Teh Hijau Susu Kedelai', 30, '160-240', ['大豆'], '豆漿系列', false],
    ['cm60', '豆漿麥茶', 'Soy Milk Barley Tea', 'Trà Lúa Mạch Sữa Đậu Nành', 'Teh Jelai Susu Kedelai', 30, '160-240', ['大豆', '小麥麩質'], '豆漿系列', false],
    ['cm61', '豆漿冬瓜', 'Soy Milk Winter Melon', 'Sữa Đậu Nành Bí Đao', 'Susu Kedelai Kundur', 30, '190-270', ['大豆'], '豆漿系列', false],
    ['cm62', '豆漿薏仁', 'Soy Milk Job’s Tears', 'Sữa Đậu Nành Ý Dĩ', 'Susu Kedelai Jali-Jali', 35, '220-300', ['大豆'], '豆漿系列', false],
    // 蘆薈系列
    ['cm63', '冬瓜蘆薈', 'Winter Melon Aloe Vera', 'Trà Bí Đao Nha Đam', 'Teh Kundur Lidah Buaya', 30, '160-230', [], '蘆薈系列', false],
    ['cm64', '綠茶蘆薈', 'Green Tea Aloe Vera', 'Trà Xanh Nha Đam', 'Teh Hijau Lidah Buaya', 30, '120-190', [], '蘆薈系列', false],
    ['cm65', '話梅蘆薈', 'Salted Plum Aloe Vera', 'Xí Muội Nha Đam', 'Plum Lidah Buaya', 25, '130-200', [], '蘆薈系列', false],
    ['cm66', '蜂蜜蘆薈', 'Honey Aloe Vera', 'Mật Ong Nha Đam', 'Madu Lidah Buaya', 35, '150-220', [], '蘆薈系列', false],
    ['cm67', '桑葚綠蘆薈', 'Mulberry Green Tea Aloe Vera', 'Trà Xanh Dâu Tằm Nha Đam', 'Teh Hijau Murbei Lidah Buaya', 35, '160-230', [], '蘆薈系列', false],
    ['cm68', '蜂蜜醋蘆薈', 'Honey Vinegar Aloe Vera', 'Giấm Mật Ong Nha Đam', 'Cuka Madu Lidah Buaya', 40, '140-210', [], '蘆薈系列', false],
    ['cm69', '梅子醋蘆薈', 'Plum Vinegar Aloe Vera', 'Giấm Mơ Nha Đam', 'Cuka Plum Lidah Buaya', 40, '140-210', [], '蘆薈系列', false],
    ['cm70', '蘋果醋蘆薈', 'Apple Vinegar Aloe Vera', 'Giấm Táo Nha Đam', 'Cuka Apel Lidah Buaya', 40, '140-210', [], '蘆薈系列', false],
    // 特飲系列
    ['cm71', '梅子可樂', 'Salted Plum Cola', 'Coca Xí Muội', 'Kola Plum Asin', 30, '180-240', [], '特飲系列', false],
    ['cm72', '珍珠可樂', 'Pearl Cola', 'Coca Trân Châu', 'Kola Boba', 30, '260-340', [], '特飲系列', false],
    ['cm73', '梅子雪碧', 'Salted Plum Sprite', 'Sprite Xí Muội', 'Sprite Plum Asin', 30, '180-240', [], '特飲系列', false],
    ['cm74', '椰果雪碧', 'Coconut Jelly Sprite', 'Sprite Thạch Dừa', 'Sprite Nata de Coco', 30, '210-280', [], '特飲系列', false],
    ['cm75', '蒟蒻雪碧', 'Konjac Jelly Sprite', 'Sprite Thạch Konjac', 'Sprite Jeli Konjak', 30, '190-250', [], '特飲系列', false],
    // 多多系列
    ['cm76', '多多綠茶', 'Yakult Green Tea', 'Trà Xanh Yakult', 'Teh Hijau Yakult', 35, '210-300', ['牛奶'], '多多系列', false],
    ['cm77', '多多青茶', 'Yakult Oolong Tea', 'Trà Xuân Yakult', 'Teh Oolong Yakult', 35, '210-300', ['牛奶'], '多多系列', false],
    ['cm78', '多多梅子', 'Yakult Plum', 'Yakult Xí Muội', 'Yakult Plum', 30, '220-310', ['牛奶'], '多多系列', false],
    ['cm79', '多多蘆薈', 'Yakult Aloe Vera', 'Yakult Nha Đam', 'Yakult Lidah Buaya', 35, '230-320', ['牛奶'], '多多系列', false],
    ['cm80', '多多檸檬', 'Yakult Fresh Lemon', 'Yakult Chanh Tươi', 'Yakult Lemon Segar', 45, '230-320', ['牛奶'], '多多系列', false],
    ['cm81', '多多鮮柚', 'Yakult Fresh Grapefruit', 'Yakult Bưởi Hồng Tươi', 'Yakult Grapefruit Segar', 45, '240-330', ['牛奶'], '多多系列', false],
    ['cm82', '多多冰沙', 'Yakult Slush', 'Đá Xay Yakult', 'Es Serut Yakult', 40, '260-350', ['牛奶'], '多多系列', false],
    // 愛玉山粉圓
    ['cm83', '冬瓜山粉圓', 'Winter Melon Basil Seed', 'Trà Bí Đao Hạt É', 'Teh Kundur Biji Selasih', 25, '160-230', [], '愛玉山粉圓', false],
    ['cm84', '蘋果醋山粉圓', 'Apple Vinegar Basil Seed', 'Giấm Táo Hạt É', 'Cuka Apel Biji Selasih', 35, '140-200', [], '愛玉山粉圓', false],
    ['cm85', '冬瓜檸檬山粉圓', 'Winter Melon Lemon Basil Seed', 'Bí Đao Chanh Hạt É', 'Kundur Lemon Selasih', 40, '170-240', [], '愛玉山粉圓', false],
    ['cm86', '蜂蜜蘆薈山粉圓', 'Honey Aloe Vera Basil Seed', 'Mật Ong Nha Đam Hạt É', 'Madu Lidah Buaya Selasih', 40, '170-240', [], '愛玉山粉圓', false],
    ['cm87', '冬瓜愛玉', 'Winter Melon Aiyu Jelly', 'Bí Đao Thạch Ái Ngọc', 'Kundur Jeli Aiyu', 30, '150-220', [], '愛玉山粉圓', false],
    ['cm88', '黑焦糖愛玉', 'Brown Sugar Caramel Aiyu Jelly', 'Thạch Ái Ngọc Đường Đen', 'Jeli Aiyu Gula Aren', 30, '170-240', [], '愛玉山粉圓', false],
    ['cm89', '蜂蜜愛玉', 'Honey Aiyu Jelly', 'Thạch Ái Ngọc Mật Ong', 'Jeli Aiyu Madu', 40, '150-210', [], '愛玉山粉圓', false],
    ['cm90', '梅子醋愛玉', 'Plum Vinegar Aiyu Jelly', 'Thạch Ái Ngọc Giấm Mơ', 'Jeli Aiyu Cuka Plum', 40, '140-200', [], '愛玉山粉圓', false],
    ['cm91', '蘋果醋愛玉', 'Apple Vinegar Aiyu Jelly', 'Thạch Ái Ngọc Giấm Táo', 'Jeli Aiyu Cuka Apel', 40, '140-200', [], '愛玉山粉圓', false],
    ['cm92', '鮮檸檬愛玉', 'Fresh Lemon Aiyu Jelly', 'Thạch Ái Ngọc Chanh Tươi', 'Jeli Aiyu Lemon Segar', 45, '150-210', [], '愛玉山粉圓', false],
    ['cm93', '蜂蜜檸檬愛玉', 'Honey Lemon Aiyu Jelly', 'Thạch Ái Ngọc Chanh Mật Ong', 'Jeli Aiyu Madu Lemon', 45, '160-220', [], '愛玉山粉圓', false],
    ['cm94', '冬瓜檸檬愛玉', 'Winter Melon Lemon Aiyu Jelly', 'Bí Đao Chanh Thạch Ái Ngọc', 'Kundur Lemon Jeli Aiyu', 45, '170-240', [], '愛玉山粉圓', false],
    ['cm95', '金桔檸檬愛玉', 'Kumquat Lemon Aiyu Jelly', 'Tắc Chanh Thạch Ái Ngọc', 'Kalamansi Lemon Jeli Aiyu', 45, '160-220', [], '愛玉山粉圓', false],
    ['cm96', '特調水果茶', 'House Special Fruit Tea', 'Trà Trái Cây Đặc Chế', 'Teh Buah Spesial', 45, '190-270', [], '愛玉山粉圓', false],
    ['cm97', '水果醋（蘋果／梅子／蜂蜜）', 'Fruit Vinegar (Apple / Plum / Honey)', 'Giấm Trái Cây (Táo/Mơ/Mật Ong)', 'Cuka Buah (Apel/Plum/Madu)', 30, '110-160', [], '愛玉山粉圓', false],
    // 消暑系列
    ['cm98', '仙草干茶', 'Herbal Grass Jelly Tea', 'Trà Thảo Mộc Sương Sáo', 'Teh Herbal Cincau', 20, '20-90', [], '消暑系列', true],
    ['cm99', '蜜茶', 'Honey Water Tea', 'Trà Mật Ong Mát', 'Teh Madu Segar', 25, '110-160', [], '消暑系列', false],
    ['cm100', '綠豆冰沙', 'Mung Bean Slush', 'Đá Xay Đậu Xanh', 'Es Serut Kacang Hijau', 30, '260-350', [], '消暑系列', false],
    ['cm101', '仙草凍蜜茶', 'Grass Jelly Honey Tea', 'Trà Mật Ong Thạch Sương Sáo', 'Teh Madu Jeli Cincau', 30, '150-220', [], '消暑系列', false],
    ['cm102', '紅蘋果風味冰茶', 'Red Apple Iced Tea', 'Trà Đá Hương Táo Đỏ', 'Es Teh Rasa Apel Merah', 25, '130-190', [], '消暑系列', false],
    ['cm103', '奇異果冰沙', 'Kiwi Fruit Slush', 'Đá Xay Kiwi', 'Es Serut Kiwi', 40, '210-290', [], '消暑系列', false],
    ['cm104', '冰淇淋紅茶', 'Ice Cream Black Tea', 'Hồng Trà Kem Vani', 'Teh Hitam Es Krim', 40, '260-360', ['牛奶'], '消暑系列', false],
    // 鮮榨四季果汁
    ['cm105', '鮮榨檸檬汁', 'Fresh Squeezed Lemon Juice', 'Nước Chanh Ép Tươi', 'Jus Lemon Peras Segar', 35, '120-180', [], '鮮榨果汁', false],
    ['cm106', '鮮榨檸檬綠', 'Fresh Lemon Green Tea', 'Trà Xanh Chanh Ép Tươi', 'Teh Hijau Lemon Peras', 35, '120-180', [], '鮮榨果汁', false],
    ['cm107', '鮮榨檸檬青', 'Fresh Lemon Oolong Tea', 'Trà Xuân Chanh Ép Tươi', 'Teh Oolong Lemon Peras', 35, '120-180', [], '鮮榨果汁', false],
    ['cm108', '鮮金桔檸檬', 'Fresh Kumquat Lemon Juice', 'Nước Tắc Chanh Ép Tươi', 'Jus Kalamansi Lemon Segar', 35, '130-190', [], '鮮榨果汁', false],
    ['cm109', '鮮桔茶', 'Fresh Kumquat Tea', 'Trà Tắc Tươi', 'Teh Kalamansi Segar', 35, '130-190', [], '鮮榨果汁', false],
    ['cm110', '鮮桔綠', 'Fresh Kumquat Green Tea', 'Trà Xanh Tắc Tươi', 'Teh Hijau Kalamansi Segar', 35, '130-190', [], '鮮榨果汁', false],
    ['cm111', '芭樂梅', 'Guava Plum Juice', 'Nước Ổi Xí Muội', 'Jus Jambu Biji Plum', 35, '150-220', [], '鮮榨果汁', false],
    ['cm112', '葡萄柚綠茶', 'Grapefruit Green Tea', 'Trà Xanh Bưởi Hồng', 'Teh Hijau Grapefruit', 40, '130-200', [], '鮮榨果汁', false],
    ['cm113', '鮮葡萄柚汁', 'Fresh Grapefruit Juice', 'Nước Ép Bưởi Hồng Tươi', 'Jus Grapefruit Segar', 40, '140-210', [], '鮮榨果汁', false],
    ['cm114', '葡萄柚香橙', 'Grapefruit & Orange Juice', 'Nước Ép Bưởi Cam Tươi', 'Jus Grapefruit Jeruk', 40, '160-230', [], '鮮榨果汁', false],
    ['cm115', '葡萄柚多多', 'Grapefruit Yakult', 'Bưởi Hồng Yakult', 'Grapefruit Yakult', 45, '230-320', ['牛奶'], '鮮榨果汁', false],
    ['cm116', '奇異雙果汁', 'Kiwi Mixed Fruit Juice', 'Nước Ép Kiwi Hai Vị', 'Jus Campur Kiwi Segar', 40, '160-230', [], '鮮榨果汁', false],
    ['cm117', '薏仁沙牛奶', 'Job’s Tears Milk Smoothie', 'Sinh Tố Ý Dĩ Sữa', 'Smoothie Susu Jali-Jali', 45, '300-400', ['牛奶'], '鮮榨果汁', false],
    ['cm118', '綠豆沙牛奶', 'Mung Bean Milk Smoothie', 'Sinh Tố Đậu Xanh Sữa', 'Smoothie Susu Kacang Hijau', 45, '320-430', ['牛奶'], '鮮榨果汁', false],
    ['cm119', '木瓜牛奶', 'Fresh Papaya Milk', 'Sinh Tố Đu Đủ Sữa Tươi', 'Susu Pepaya Segar', 50, '280-380', ['牛奶'], '鮮榨果汁', false],
    ['cm120', '香蕉牛奶', 'Fresh Banana Milk', 'Sinh Tố Chuối Sữa Tươi', 'Susu Pisang Segar', 50, '300-400', ['牛奶'], '鮮榨果汁', false],
    ['cm121', '蘋果牛奶', 'Fresh Apple Milk', 'Sinh Tố Táo Sữa Tươi', 'Susu Apel Segar', 50, '260-350', ['牛奶'], '鮮榨果汁', false],
    ['cm122', '芭樂牛奶', 'Fresh Guava Milk', 'Sinh Tố Ổi Sữa Tươi', 'Susu Jambu Biji Segar', 55, '270-360', ['牛奶'], '鮮榨果汁', false],
    // 自製冬瓜系列
    ['cm123', '自製冬瓜茶', 'House-Brewed Winter Melon Tea', 'Trà Bí Đao Tự Nấu', 'Teh Kundur Buatan Sendiri', 20, '120-180', [], '冬瓜系列', false],
    ['cm124', '冬瓜紅／綠', 'Winter Melon Black / Green Tea', 'Trà Bí Đao (Hồng/Xanh)', 'Teh Kundur (Hitam/Hijau)', 25, '110-170', [], '冬瓜系列', false],
    ['cm125', '冬瓜麥茶', 'Winter Melon Barley Tea', 'Trà Bí Đao Lúa Mạch', 'Teh Kundur Jelai', 25, '110-170', ['小麥麩質'], '冬瓜系列', false],
    ['cm126', '冬瓜仙草凍', 'Winter Melon Grass Jelly', 'Bí Đao Thạch Sương Sáo', 'Kundur Jeli Cincau', 25, '150-210', [], '冬瓜系列', false],
    ['cm127', '冬瓜珍珠', 'Winter Melon Boba', 'Bí Đao Trân Châu', 'Kundur Boba', 25, '230-320', [], '冬瓜系列', false],
    ['cm128', '冬瓜QQ', 'Winter Melon QQ (Pearls & Coconut Jelly)', 'Bí Đao QQ', 'Kundur QQ', 25, '230-320', [], '冬瓜系列', false],
    ['cm129', '冬瓜椰果', 'Winter Melon Coconut Jelly', 'Bí Đao Thạch Dừa', 'Kundur Nata de Coco', 25, '190-260', [], '冬瓜系列', false],
    ['cm130', '冬瓜三寶', 'Winter Melon 3-Topping', 'Bí Đao Tam Bảo', 'Kundur 3 Topping', 25, '240-330', [], '冬瓜系列', false],
    ['cm131', '冬瓜檸檬', 'Winter Melon Fresh Lemon', 'Bí Đao Chanh Tươi', 'Kundur Lemon Segar', 35, '150-210', [], '冬瓜系列', false],
    ['cm132', '冬瓜鮮奶珍珠', 'Winter Melon Fresh Milk Boba', 'Bí Đao Sữa Tươi Trân Châu', 'Kundur Susu Segar Boba', 50, '360-470', ['牛奶'], '冬瓜系列', false],
    // 冬季溫暖限定
    ['cm133', '牛媽特製燒奶（冬季限定）', 'Cow Mama Warm Roasted Milk Tea (Winter)', 'Trà Sữa Nóng Đặc Biệt (Mùa đông)', 'Teh Susu Hangat Spesial (Musim Dingin)', 40, '320-430', ['牛奶'], '冬季限定', false],
    ['cm134', '自製薑母茶（冬季限定）', 'House-Brewed Ginger Tea (Winter)', 'Trà Gừng Tự Nấu (Mùa đông)', 'Teh Jahe Hangat (Musim Dingin)', 30, '120-180', [], '冬季限定', false],
    ['cm135', '自製薑母奶茶（冬季限定）', 'House Ginger Milk Tea (Winter)', 'Trà Sữa Gừng Nóng (Mùa đông)', 'Teh Susu Jahe (Musim Dingin)', 40, '300-400', ['牛奶'], '冬季限定', false],
    ['cm136', '薑母鮮奶茶（冬季限定）', 'Ginger Fresh Milk Tea (Winter)', 'Trà Gừng Sữa Tươi (Mùa đông)', 'Teh Jahe Susu Segar (Musim Dingin)', 50, '260-350', ['牛奶'], '冬季限定', false],
    ['cm137', '桂圓紅棗茶（冬季限定）', 'Longan & Red Date Tea (Winter)', 'Trà Long Nhãn Táo Đỏ (Mùa đông)', 'Teh Lengkeng Kurma Merah (Musim Dingin)', 40, '150-220', [], '冬季限定', false],
    ['cm138', '韓式柚子茶（冬季限定）', 'Korean Honey Citron Tea (Winter)', 'Trà Bưởi Hàn Quốc (Mùa đông)', 'Teh Yuzu Korea Hangat (Musim Dingin)', 35, '150-220', [], '冬季限定', false],
    ['cm139', '桂圓薑茶（冬季限定）', 'Longan Ginger Tea (Winter)', 'Trà Gừng Long Nhãn (Mùa đông)', 'Teh Jahe Lengkeng (Musim Dingin)', 45, '160-230', [], '冬季限定', false],
    ['cm140', '芝麻奶茶（冬季限定）', 'Black Sesame Milk Tea (Winter)', 'Trà Sữa Mè Đen (Mùa đông)', 'Teh Susu Wijen Hitam (Musim Dingin)', 40, '360-470', ['牛奶', '芝麻'], '冬季限定', false]
  ];

  const extraZh = '甜度冰塊可調；+$5可加珍珠／椰果／蒟蒻／仙草凍／山粉圓，+$10可加統一布丁／咖啡凍／愛玉／蘆薈。';
  const extraEn = 'Customizable sugar & ice. +$5 pearls/coconut jelly/grass jelly; +$10 pudding/aiyu/aloe vera.';
  const extraVi = 'Tùy chỉnh đường đá; +$5 thêm trân châu/thạch dừa/sương sáo; +$10 thêm pudding/ái ngọc/nha đam.';
  const extraId = 'Gula & es bisa diatur; +$5 boba/nata/cincau; +$10 puding/aiyu/lidah buaya.';

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, series, low_carb]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh: ['飲品', series], tags_en: ['Drink', 'Tea Shop'], tags_vi: ['Đồ uống', 'Trà sữa'], tags_id: ['Minuman', 'Teh'],
    halal: true, veg: true, low_carb, high_protein: false,
    desc_zh: `牛媽媽「${series}」平價好喝！${extraZh}`,
    desc_en: `Cow Mama Tea Shop affordable favorite! ${extraEn}`,
    desc_vi: `Đồ uống giá rẻ thơm ngon tại Cow Mama! ${extraVi}`,
    desc_id: `Minuman enak harga hemat dari Cow Mama! ${extraId}`
  }));
};

// --- Real Data ---
const initialRestaurants = [
  { id: 'ChIJ2UAoG-k4aTQRJUrftV7wSGM', name_zh: '彰化師大學生餐廳', name_en: 'NCUE Student Cafeteria', name_vi: 'Căng tin Sinh viên NCUE', name_id: 'Kantin Mahasiswa NCUE', walk_time_mins: 1, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2UAoG-k4aTQRJUrftV7wSGM', rating: 4.1, dine_in: true },
  { id: 'ChIJ_7qlNdg5aTQR-O5Duu0QjDs', name_zh: '左岸小吃', name_en: 'Zuo An Snacks', name_vi: 'Quán Ăn Vặt Zuo An', name_id: 'Kedai Zuo An', walk_time_mins: 2, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ_7qlNdg5aTQR-O5Duu0QjDs', rating: 4.3, dine_in: true },
  { id: 'ChIJGc7X0tU5aTQRpW4et8799Gk', name_zh: '雲南小吃', name_en: 'Yunnan Snacks', name_vi: 'Quán Ăn Vân Nam', name_id: 'Kedai Yunnan', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJGc7X0tU5aTQRpW4et8799Gk', rating: 4.2, dine_in: true },
  { id: 'ChIJ2YJmaMI4aTQRtNSVhrgJeLg', name_zh: '蘇菠麵', name_en: 'Su Bo Noodles', name_vi: 'Mì Su Bo', name_id: 'Mie Su Bo', walk_time_mins: 4, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2YJmaMI4aTQRtNSVhrgJeLg', rating: 4.5, dine_in: true },
  { id: 'ChIJgYYgy6A5aTQR0D5rQpENpz8', name_zh: '老六麵館', name_en: 'Lao Liu Noodle Shop', name_vi: 'Tiệm Mì Lao Liu', name_id: 'Kedai Mie Lao Liu', walk_time_mins: 10, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJgYYgy6A5aTQR0D5rQpENpz8', rating: 4.4, dine_in: true },
  { id: 'ChIJC68kDuo4aTQRVglq5Ud3voM', name_zh: '聞香牛肉麵', name_en: 'Wen Xiang Beef Noodles', name_vi: 'Mì Bò Wen Xiang', name_id: 'Mie Sapi Wen Xiang', walk_time_mins: 4, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJC68kDuo4aTQRVglq5Ud3voM', rating: 4.6, dine_in: true },
  { id: 'ChIJeSiSZ8I4aTQRTED3OfXh2UA', name_zh: '大大牛肉麵', name_en: 'Da Da Beef Noodles', name_vi: 'Mì Bò Da Da', name_id: 'Mie Sapi Da Da', walk_time_mins: 4, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJeSiSZ8I4aTQRTED3OfXh2UA', rating: 4.2, dine_in: true },
  { id: 'ChIJy9pQ_ek4aTQRbo6XSAh8mxk', name_zh: '酷樂豬', name_en: 'Ku Le Zhu', name_vi: 'Cơm Sườn Ku Le Zhu', name_id: 'Ku Le Zhu', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJy9pQ_ek4aTQRbo6XSAh8mxk', rating: 4.3, dine_in: true },
  { id: 'ChIJefrKBuo4aTQRSzzdS3pn1WI', name_zh: '彰香豆腐麵', name_en: 'Chang Xiang Tofu Noodles', name_vi: 'Mì Đậu Hũ Chang Xiang', name_id: 'Mie Tahu Chang Xiang', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJefrKBuo4aTQRSzzdS3pn1WI', rating: 4.3, dine_in: true },
  { id: 'ChIJS857_ek4aTQRfNUEkzmCOnc', name_zh: '老K餐飲店', name_en: 'Lao K Diner', name_vi: 'Quán Ăn Lao K', name_id: 'Warung Makan Lao K', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJS857_ek4aTQRfNUEkzmCOnc', rating: 3.8, dine_in: true },
  { id: 'ChIJmWcQJo44aTQRSSV7m_LDqpk', name_zh: '狐狸工頭', name_en: 'Fox Foreman', name_vi: 'Cơm Nhật Fox Foreman', name_id: 'Fox Foreman', walk_time_mins: 15, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJmWcQJo44aTQRSSV7m_LDqpk', rating: 4.7, dine_in: true },
  { id: 'ChIJpWm3n8I4aTQRGp4k0HAorow', name_zh: '蜜蜂咖啡館', name_en: 'Bee Cafe', name_vi: 'Quán Cà Phê Bee', name_id: 'Kafe Bee', walk_time_mins: 2, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJpWm3n8I4aTQRGp4k0HAorow', rating: 4.8, dine_in: true },
  { id: 'ChIJgeVUZPk5aTQRixkOBgEmnnQ', name_zh: '八棧食堂', name_en: 'Ba Zhan Diner', name_vi: 'Quán Ăn Ba Zhan', name_id: 'Kedai Ba Zhan', walk_time_mins: 12, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJgeVUZPk5aTQRixkOBgEmnnQ', rating: 4.1, dine_in: true },
  { id: 'ChIJh_6Ur9k5aTQRXZCwf4bC1vA', name_zh: '鹽岸-島嶼的義法料理', name_en: 'Saltmet Italian & French', name_vi: 'Nhà Hàng Ý Pháp Saltmet', name_id: 'Restoran Italia & Prancis Saltmet', walk_time_mins: 12, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJh_6Ur9k5aTQRXZCwf4bC1vA', rating: 4.9, dine_in: true },
  { id: 'ChIJV-k6DK05aTQRFOUtc4F0W8s', name_zh: 'Brayy 茶食空間', name_en: 'Brayy Tea Space', name_vi: 'Không Gian Trà Brayy', name_id: 'Ruang Teh Brayy', walk_time_mins: 18, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJV-k6DK05aTQRFOUtc4F0W8s', rating: 4.9, dine_in: true },
  { id: 'r_ruyi_veg', name_zh: '如意樂活蔬食早午餐', name_en: 'Ruyi LOHAS Veg Brunch', name_vi: 'Bữa Sáng Chay Ruyi', name_id: 'Sarapan Vegetarian Ruyi', walk_time_mins: 4, map_url: 'https://www.google.com/maps/search/?api=1&query=如意樂活蔬食早午餐+彰化', rating: 4.6, dine_in: true },
  { id: 'r_50lan', name_zh: '50嵐', name_en: '50 Lan Tea Shop', name_vi: 'Trà Sữa 50 Lan', name_id: '50 Lan Tea', walk_time_mins: 6, map_url: 'https://www.google.com/maps/search/?api=1&query=50嵐+彰化師大', rating: 4.4, dine_in: false },
  { id: 'r_cow_mama', name_zh: '牛媽媽專業飲料茶坊', name_en: 'Cow Mama Tea Shop', name_vi: 'Trà Sữa Cow Mama', name_id: 'Kedai Teh Cow Mama', walk_time_mins: 5, map_url: 'https://www.google.com/maps/search/?api=1&query=牛媽媽專業飲料茶坊+彰化', rating: 4.5, dine_in: false },
];

const initialMenu = [
  {
    id: 'm1', r_id: 'ChIJ2UAoG-k4aTQRJUrftV7wSGM',
    name_zh: '學餐自助便當', name_en: 'Cafeteria Buffet Box', name_vi: 'Cơm Hộp Tự Chọn Căng Tin', name_id: 'Nasi Kotak Prasmanan Kantin',
    desc_zh: '校內最實惠的選擇，可自由挑選主菜與三樣季節配菜，白飯份量充足，營養均衡又省荷包。',
    desc_en: 'The most budget-friendly campus meal with your choice of main dish and three seasonal sides over steamed rice.',
    desc_vi: 'Lựa chọn tiết kiệm nhất trong trường với món chính tự chọn và ba món rau theo mùa ăn kèm cơm trắng đầy đặn.',
    desc_id: 'Pilihan paling hemat di kampus dengan lauk utama pilihan dan tiga sayur musiman bersama nasi hangat.',
    price: 75, takeout: true, halal: false, veg: false, open_now: true, cal: '600-800', low_carb: false, high_protein: true,
    tags_zh: ['便當', '便宜'], tags_en: ['Bento', 'Cheap'], tags_vi: ['Cơm hộp', 'Giá rẻ'], tags_id: ['Nasi Kotak', 'Murah'],
    allergens: ['大豆']
  },
  {
    id: 'm10', r_id: 'ChIJS857_ek4aTQRfNUEkzmCOnc',
    name_zh: '老K招牌飯', name_en: 'Lao K Signature Rice', name_vi: 'Cơm Đặc Biệt Lao K', name_id: 'Nasi Spesial Lao K',
    desc_zh: '平價大碗的招牌家常蓋飯，鹹香下飯，下課後快速解決一餐的好選擇。',
    desc_en: 'Affordable and hearty homestyle rice bowl—savory, filling, and ideal for a quick meal between classes.',
    desc_vi: 'Cơm đĩa gia đình phần lớn giá bình dân, đậm đà đưa cơm, rất tiện lợi cho bữa ăn nhanh sau giờ học.',
    desc_id: 'Nasi rumahan porsi besar dengan harga bersahabat, gurih dan pas untuk makan cepat di sela kuliah.',
    price: 75, takeout: true, halal: false, veg: false, open_now: true, cal: '600-750', low_carb: false, high_protein: false,
    tags_zh: ['飯食', '銅板價'], tags_en: ['Rice', 'Cheap'], tags_vi: ['Cơm', 'Giá rẻ'], tags_id: ['Nasi', 'Murah'],
    allergens: ['大豆']
  },
  {
    id: 'm11', r_id: 'ChIJmWcQJo44aTQRSSV7m_LDqpk',
    name_zh: '狐狸唐揚雞定食', name_en: 'Fried Chicken Set', name_vi: 'Set Cơm Gà Chiên Karaage', name_id: 'Paket Nasi Ayam Karaage',
    desc_zh: '日式醃製多汁唐揚炸雞，搭配精緻小菜、味噌湯與香Q米飯，適合想好好犒賞自己的時候。',
    desc_en: 'Juicy Japanese-style karaage fried chicken set served with side dishes, miso soup, and fluffy rice.',
    desc_vi: 'Gà chiên kiểu Nhật giòn rụm mọng nước, đi kèm món ăn phụ tinh tế, súp miso và cơm trắng dẻo thơm.',
    desc_id: 'Ayam goreng karaage ala Jepang yang juicy, lengkap dengan lauk pendamping, sup miso, dan nasi pulen.',
    price: 220, takeout: false, halal: false, veg: false, open_now: false, cal: '800-1000', low_carb: false, high_protein: true,
    tags_zh: ['定食', '日式'], tags_en: ['Set Meal', 'Japanese'], tags_vi: ['Cơm phần', 'Món Nhật'], tags_id: ['Paket', 'Jepang'],
    allergens: ['小麥麩質', '大豆']
  },
  {
    id: 'm12', r_id: 'ChIJpWm3n8I4aTQRGp4k0HAorow',
    name_zh: '蜜蜂特製簡餐', name_en: 'Bee Special Meal', name_vi: 'Cơm Phần Đặc Biệt Bee', name_id: 'Paket Spesial Bee Cafe',
    desc_zh: '溫馨咖啡館現做家常簡餐，配菜用心且不油膩，非常適合邊吃飯邊聊天或讀書。',
    desc_en: 'Freshly cooked homestyle cafe meal with light, thoughtful sides—great for a relaxed lunch or study session.',
    desc_vi: 'Bữa ăn tự nấu ấm cúng tại quán cà phê, ít dầu mỡ, rất thích hợp để vừa thưởng thức vừa trò chuyện hay học bài.',
    desc_id: 'Hidangan rumahan segar khas kafe yang tidak berminyak, cocok untuk makan santai sambil belajar.',
    price: 150, takeout: true, halal: false, veg: false, open_now: false, cal: '600-800', low_carb: false, high_protein: true,
    tags_zh: ['簡餐', '咖啡'], tags_en: ['Meal', 'Cafe'], tags_vi: ['Cơm phần', 'Cà phê'], tags_id: ['Paket', 'Kafe'],
    allergens: ['大豆']
  },
  {
    id: 'm13', r_id: 'ChIJgeVUZPk5aTQRixkOBgEmnnQ',
    name_zh: '八棧排骨酥麵', name_en: 'Pork Ribs Noodles', name_vi: 'Mì Sườn Sụn Chiên Giòn', name_id: 'Mie Iga Babi Goreng Kuah',
    desc_zh: '先炸後蒸的香酥排骨軟嫩脫骨，搭配冬瓜清甜湯頭，傳統台味香氣撲鼻。',
    desc_en: 'Crispy-fried then steamed pork ribs in a sweet winter melon broth—rich, nostalgic Taiwanese comfort food.',
    desc_vi: 'Sườn heo chiên thơm rồi hấp mềm rục trong nước dùng bí đao thanh ngọt, đậm đà hương vị Đài Loan truyền thống.',
    desc_id: 'Iga goreng yang dikukus hingga empuk dalam kuah labu manis gurih khas kuliner tradisional Taiwan.',
    price: 110, takeout: true, halal: false, veg: false, open_now: false, cal: '650-800', low_carb: false, high_protein: true,
    tags_zh: ['麵食', '排骨'], tags_en: ['Noodles', 'Pork Ribs'], tags_vi: ['Mì', 'Sườn heo'], tags_id: ['Mie', 'Iga'],
    allergens: ['小麥麩質']
  },
  {
    id: 'm14', r_id: 'ChIJh_6Ur9k5aTQRXZCwf4bC1vA',
    name_zh: '松露野菇義大利麵', name_en: 'Truffle Mushroom Pasta', name_vi: 'Mì Ý Nấm Rừng Sốt Truffle', name_id: 'Pasta Jamur Truffle',
    desc_zh: '主廚手工拌炒綜合野菇與濃郁黑松露奶油醬，香氣迷人且提供蛋奶素食選擇。',
    desc_en: 'Al dente pasta tossed with sautéed wild mushrooms and rich black truffle cream sauce. Vegetarian friendly.',
    desc_vi: 'Mì Ý xào nấm rừng tươi cùng sốt kem nấm Truffle đen béo thơm tinh tế, phù hợp cho người ăn chay.',
    desc_id: 'Pasta al dente ditumis dengan jamur liar dan saus krim truffle hitam yang harum. Ramah vegetarian.',
    price: 280, takeout: false, halal: false, veg: true, open_now: false, cal: '550-700', low_carb: false, high_protein: false,
    tags_zh: ['義式', '素食可'], tags_en: ['Italian', 'Veg Friendly'], tags_vi: ['Món Ý', 'Chay'], tags_id: ['Italia', 'Vegetarian'],
    allergens: ['小麥麩質', '牛奶']
  },
  // 完整收錄：大大牛肉麵、聞香牛肉麵、蘇菠麵、彰香豆腐麵、酷樂豬、Brayy 茶食空間、老六麵館、雲南小吃、左岸小吃
  ...buildDadaItems(),
  ...buildWenXiangItems(),
  ...buildSuBoItems(),
  ...buildChangXiangItems(),
  ...buildKuLeZhuItems(),
  ...buildBrayyItems(),
  ...buildLaoLiuItems(),
  ...buildYunnanItems(),
  ...buildZuoAnItems(),
  ...buildRuyiVegItems(),
  ...build50LanItems(),
  ...buildCowMamaItems()
];

// --- I18n Dictionary ---
const dict = {
  'zh': {
    title: '今天想吃點什麼?', searchPlaceholder: '輸入關鍵字 (如: 烏龍麵、便當)...',
    all_stores: '全部店家', items_count: '道餐點',
    advanced_filters: '詳細篩選', takeout: '外帶', dine_in: '內用座位', open_now: '營業中',
    distance: '距離 (進德校區)', price: '預估價格', calories: '熱量 (預估)', rating: 'Google 評價',
    nutrition: '特殊營養與飲食', exclude_allergens: '排除過敏原', any: '不限',
    min_3: '3分鐘內', min_5: '5分鐘內', min_10: '10分鐘內',
    under_100: '< $100', under_150: '< $150', under_200: '< $200',
    cal_400: '< 400 大卡', cal_600: '< 600 大卡', cal_800: '< 800 大卡',
    rating_4: '4.0+ ★', rating_4_5: '4.5+ ★',
    halal: '清真友善', veg: '素食', low_carb: '低碳', high_protein: '高蛋白',
    halal_badge: '清真友善', est_cal: '大卡', allergens: '過敏原', none: '無常見過敏原', mins: '分', walk: '步行',
    report_allergen: '回報過敏原', report_title: '回報過敏原資訊', report_desc: '協助社群完善過敏原資訊。請勾選該餐點可能含有的過敏原：',
    submit: '送出回報', cancel: '取消', reset: '重置',
    disclaimer: '熱量與過敏原資訊僅供參考，由社群共同維護。', no_results: '找不到符合條件的餐點。',
    rolling: '為您抽籤中...', pick_again: '再抽一次', close: '關閉', recommended: '為您推薦！',
    read_more: '...展開', show_less: '收起',
    add_item: '新增餐點', store_name: '店家名稱', meal_name: '餐點名稱', price_input: '價格',
    auto_eval_add: 'AI 評估並新增', generating: '生成中...', error_gen: '生成失敗，請再試一次。'
  },
  'en': {
    title: 'What are you craving today?', searchPlaceholder: 'Search keywords...',
    all_stores: 'All Stores', items_count: 'items',
    advanced_filters: 'Advanced Filters', takeout: 'Takeout', dine_in: 'Dine-in', open_now: 'Open Now',
    distance: 'Distance', price: 'Est. Price', calories: 'Calories (Est.)', rating: 'Google Rating',
    nutrition: 'Dietary & Nutrition', exclude_allergens: 'Exclude Allergens', any: 'Any',
    min_3: '< 3 mins', min_5: '< 5 mins', min_10: '< 10 mins',
    under_100: '< $100', under_150: '< $150', under_200: '< $200',
    cal_400: '< 400 kcal', cal_600: '< 600 kcal', cal_800: '< 800 kcal',
    rating_4: '4.0+ ★', rating_4_5: '4.5+ ★',
    halal: 'Halal', veg: 'Vegetarian', low_carb: 'Low-carb', high_protein: 'High-protein',
    halal_badge: 'Halal', est_cal: 'kcal', allergens: 'Allergens', none: 'Allergen-free', mins: 'm', walk: 'Walk',
    report_allergen: 'Report Allergen', report_title: 'Report Allergens', report_desc: 'Help keep allergen info updated.',
    submit: 'Submit', cancel: 'Cancel', reset: 'Reset',
    disclaimer: 'Calories and allergens are estimated. For reference only.', no_results: 'No matching items found.',
    rolling: 'Rolling...', pick_again: 'Roll Again', close: 'Close', recommended: 'Highly Recommended!',
    read_more: '...more', show_less: 'less',
    add_item: 'Add Item', store_name: 'Store Name', meal_name: 'Meal Name', price_input: 'Price',
    auto_eval_add: 'AI Eval & Add', generating: 'Generating...', error_gen: 'Failed to generate, try again.'
  },
  'vi': {
    title: 'Hôm nay bạn muốn ăn gì?', searchPlaceholder: 'Tìm kiếm từ khóa...',
    all_stores: 'Tất cả quán', items_count: 'món',
    advanced_filters: 'Bộ lọc nâng cao', takeout: 'Mang đi', dine_in: 'Ăn tại chỗ', open_now: 'Đang mở cửa',
    distance: 'Khoảng cách', price: 'Giá ước tính', calories: 'Calo (ước tính)', rating: 'Đánh giá Google',
    nutrition: 'Dinh dưỡng & Ăn kiêng', exclude_allergens: 'Loại trừ dị ứng', any: 'Bất kỳ',
    min_3: '< 3 phút', min_5: '< 5 phút', min_10: '< 10 phút',
    under_100: '< 100$', under_150: '< 150$', under_200: '< 200$',
    cal_400: '< 400 kcal', cal_600: '< 600 kcal', cal_800: '< 800 kcal',
    rating_4: '4.0+ ★', rating_4_5: '4.5+ ★',
    halal: 'Halal', veg: 'Ăn chay', low_carb: 'Ít tinh bột', high_protein: 'Giàu đạm',
    halal_badge: 'Halal', est_cal: 'kcal', allergens: 'Dị ứng', none: 'Không dị ứng', mins: 'p', walk: 'Đi bộ',
    report_allergen: 'Báo cáo dị ứng', report_title: 'Báo cáo Dị ứng', report_desc: 'Giúp cập nhật thông tin dị ứng.',
    submit: 'Gửi', cancel: 'Hủy', reset: 'Đặt lại',
    disclaimer: 'Chỉ mang tính chất tham khảo.', no_results: 'Không tìm thấy kết quả.',
    rolling: 'Đang quay...', pick_again: 'Quay lại', close: 'Đóng', recommended: 'Gợi ý cho bạn!',
    read_more: '...thêm', show_less: 'thu gọn',
    add_item: 'Thêm món', store_name: 'Tên quán', meal_name: 'Tên món', price_input: 'Giá',
    auto_eval_add: 'Đánh giá & Thêm', generating: 'Đang tạo...', error_gen: 'Tạo thất bại, thử lại.'
  },
  'id': {
    title: 'Ingin makan apa hari ini?', searchPlaceholder: 'Cari kata kunci...',
    all_stores: 'Semua Toko', items_count: 'menu',
    advanced_filters: 'Filter Lanjutan', takeout: 'Bawa pulang', dine_in: 'Makan di tempat', open_now: 'Buka Sekarang',
    distance: 'Jarak', price: 'Perkiraan Harga', calories: 'Kalori (Perk.)', rating: 'Peringkat Google',
    nutrition: 'Diet & Nutrisi', exclude_allergens: 'Kecualikan Alergen', any: 'Apa saja',
    min_3: '< 3 mnt', min_5: '< 5 mnt', min_10: '< 10 mnt',
    under_100: '< $100', under_150: '< $150', under_200: '< $200',
    cal_400: '< 400 kkal', cal_600: '< 600 kkal', cal_800: '< 800 kkal',
    rating_4: '4.0+ ★', rating_4_5: '4.5+ ★',
    halal: 'Halal', veg: 'Vegetarian', low_carb: 'Rendah Karbo', high_protein: 'Tinggi Protein',
    halal_badge: 'Ramah Halal', est_cal: 'kkal', allergens: 'Alergen', none: 'Bebas alergen', mins: 'm', walk: 'Jalan',
    report_allergen: 'Laporkan Alergen', report_title: 'Laporkan Alergen', report_desc: 'Bantu perbarui info alergen.',
    submit: 'Kirim', cancel: 'Batal', reset: 'Reset',
    disclaimer: 'Hanya untuk referensi.', no_results: 'Tidak ada item yang cocok.',
    rolling: 'Mengacak...', pick_again: 'Acak Lagi', close: 'Tutup', recommended: 'Rekomendasi untuk Anda!',
    read_more: '...selengkapnya', show_less: 'lebih sedikit',
    add_item: 'Tambah Menu', store_name: 'Nama Toko', meal_name: 'Nama Makanan', price_input: 'Harga',
    auto_eval_add: 'Evaluasi & Tambah', generating: 'Menghasilkan...', error_gen: 'Gagal menghasilkan.'
  }
};

// --- Reusable Components (Defined safely outside main render loop) ---

const FilterGroup = ({ title, options, currentVal, onChange }) => (
  <div className="mb-5">
    <div className="text-sm font-bold text-stone-600 mb-2">{title}</div>
    <div className="flex flex-wrap gap-2">
      {options.map(opt => (
        <button
          key={opt.label}
          onClick={() => onChange(opt.value)}
          className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-all border
            ${currentVal === opt.value 
              ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-200' 
              : 'bg-orange-50/50 border-orange-100 text-stone-600 hover:bg-orange-100/70 hover:border-orange-200'}`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  </div>
);

const FoodCard = ({ item, lang, t, openReportModal, restaurants }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const descRef = useRef(null);

  useEffect(() => {
    if (descRef.current) {
      setShowToggle(descRef.current.scrollHeight > descRef.current.clientHeight);
    }
  }, [item, lang]);

  if (!item) return null;

  const r = restaurants.find(res => res.id === item.r_id) || { name_zh: 'Unknown', name_en: 'Unknown', walk_time_mins: 0, rating: 0, map_url: '#' };
  const name = item[`name_${lang}`] || item.name_en || item.name_zh || '';
  const rName = r[`name_${lang}`] || r.name_en || r.name_zh || '';
  const tags = item[`tags_${lang}`] || item.tags_en || item.tags_zh || [];
  const desc = item[`desc_${lang}`] || item.desc_en || item.desc_zh || '';
  const allergensList = Array.isArray(item.allergens) ? item.allergens : [];

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-sm border border-orange-100 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-200/40 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full relative overflow-hidden group">
      {/* Top Apple Emoji Food Banner + Floating Badges */}
      <div className="relative">
        <CardBanner item={item} />

        {/* Dietary Badges Overlay (Top Left) */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          {item.halal && (
            <span className="inline-flex items-center gap-1 bg-emerald-500/95 backdrop-blur-sm text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow-sm">
              <span>☪️</span>
              <span>Halal</span>
            </span>
          )}
          {item.veg && (
            <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-emerald-700 border border-emerald-200 text-xs font-extrabold px-2.5 py-1 rounded-full shadow-sm" title={t.veg}>
              <span>🌿</span>
              <span>{t.veg}</span>
            </span>
          )}
        </div>

        {/* Floating Price Badge (Top Right) */}
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-block text-base font-black text-orange-600 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-2xl border border-orange-200/80 shadow-sm">
            ${item.price}
          </span>
        </div>

        {/* Floating Rating Pill (Bottom Right of Banner) */}
        <div className="absolute bottom-2 right-3 z-10">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-white/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-amber-100 shadow-sm">
            <span className="text-amber-500">★</span> {r.rating}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="text-lg font-extrabold text-stone-800 leading-snug group-hover:text-orange-600 transition-colors mb-1.5">
            {name}
          </h3>

          {/* Compact Iconized Meta Row */}
          <div className="flex flex-wrap items-center text-stone-500 text-xs font-semibold mb-3 gap-x-3 gap-y-1">
            <span className="inline-flex items-center text-stone-600">
              <span className="mr-1">🏪</span>{rName}
            </span>
            <span className="inline-flex items-center text-stone-500" title={`${t.walk} ${r.walk_time_mins} ${t.mins}`}>
              <span className="mr-0.5">🚶</span>{r.walk_time_mins}{t.mins}
            </span>
            <span className="inline-flex items-center text-stone-500" title={`${item.cal} ${t.est_cal}`}>
              <span className="mr-0.5">🔥</span>{item.cal} {t.est_cal}
            </span>
          </div>

          {desc && (
            <div className="mb-3.5 relative">
              <p 
                ref={descRef}
                className={`text-stone-500 text-sm leading-relaxed break-words ${isExpanded ? '' : 'line-clamp-2'}`}
              >
                {desc}
              </p>
              {showToggle && (
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-orange-500 hover:text-orange-600 text-xs font-bold mt-1 transition-colors"
                >
                  {isExpanded ? (t.show_less || 'less') : (t.read_more || '...more')}
                </button>
              )}
            </div>
          )}

          {/* Tags & Visual Nutrition Badges */}
          <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
            {Array.isArray(tags) && tags.map(tag => (
              <span key={tag} className="px-2.5 py-0.5 bg-amber-50 text-amber-800 text-xs rounded-lg font-semibold border border-amber-100/90">{tag}</span>
            ))}
            {item.low_carb && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs rounded-lg font-bold" title={t.low_carb}>
                <span>🥑</span><span>{t.low_carb}</span>
              </span>
            )}
            {item.high_protein && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-rose-50 text-rose-700 border border-rose-200 text-xs rounded-lg font-bold" title={t.high_protein}>
                <span>💪</span><span>{t.high_protein}</span>
              </span>
            )}
          </div>

          {/* Visual Allergen Icon Strip (Tooltip on Hover) */}
          <div className="bg-rose-50/60 px-3 py-2 rounded-2xl border border-rose-100/90 flex items-center justify-between gap-2">
            <span className="text-xs text-rose-700 font-bold shrink-0 flex items-center gap-1">
              <span>⚠️</span>
              <span>{t.allergens}</span>
            </span>
            {allergensList.length > 0 ? (
              <div className="flex flex-wrap justify-end gap-1.5">
                {allergensList.map(a => {
                  const meta = getAllergenMeta(a);
                  const label = meta[lang] || meta.zh;
                  return (
                    <span
                      key={a}
                      title={label}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-rose-200/80 text-xs font-semibold text-rose-700 shadow-sm cursor-help"
                    >
                      <span className="text-sm leading-none">{meta.icon}</span>
                      <span className="hidden sm:inline text-[11px]">{label}</span>
                    </span>
                  );
                })}
              </div>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                <span>✅</span>
                <span>{t.none}</span>
              </span>
            )}
          </div>
        </div>
        
        <div className="mt-4 pt-3 border-t border-orange-100/80 flex justify-between items-center">
          <a href={r.map_url} target="_blank" rel="noreferrer" className="flex items-center text-xs sm:text-sm font-bold text-orange-600 hover:text-orange-700 transition">
            <IconMap /><span className="ml-1">Google Maps</span>
          </a>
          <button onClick={() => openReportModal(item)} className="text-xs sm:text-sm font-medium text-stone-400 hover:text-stone-700 transition underline underline-offset-4">
            {t.report_allergen}
          </button>
        </div>
      </div>
    </div>
  );
};


export default function App() {
  const [lang, setLang] = useState('zh');
  const t = dict[lang] || dict['zh']; 

  const [search, setSearch] = useState('');
  const [selectedStore, setSelectedStore] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  const [filters, setFilters] = useState({
    takeout: false, dine_in: false, open_now: false, distance: null, price: null, 
    cal: null, rating: null, halal: false, veg: false, low_carb: false, 
    high_protein: false, excludeAllergens: []
  });

  const [restaurants, setRestaurants] = useState(initialRestaurants);
  const [menuItems, setMenuItems] = useState(initialMenu);

  // States
  const [randomModalOpen, setRandomModalOpen] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [randomItem, setRandomItem] = useState(null);

  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportItem, setReportItem] = useState(null);
  const [selectedAllergens, setSelectedAllergens] = useState([]);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newStore, setNewStore] = useState('');
  const [newMeal, setNewMeal] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState('');

  // Compute Filtered Data safely
  const filteredData = useMemo(() => {
    return menuItems.filter(item => {
      const r = restaurants.find(res => res.id === item.r_id) || { name_zh: '', name_en: '', dine_in: true, walk_time_mins: 5, rating: 4.0 };
      
      const matchStore = selectedStore === 'all' || item.r_id === selectedStore;
      const matchCategory = matchesFoodCategory(item, selectedCategory);
      const keyword = search.toLowerCase();
      const searchFields = [
        item.name_zh, item.name_en, item.name_vi, item.name_id, item.desc_zh, item.desc_en, item.desc_vi, item.desc_id,
        r.name_zh, r.name_en, r.name_vi, r.name_id,
        ...(item.tags_zh || []), ...(item.tags_en || []), ...(item.tags_vi || []), ...(item.tags_id || [])
      ].filter(Boolean).map(s => s.toLowerCase());
      
      const matchSearch = !keyword || searchFields.some(f => f.includes(keyword));
      const matchTakeout = !filters.takeout || item.takeout;
      const matchDineIn = !filters.dine_in || r.dine_in;
      const matchOpen = !filters.open_now || item.open_now;
      
      const matchHalal = !filters.halal || item.halal;
      const matchVeg = !filters.veg || item.veg;
      const matchLowCarb = !filters.low_carb || item.low_carb;
      const matchHighProtein = !filters.high_protein || item.high_protein;

      const matchDistance = !filters.distance || r.walk_time_mins <= filters.distance;
      const matchPrice = !filters.price || item.price <= filters.price;
      const matchRating = !filters.rating || r.rating >= filters.rating;
      
      const calStr = String(item.cal || "0");
      const calParts = calStr.split('-');
      const upperCal = parseInt(calParts[1]) || parseInt(calParts[0]) || 0;
      const matchCal = !filters.cal || upperCal <= filters.cal;

      const itemAllergens = Array.isArray(item.allergens) ? item.allergens : [];
      const hasExcludedAllergen = filters.excludeAllergens.some(excluded => 
        itemAllergens.some(a => excluded.includes(a))
      );
      const matchAllergens = !hasExcludedAllergen;

      return matchStore && matchCategory && matchSearch && matchTakeout && matchDineIn && matchOpen && 
             matchHalal && matchVeg && matchLowCarb && matchHighProtein &&
             matchDistance && matchPrice && matchRating && matchCal && matchAllergens;
    });
  }, [menuItems, search, selectedStore, selectedCategory, filters, restaurants]);

  // Actions
  const toggleFilter = (key) => setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  const setFilterValue = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));
  const toggleExcludeAllergen = (allergen) => {
    setFilters(prev => {
      const exists = prev.excludeAllergens.includes(allergen);
      return {
        ...prev,
        excludeAllergens: exists
          ? prev.excludeAllergens.filter(a => a !== allergen)
          : [...prev.excludeAllergens, allergen]
      };
    });
  };
  const resetFilters = () => {
    setSelectedStore('all');
    setSelectedCategory('all');
    setFilters({ takeout: false, dine_in: false, open_now: false, distance: null, price: null, cal: null, rating: null, halal: false, veg: false, low_carb: false, high_protein: false, excludeAllergens: [] });
  };

  const handleAutoAdd = async () => {
    if (!newStore.trim() || !newMeal.trim() || !newPrice) return;
    setIsGenerating(true);
    setGenError('');

    const prompt = `Evaluate this food item:\nStore: ${newStore}\nMeal: ${newMeal}\nPrice: ${newPrice}\nEstimate its calories (format "MIN-MAX", e.g. "400-500"), identify allergens from this EXACT list if present: ['大豆', '小麥麩質', '花生', '甲殼類', '牛奶', '堅果', '芝麻', '魚類']. Generate a brief appetizing description in Traditional Chinese (zh), English (en), Vietnamese (vi), Indonesian (id). Generate 2 short tags for each language (e.g. ['麵食', '辣']). Determine boolean flags: halal (no pork/alcohol), veg (vegetarian), low_carb (low carbohydrate), high_protein (high protein).`;

    const payload = {
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            desc_zh: { type: "STRING" }, desc_en: { type: "STRING" }, desc_vi: { type: "STRING" }, desc_id: { type: "STRING" },
            cal: { type: "STRING" },
            allergens: { type: "ARRAY", items: { type: "STRING" } },
            tags_zh: { type: "ARRAY", items: { type: "STRING" } }, tags_en: { type: "ARRAY", items: { type: "STRING" } },
            tags_vi: { type: "ARRAY", items: { type: "STRING" } }, tags_id: { type: "ARRAY", items: { type: "STRING" } },
            halal: { type: "BOOLEAN" }, veg: { type: "BOOLEAN" }, low_carb: { type: "BOOLEAN" }, high_protein: { type: "BOOLEAN" }
          },
          required: ["desc_zh", "desc_en", "desc_vi", "desc_id", "cal", "allergens", "tags_zh", "tags_en", "tags_vi", "tags_id", "halal", "veg", "low_carb", "high_protein"]
        }
      }
    };

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=`;

    try {
      const res = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('API Error');
      const result = await res.json();
      
      if (result.candidates && result.candidates[0].content?.parts?.[0]?.text) {
        const generatedData = JSON.parse(result.candidates[0].content.parts[0].text);
        
        let r_id = restaurants.find(r => r.name_zh === newStore || r.name_en === newStore)?.id;
        if (!r_id) {
          r_id = 'r_custom_' + Date.now();
          setRestaurants(prev => [...prev, { id: r_id, name_zh: newStore, name_en: newStore, name_vi: newStore, name_id: newStore, walk_time_mins: 5, map_url: '#', rating: 4.5, dine_in: true }]);
        }

        const newItem = {
          id: 'm_custom_' + Date.now(),
          r_id,
          name_zh: newMeal, name_en: newMeal, name_vi: newMeal, name_id: newMeal,
          price: Number(newPrice), takeout: true, open_now: true,
          ...generatedData
        };

        setMenuItems(prev => [newItem, ...prev]);
        setAddModalOpen(false);
        setNewStore(''); setNewMeal(''); setNewPrice('');
      } else {
        throw new Error("Invalid format");
      }
    } catch (err) {
      setGenError(t.error_gen || 'Failed to generate API Key needed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const rollDice = () => {
    if (filteredData.length === 0) return;
    setRandomModalOpen(true);
    setRolling(true);
    
    let rollCount = 0;
    const interval = setInterval(() => {
      setRandomItem(filteredData[Math.floor(Math.random() * filteredData.length)]);
      rollCount++;
      if (rollCount >= 15) {
        clearInterval(interval);
        setRolling(false);
      }
    }, 100);
  };

  const openReportModal = (item) => {
    setReportItem(item);
    const existingKeys = ALLERGEN_META
      .filter(opt => Array.isArray(item.allergens) && item.allergens.some(a => a.includes(opt.key)))
      .map(opt => opt.key);
    setSelectedAllergens(existingKeys);
    setReportModalOpen(true);
  };

  const submitReport = () => {
    if (!reportItem) return;
    setMenuItems(prev => prev.map(item => 
      item.id === reportItem.id ? { ...item, allergens: Array.from(new Set([...(item.allergens || []), ...selectedAllergens])) } : item
    ));
    setReportModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-stone-800 font-sans selection:bg-orange-200 relative overflow-x-hidden">
      {/* Warm Ambient Background Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-200/35 rounded-full blur-3xl" />
        <div className="absolute top-1/4 -right-24 w-96 h-96 bg-amber-200/35 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-rose-200/25 rounded-full blur-3xl" />

        {/* Corner Food Illustrations */}
        <div className="absolute top-16 -left-6 sm:left-4 w-32 sm:w-44 md:w-52 opacity-55 sm:opacity-85 -rotate-12 transition-transform duration-700">
          <IllustrationNoodleBowl />
        </div>
        <div className="absolute top-20 -right-6 sm:right-6 w-28 sm:w-36 md:w-44 opacity-55 sm:opacity-85 rotate-12 transition-transform duration-700">
          <IllustrationBobaTea />
        </div>
        <div className="hidden md:block absolute bottom-6 left-4 w-40 lg:w-48 opacity-80 -rotate-6">
          <IllustrationOnigiri />
        </div>
        <div className="hidden md:block absolute bottom-20 right-16 w-40 lg:w-48 opacity-80 rotate-6">
          <IllustrationSteamer />
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-orange-100 sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex justify-between items-center">
            <div className="font-black text-2xl tracking-tight text-stone-800 flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 text-white flex items-center justify-center text-lg shadow-md shadow-orange-200">
                🍜
              </span>
              <span>
                Eat<span className="text-orange-500 ml-1">蝦米</span>
              </span>
            </div>
            <div className="flex items-center bg-orange-50/90 p-1 rounded-xl border border-orange-100 gap-1">
              {[
                { code: 'zh', flag: '🇹🇼', label: '繁中' },
                { code: 'en', flag: '🇺🇸', label: 'EN' },
                { code: 'vi', flag: '🇻🇳', label: 'VI' },
                { code: 'id', flag: '🇮🇩', label: 'ID' }
              ].map(l => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                    lang === l.code
                      ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
                      : 'text-stone-500 hover:text-orange-600 hover:bg-white/80'
                  }`}
                >
                  <span className="text-sm leading-none">{l.flag}</span>
                  <span>{l.label}</span>
                </button>
              ))}
            </div>
          </div>
        </header>

        <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 flex-1">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100/80 text-orange-700 text-xs sm:text-sm font-bold mb-4 border border-orange-200/70 shadow-sm">
              <span>✨</span>
              <span>彰化師大周邊美食指南</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-stone-800 mb-7 tracking-tight">
              {t.title}
            </h1>
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-orange-400 group-focus-within:text-orange-600 transition-colors">
                <IconSearch />
              </div>
              <input 
                type="text" 
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-14 pr-6 py-4 sm:py-5 rounded-full border-2 border-orange-100 bg-white/95 backdrop-blur-sm text-stone-800 text-base sm:text-lg font-medium placeholder-stone-400 focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-200/60 shadow-lg shadow-orange-100/60 transition-all"
              />
            </div>
          </div>

          {/* Visual Food Category Icon Bar */}
          <div className="max-w-4xl mx-auto mb-7">
            <div className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 overflow-x-auto pb-2 px-1">
              {FOOD_CATEGORIES.map(cat => {
                const isActive = selectedCategory === cat.id;
                const catLabel = lang === 'id' ? cat.id_lang : (cat[lang] || cat.zh);
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex flex-col items-center justify-center min-w-[78px] sm:min-w-[88px] px-3 py-2.5 rounded-2xl border transition-all shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-b from-orange-500 to-rose-500 border-orange-500 text-white shadow-lg shadow-orange-200/70 -translate-y-0.5'
                        : 'bg-white/90 border-orange-100 text-stone-600 hover:bg-orange-50 hover:border-orange-200 hover:-translate-y-0.5'
                    }`}
                  >
                    <span className={`w-10 h-10 rounded-full flex items-center justify-center text-2xl mb-1 transition-transform ${
                      isActive ? 'bg-white/20 scale-110' : 'bg-orange-50'
                    }`}>
                      {cat.icon}
                    </span>
                    <span className="text-xs font-extrabold whitespace-nowrap">{catLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Section */}
          <div className="max-w-4xl mx-auto mb-10">
            
            {/* Top Quick Actions */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedStore}
                  onChange={(e) => setSelectedStore(e.target.value)}
                  className="px-4 py-2 rounded-full text-sm font-bold bg-white border border-orange-200 text-stone-700 hover:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 transition shadow-sm cursor-pointer"
                >
                  <option value="all">🏪 {t.all_stores} ({menuItems.length})</option>
                  {restaurants.map(r => {
                    const count = menuItems.filter(m => m.r_id === r.id).length;
                    if (count === 0) return null;
                    const label = r[`name_${lang}`] || r.name_zh;
                    return <option key={r.id} value={r.id}>{label} ({count})</option>;
                  })}
                </select>
                <button onClick={() => toggleFilter('open_now')} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition border ${filters.open_now ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-200' : 'bg-white border-orange-100 text-stone-600 hover:bg-orange-50 hover:border-orange-200'}`}>
                  <span>🟢</span><span>{t.open_now}</span>
                </button>
                <button onClick={() => toggleFilter('dine_in')} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition border ${filters.dine_in ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-200' : 'bg-white border-orange-100 text-stone-600 hover:bg-orange-50 hover:border-orange-200'}`}>
                  <span>🪑</span><span>{t.dine_in}</span>
                </button>
                <button onClick={() => toggleFilter('takeout')} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition border ${filters.takeout ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-200' : 'bg-white border-orange-100 text-stone-600 hover:bg-orange-50 hover:border-orange-200'}`}>
                  <span>🛍️</span><span>{t.takeout}</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-orange-600 bg-orange-100/70 px-3 py-1.5 rounded-full">
                  {filteredData.length} {t.items_count}
                </span>
                <button onClick={() => setAddModalOpen(true)} className="flex items-center px-4 py-2 rounded-full text-sm font-bold transition border bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 shadow-sm">
                  <IconPlus /><span className="ml-1">{t.add_item}</span>
                </button>
                <button onClick={resetFilters} className="px-4 py-2 text-sm font-semibold text-stone-400 hover:text-stone-700 transition border border-transparent hover:border-orange-100 rounded-full">
                  {t.reset}
                </button>
                <button onClick={() => setShowAdvanced(!showAdvanced)} className={`flex items-center px-4 py-2 rounded-full text-sm font-bold transition border ${showAdvanced ? 'bg-orange-100 border-orange-300 text-orange-700' : 'bg-white border-orange-100 text-stone-600 hover:bg-orange-50'}`}>
                  <IconFilter /><span className="ml-2">{t.advanced_filters}</span>
                </button>
              </div>
            </div>

            {/* Advanced Filter Panel */}
            {showAdvanced && (
              <div className="bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-xl shadow-orange-100/50 border border-orange-100 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 animate-in slide-in-from-top-4 duration-300">
                
                <div>
                  <FilterGroup title={t.distance} currentVal={filters.distance} onChange={(v) => setFilterValue('distance', v)} options={[
                    { label: t.any, value: null }, { label: t.min_3, value: 3 }, { label: t.min_5, value: 5 }, { label: t.min_10, value: 10 }
                  ]} />
                  <FilterGroup title={t.price} currentVal={filters.price} onChange={(v) => setFilterValue('price', v)} options={[
                    { label: t.any, value: null }, { label: t.under_100, value: 100 }, { label: t.under_150, value: 150 }, { label: t.under_200, value: 200 }
                  ]} />
                  <FilterGroup title={t.calories} currentVal={filters.cal} onChange={(v) => setFilterValue('cal', v)} options={[
                    { label: t.any, value: null }, { label: t.cal_400, value: 400 }, { label: t.cal_600, value: 600 }, { label: t.cal_800, value: 800 }
                  ]} />
                  <FilterGroup title={t.rating} currentVal={filters.rating} onChange={(v) => setFilterValue('rating', v)} options={[
                    { label: t.any, value: null }, { label: t.rating_4, value: 4.0 }, { label: t.rating_4_5, value: 4.5 }
                  ]} />
                </div>

                <div>
                  <div className="mb-5">
                    <div className="text-sm font-bold text-stone-600 mb-2">{t.nutrition}</div>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => toggleFilter('halal')} className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors border ${filters.halal ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-200' : 'bg-orange-50/50 border-orange-100 text-stone-600 hover:bg-emerald-50 hover:border-emerald-200'}`}>
                        <span>☪️</span><span>{t.halal}</span>
                      </button>
                      <button onClick={() => toggleFilter('veg')} className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors border ${filters.veg ? 'bg-emerald-100 border-emerald-400 text-emerald-800' : 'bg-orange-50/50 border-orange-100 text-stone-600 hover:bg-emerald-50 hover:border-emerald-200'}`}>
                        <span>🌿</span><span>{t.veg}</span>
                      </button>
                      <button onClick={() => toggleFilter('low_carb')} className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors border ${filters.low_carb ? 'bg-amber-100 border-amber-400 text-amber-800' : 'bg-orange-50/50 border-orange-100 text-stone-600 hover:bg-amber-50 hover:border-amber-200'}`}>
                        <span>🥑</span><span>{t.low_carb}</span>
                      </button>
                      <button onClick={() => toggleFilter('high_protein')} className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors border ${filters.high_protein ? 'bg-rose-100 border-rose-400 text-rose-800' : 'bg-orange-50/50 border-orange-100 text-stone-600 hover:bg-rose-50 hover:border-rose-200'}`}>
                        <span>💪</span><span>{t.high_protein}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mb-5">
                    <div className="text-sm font-bold text-rose-600 mb-2 flex items-center">
                      <IconAlert /><span className="ml-1">{t.exclude_allergens}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {ALLERGEN_META.map(opt => {
                        const isExcluded = filters.excludeAllergens.includes(opt.key);
                        const label = opt[lang] || opt.zh;
                        return (
                          <button
                            key={opt.key}
                            onClick={() => toggleExcludeAllergen(opt.key)}
                            title={label}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border
                              ${isExcluded
                                ? 'bg-rose-500 border-rose-500 text-white shadow-sm' 
                                : 'bg-white border-orange-100 text-stone-600 hover:bg-rose-50 hover:border-rose-200'}`}
                          >
                            <span className="text-sm leading-none">{opt.icon}</span>
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Results */}
          {filteredData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData.map(item => <FoodCard key={item.id} item={item} lang={lang} t={t} restaurants={restaurants} openReportModal={openReportModal} />)}
            </div>
          ) : (
            <div className="text-center text-stone-500 py-20 font-medium text-lg bg-white/80 rounded-3xl border border-orange-100 shadow-sm">
              <div className="text-4xl mb-3">🍽️</div>
              {t.no_results}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center text-stone-400 text-sm py-8 max-w-3xl mx-auto px-6 border-t border-orange-100/80 w-full">
          {t.disclaimer}
        </footer>
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={rollDice}
        disabled={filteredData.length === 0}
        title={t.rolling}
        className={`fixed bottom-7 right-7 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 z-40
          ${filteredData.length === 0 ? 'bg-stone-300 text-stone-500 cursor-not-allowed' : 'bg-gradient-to-br from-orange-400 via-orange-500 to-rose-500 hover:shadow-orange-400/50 ring-4 ring-white'}`}
      >
        <IconDice />
      </button>

      {/* Random Gacha Modal */}
      {randomModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
          <div className="bg-[#FFFBF5] rounded-3xl w-full max-w-md shadow-2xl border border-orange-100 overflow-hidden animate-in fade-in zoom-in duration-200 relative">
            <button onClick={() => setRandomModalOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 z-10 p-1 rounded-full hover:bg-orange-100/60 transition">
              <IconX />
            </button>
            <div className="p-8 text-center bg-gradient-to-b from-orange-100/70 to-[#FFFBF5]">
              <div className={`mx-auto w-16 h-16 bg-gradient-to-br from-orange-400 to-rose-500 text-white rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-orange-200 ${rolling ? 'animate-spin' : 'animate-bounce'}`}>
                <IconDice />
              </div>
              <h2 className="text-2xl font-black mb-1 text-stone-800">{rolling ? t.rolling : t.title}</h2>
              {randomItem && !rolling && (
                 <div className="text-orange-600 font-bold">{t.recommended}</div>
              )}
            </div>
            
            <div className="px-6 pb-6">
               {randomItem ? (
                 <div className={`transition-opacity duration-300 ${rolling ? 'opacity-50 blur-sm pointer-events-none' : 'opacity-100'}`}>
                    <FoodCard item={randomItem} lang={lang} t={t} restaurants={restaurants} openReportModal={openReportModal} />
                 </div>
               ) : null}
            </div>

            {!rolling && (
              <div className="p-4 border-t border-orange-100 bg-white/80 flex justify-center">
                 <button onClick={rollDice} className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-2.5 rounded-full shadow-md shadow-orange-200 transition">
                   {t.pick_again}
                 </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Item Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-orange-100 overflow-hidden animate-in fade-in zoom-in duration-200 relative">
            <button onClick={() => setAddModalOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 z-10 p-1 rounded-full hover:bg-orange-50 transition">
              <IconX />
            </button>
            <div className="p-6 border-b border-orange-100 bg-orange-50/40">
              <h2 className="text-xl font-extrabold text-stone-800 flex items-center">
                <span className="text-orange-500 mr-2"><IconPlus /></span>
                <span>{t.add_item}</span>
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1.5">{t.store_name}</label>
                <input type="text" value={newStore} onChange={e => setNewStore(e.target.value)} className="w-full bg-orange-50/30 border border-orange-200 rounded-xl px-4 py-2.5 text-stone-800 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-200 transition" />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1.5">{t.meal_name}</label>
                <input type="text" value={newMeal} onChange={e => setNewMeal(e.target.value)} className="w-full bg-orange-50/30 border border-orange-200 rounded-xl px-4 py-2.5 text-stone-800 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-200 transition" />
              </div>
              <div>
                <label className="block text-sm font-bold text-stone-600 mb-1.5">{t.price_input}</label>
                <input type="number" value={newPrice} onChange={e => setNewPrice(e.target.value)} className="w-full bg-orange-50/30 border border-orange-200 rounded-xl px-4 py-2.5 text-stone-800 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-200 transition" />
              </div>
              {genError && <div className="text-rose-500 text-sm font-medium">{genError}</div>}
            </div>
            <div className="p-4 bg-orange-50/30 border-t border-orange-100 flex justify-end">
              <button 
                onClick={handleAutoAdd}
                disabled={isGenerating || !newStore || !newMeal || !newPrice}
                className={`px-6 py-2.5 rounded-xl font-bold flex items-center transition ${isGenerating || !newStore || !newMeal || !newPrice ? 'bg-stone-200 text-stone-400 cursor-not-allowed' : 'bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white shadow-md shadow-orange-200'}`}
              >
                {isGenerating ? (
                  <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>{t.generating}</>
                ) : (
                  <>{t.auto_eval_add}</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Allergen Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl border border-orange-100 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-orange-100 bg-rose-50/40">
              <h2 className="text-xl font-extrabold flex items-center text-stone-800">
                <span className="text-rose-500 mr-2"><IconAlert /></span>
                <span>{t.report_title}</span>
              </h2>
              <p className="text-sm text-stone-500 mt-2 leading-relaxed">{t.report_desc}</p>
            </div>
            <div className="p-6 space-y-2.5">
              {ALLERGEN_META.map(opt => {
                const isChecked = selectedAllergens.includes(opt.key);
                const label = opt[lang] || opt.zh;
                return (
                  <label key={opt.key} className="flex items-center space-x-3 cursor-pointer group p-1.5 rounded-xl hover:bg-orange-50/60 transition">
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors
                      ${isChecked ? 'bg-orange-500 border-orange-500 text-white' : 'border-orange-200 bg-orange-50/30 group-hover:border-orange-400'}`}>
                      {isChecked && <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none"><path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </div>
                    <span className="text-lg leading-none">{opt.icon}</span>
                    <span className="text-stone-700 font-semibold text-sm">{label}</span>
                    <input 
                      type="checkbox" 
                      className="hidden"
                      checked={isChecked}
                      onChange={(e) => {
                        if (e.target.checked) setSelectedAllergens([...selectedAllergens, opt.key]);
                        else setSelectedAllergens(selectedAllergens.filter(a => a !== opt.key));
                      }}
                    />
                  </label>
                );
              })}
            </div>
            <div className="p-4 bg-orange-50/30 border-t border-orange-100 flex space-x-3">
              <button 
                onClick={() => setReportModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl font-bold text-stone-500 hover:text-stone-700 hover:bg-orange-100/50 transition bg-white border border-orange-100"
              >
                {t.cancel}
              </button>
              <button 
                onClick={submitReport}
                className="flex-1 py-2.5 rounded-xl font-bold text-white bg-orange-500 hover:bg-orange-600 shadow-md shadow-orange-200 transition"
              >
                {t.submit}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

