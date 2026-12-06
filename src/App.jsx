import React, { useState, useMemo, useEffect, useRef } from 'react';

// --- SVGs & Icons ---
const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const IconDice = () => <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M12 12h.01"/><path d="M8 8h.01"/><path d="M16 16h.01"/><path d="M16 8h.01"/><path d="M8 16h.01"/></svg>;
const IconMap = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
const IconAlert = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>;
const IconX = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const IconFilter = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;
const IconPlus = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>;
const IconHeart = ({ filled }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
  </svg>
);
const IconUser = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;

// Restore missing component wrapper around the noodle bowl SVG paths
const IllustrationNoodleBowl = () => (
  <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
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

// --- Apple Emoji Dish Theme Matcher ---
const getDishEmojiTheme = (item) => {
  const text = `${item.name_zh || ''} ${(item.tags_zh || []).join(' ')}`;

  if (text.includes('薯條') || text.includes('薯餅')) {
    return { main: '🍟', sub: '✨', bg: 'from-yellow-100/85 via-amber-50 to-orange-50/70' };
  }
  if (text.includes('地瓜') || text.includes('芋頭') || text.includes('芋條') || text.includes('芋粿')) {
    return { main: '🍠', sub: '✨', bg: 'from-orange-100/80 via-amber-50 to-yellow-50/70' };
  }
  if (text.includes('杏鮑菇') || text.includes('四季豆') || text.includes('青椒') || text.includes('花椰菜') || text.includes('玉米筍')) {
    return { main: '🥦', sub: '✨', bg: 'from-emerald-100/80 via-green-50 to-lime-50/70' };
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
  if (text.includes('鱸魚') || text.includes('鱈魚') || text.includes('土魠') || text.includes('𩵚魠')) {
    return { main: '🐟', sub: text.includes('羹') ? '🍲' : (text.includes('飯') ? '🍚' : '🍋'), bg: 'from-sky-100/80 via-cyan-50 to-amber-50/60' };
  }
  if (text.includes('花枝') || text.includes('魷魚')) {
    return { main: '🦑', sub: '🍲', bg: 'from-sky-100/75 via-indigo-50 to-amber-50/60' };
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
  if (text.includes('大蝦') || text.includes('鮮蝦') || text.includes('蝦仁') || text.includes('海鮮')) {
    return { main: text.includes('麵') ? '🍜' : (text.includes('羹') ? '🍲' : '🍤'), sub: '🍤', bg: 'from-sky-100/75 via-cyan-50 to-amber-50/70' };
  }
  if (text.includes('羹')) {
    return { main: '🍲', sub: text.includes('羊') ? '🥩' : '🥢', bg: 'from-amber-100/80 via-orange-50 to-yellow-50/70' };
  }
  if (text.includes('咖哩')) {
    return { main: '🍛', sub: '✨', bg: 'from-amber-200/70 via-yellow-50 to-orange-50/80' };
  }
  if (text.includes('牛排')) {
    return { main: '🥩', sub: '🍚', bg: 'from-rose-100/80 via-red-50 to-amber-50/70' };
  }
  if (text.includes('唐揚雞') || text.includes('G排') || text.includes('雞腿') || text.includes('雞翅') || text.includes('香酥雞') || text.includes('三杯嫩雞') || text.includes('鹽酥雞') || text.includes('雞排') || text.includes('三角骨') || text.includes('雞皮') || text.includes('雞胗') || text.includes('雞心') || text.includes('七里香')) {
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
  if (text.includes('鍋')) {
    const sub = text.includes('牛奶')
      ? '🥛'
      : (text.includes('泡菜') || text.includes('辣')
        ? '🌶️'
        : (text.includes('海鮮') || text.includes('海陸')
          ? '🍤'
          : (text.includes('素食') ? '🥬' : (text.includes('牛') ? '🥩' : '♨️'))));
    return { main: '🍲', sub, bg: 'from-orange-100/85 via-amber-50 to-rose-50/65' };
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
      return (text.includes('湯') || text.includes('羹') || text.includes('鍋')) && !text.includes('湯麵') && !text.includes('拌麵') && !text.includes('湯餃') && !text.includes('鍋燒');
    case 'sides':
      return text.includes('小菜') || text.includes('單點') || text.includes('加購') || text.includes('抄手') || text.includes('水餃') || text.includes('雞蛋仔') || text.includes('點心') || text.includes('炸物') || text.includes('滷味');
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

const buildPinHeHotpotItems = () => {
  const r_id = 'ChIJJausjrQ5aTQRp5GSo0khp5U';
  const potNoteZh = '每鍋附白飯，辣度可選不辣／小辣／中辣／大辣。';
  const potNoteEn = 'Served with steamed rice; choose spice level (none/mild/medium/hot). ';
  const potNoteVi = 'Mỗi nồi kèm cơm trắng, chọn độ cay (không/ít/vừa/nhiều). ';
  const potNoteId = 'Termasuk nasi putih; pilih level pedas (tidak/ringan/sedang/ekstra). ';

  const noodleOptZh = '可任選意麵／油麵／冬粉／雞絲麵／烏龍麵／蒸煮麵（可選辣度，加麵+$10限加一次）。';
  const noodleOptEn = 'Choice of Yi noodles, oil noodles, vermicelli, chicken-thread noodles, udon, or steamed noodles (spice selectable; +$10 for 1 extra noodle). ';
  const noodleOptVi = 'Chọn 1 trong 6 loại sợi: mì Ý / mì dầu / miến / mì sợi gà / udon / mì hấp (chọn độ cay, thêm mì +$10 tối đa 1 lần). ';
  const noodleOptId = 'Pilihan 6 jenis mie: mie pot / mie kuning / soun / misua / udon / mie kukus (pilih pedas, tambah mie +$10 maks 1x). ';

  const rows = [
    // 一、小火鍋（每鍋附白飯）
    ['ph1', '牛肉豆腐鍋', 'Beef & Tofu Mini Hotpot', 'Lẩu Bò Đậu Hũ', 'Hotpot Sapi & Tahu', 100, '680-820', ['大豆'], ['小火鍋', '含牛', '附白飯'], ['Hotpot', 'Beef'], ['Lẩu mini', 'Thịt bò'], ['Hotpot', 'Sapi'], false, false, true, `${potNoteZh}鮮嫩牛肉片搭配滑嫩豆腐與豐富火鍋配料，熱呼呼超飽足。`, `${potNoteEn}Tender beef slices, soft tofu, and hearty hotpot toppings in savory broth.`, `${potNoteVi}Thịt bò mềm, đậu hũ và nhiều topping lẩu trong nước dùng nóng hổi.`, `${potNoteId}Irisan daging sapi empuk, tahu lembut, dan isian hotpot lengkap.`],
    ['ph2', '大腸臭臭鍋', 'Intestine & Stinky Tofu Hotpot', 'Lẩu Đậu Hũ Thối Lòng Heo', 'Hotpot Tahu Bau & Usus Babi', 100, '720-860', ['大豆'], ['小火鍋', '招牌', '附白飯'], ['Hotpot', 'Signature'], ['Lẩu mini', 'Đặc trưng'], ['Hotpot', 'Andalan'], false, false, true, `${potNoteZh}經典台式人氣招牌！入味軟Q大腸與吸汁臭豆腐越煮越香。`, `${potNoteEn}Taiwanese classic! Savory braised pork intestine and juicy stinky tofu.`, `${potNoteVi}Món lẩu kinh điển Đài Loan với lòng heo mềm và đậu hũ thối thấm vị.`, `${potNoteId}Klasik Taiwan! Usus babi empuk dan tahu bau meresap kuah gurih.`],
    ['ph3', '酸白菜鍋', 'Pickled Napa Cabbage Hotpot', 'Lẩu Cải Thảo Muối Chua', 'Hotpot Sawi Putih Asam', 100, '620-760', ['大豆'], ['小火鍋', '酸香', '附白飯'], ['Hotpot', 'Pickled Veg'], ['Lẩu mini', 'Cải chua'], ['Hotpot', 'Sawi Asam'], false, false, true, `${potNoteZh}自然發酵的爽口酸白菜湯頭，酸香開胃又解膩。`, `${potNoteEn}Tangy, appetizing naturally fermented pickled napa cabbage hotpot broth.`, `${potNoteVi}Nước lẩu cải thảo muối chua thanh mát, cực kỳ kích thích vị giác.`, `${potNoteId}Kuah sawi putih fermentasi asam segar yang menggugah selera.`],
    ['ph4', '牛奶火鍋', 'Creamy Milk Mini Hotpot', 'Lẩu Sữa Béo Thơm', 'Hotpot Kuah Susu Creamy', 100, '740-880', ['牛奶', '大豆'], ['小火鍋', '牛奶鍋', '附白飯'], ['Hotpot', 'Milk Broth'], ['Lẩu mini', 'Nước sữa'], ['Hotpot', 'Kuah Susu'], false, false, true, `${potNoteZh}香濃滑順的溫潤牛奶湯底，搭配鮮蔬與肉片奶香四溢。`, `${potNoteEn}Rich, velvety milk broth simmered with veggies, tofu, and tender meat.`, `${potNoteVi}Nước lẩu sữa béo mịn thơm ngậy kết hợp rau củ và thịt mềm.`, `${potNoteId}Kuah susu creamy hangat dan gurih dengan sayuran serta irisan daging.`],
    ['ph5', '豬肉豆腐鍋', 'Pork & Tofu Mini Hotpot', 'Lẩu Thịt Heo Đậu Hũ', 'Hotpot Babi & Tahu', 90, '640-780', ['大豆'], ['小火鍋', '平價', '附白飯'], ['Hotpot', 'Pork'], ['Lẩu mini', 'Thịt heo'], ['Hotpot', 'Babi'], false, false, true, `${potNoteZh}只要$90的超值個人小火鍋！嫩豬肉片、豆腐與時蔬一次滿足。`, `${potNoteEn}Great-value $90 personal hotpot with tender pork slices, tofu, and greens.`, `${potNoteVi}Lẩu cá nhân siêu tiết kiệm chỉ $90 gồm thịt heo, đậu hũ và rau xanh.`, `${potNoteId}Hotpot personal hemat $90 berisi irisan babi empuk, tahu, dan sayuran.`],
    ['ph6', '海鮮豆腐鍋', 'Seafood & Tofu Mini Hotpot', 'Lẩu Hải Sản Đậu Hũ', 'Hotpot Seafood & Tahu', 95, '580-720', ['甲殼類', '魚類', '大豆'], ['小火鍋', '海鮮', '附白飯'], ['Hotpot', 'Seafood'], ['Lẩu mini', 'Hải sản'], ['Hotpot', 'Seafood'], false, false, true, `${potNoteZh}鮮蝦、蛤蜊、魷魚與嫩豆腐煮出清甜海味湯頭。`, `${potNoteEn}Sweet seafood broth brimming with shrimp, clams, squid, and soft tofu.`, `${potNoteVi}Tôm, nghêu, mực và đậu hũ tạo nên nồi lẩu hải sản ngọt thanh.`, `${potNoteId}Kuah seafood segar berisi udang, kerang, cumi, dan tahu lembut.`],
    ['ph7', '韓式泡菜鍋', 'Korean Kimchi Mini Hotpot', 'Lẩu Kim Chi Hàn Quốc', 'Hotpot Kimchi Korea', 95, '620-760', ['甲殼類', '魚類', '大豆'], ['小火鍋', '韓式', '辣'], ['Hotpot', 'Kimchi'], ['Lẩu mini', 'Kim chi'], ['Hotpot', 'Kimchi'], false, false, true, `${potNoteZh}酸辣過癮的韓式泡菜鍋，搭配白飯超下飯。`, `${potNoteEn}Zesty spicy Korean kimchi hotpot—warming, tangy, and hearty.`, `${potNoteVi}Lẩu kim chi Hàn Quốc chua cay đậm đà, ăn kèm cơm trắng cực đưa cơm.`, `${potNoteId}Hotpot kimchi Korea asam pedas hangat yang cocok disantap dengan nasi.`],
    ['ph8', '海陸綜合鍋', 'Surf & Turf Combo Hotpot', 'Lẩu Hải Lục Thập Cẩm', 'Hotpot Komplit Laut & Darat', 95, '660-800', ['甲殼類', '魚類', '大豆'], ['小火鍋', '海陸', '附白飯'], ['Hotpot', 'Combo'], ['Lẩu mini', 'Thập cẩm'], ['Hotpot', 'Komplit'], false, false, true, `${potNoteZh}一次享受鮮美海鮮與嫩肉片的雙重海陸饗宴，只要$95！`, `${potNoteEn}Best of both worlds with fresh seafood and tender meat for just $95!`, `${potNoteVi}Thưởng thức cả hải sản tươi và thịt mềm trong một nồi chỉ $95.`, `${potNoteId}Perpaduan lengkap seafood segar dan daging empuk hanya $95!`],
    ['ph9', '素食鍋', 'Vegetarian Mini Hotpot', 'Lẩu Chay Thanh Đạm', 'Hotpot Vegetarian', 90, '480-600', ['大豆'], ['小火鍋', '素食可', '附白飯'], ['Hotpot', 'Vegetarian'], ['Lẩu mini', 'Ăn chay'], ['Hotpot', 'Vegetarian'], true, false, false, `${potNoteZh}滿滿當季新鮮蔬菜、菇類與豆製品，清甜暖胃無負擔。`, `${potNoteEn}Hearty vegetarian hotpot packed with fresh seasonal greens, mushrooms, and tofu.`, `${potNoteVi}Lẩu chay đầy ắp rau xanh, nấm và đậu hũ thanh ngọt, ấm bụng.`, `${potNoteId}Hotpot vegetarian hangat kaya sayuran segar, jamur, dan aneka tahu.`],
    ['ph10', '薑母雞鍋', 'Ginger Sesame Chicken Hotpot', 'Lẩu Gà Nấu Gừng Dầu Mè', 'Hotpot Ayam Jahe Minyak Wijen', 110, '720-880', ['芝麻', '大豆'], ['小火鍋', '養生', '附白飯'], ['Hotpot', 'Ginger Chicken'], ['Lẩu mini', 'Gà gừng'], ['Hotpot', 'Ayam Jahe'], false, false, true, `${potNoteZh}老薑與麻油慢燉出溫補濃郁湯頭，天冷進補必吃！`, `${potNoteEn}Warming Taiwanese ginger and sesame oil chicken hotpot—perfect for chilly days.`, `${potNoteVi}Lẩu gà hầm gừng và dầu mè thơm nồng bổ dưỡng, giữ ấm cơ thể tuyệt vời.`, `${potNoteId}Hotpot ayam jahe dan minyak wijen hangat yang menyehatkan tubuh.`],

    // 二、麵單（鍋燒麵系列與特色麵食）
    ['ph11', '豬肉鍋燒麵（6種麵體任選）', 'Pork Pot-Simmered Noodles (6 Noodle Choices)', 'Mì Nấu Nồi Thịt Heo (6 Loại Sợi)', 'Mie Pot Daging Babi (6 Pilihan Mie)', 65, '500-640', ['小麥麩質', '大豆'], ['鍋燒麵', '平價'], ['Pot Noodles', 'Pork'], ['Mì nấu nồi', 'Thịt heo'], ['Mie Pot', 'Babi'], false, false, true, `${noodleOptZh}鮮嫩豬肉片搭配清甜鍋燒湯頭，學生最愛$65飽足價。`, `${noodleOptEn}Tender pork slices in comforting pot-simmered broth for just $65.`, `${noodleOptVi}Thịt heo mềm trong nước dùng thanh ngọt chỉ $65 rất tiết kiệm.`, `${noodleOptId}Irisan daging babi empuk dalam kuah pot gurih hanya $65.`],
    ['ph12', '海鮮鍋燒麵（6種麵體任選）', 'Seafood Pot-Simmered Noodles (6 Choices)', 'Mì Nấu Nồi Hải Sản (6 Loại Sợi)', 'Mie Pot Seafood (6 Pilihan Mie)', 65, '480-620', ['小麥麩質', '甲殼類', '魚類', '大豆'], ['鍋燒麵', '海鮮'], ['Pot Noodles', 'Seafood'], ['Mì nấu nồi', 'Hải sản'], ['Mie Pot', 'Seafood'], false, false, true, `${noodleOptZh}新鮮海味配料煮出甘甜湯底，只要$65就能吃到海鮮鍋燒麵！`, `${noodleOptEn}Fresh seafood toppings simmered in sweet savory broth for $65.`, `${noodleOptVi}Hải sản tươi ngon nấu cùng nước dùng ngọt thanh chỉ $65.`, `${noodleOptId}Aneka seafood segar dalam kuah mie pot gurih manis hanya $65.`],
    ['ph13', '大腸鍋燒麵（6種麵體任選）', 'Braised Intestine Pot Noodles (6 Choices)', 'Mì Nấu Nồi Lòng Heo (6 Loại Sợi)', 'Mie Pot Usus Babi (6 Pilihan Mie)', 65, '540-680', ['小麥麩質', '大豆'], ['鍋燒麵', '台味'], ['Pot Noodles', 'Intestine'], ['Mì nấu nồi', 'Lòng heo'], ['Mie Pot', 'Tradisional'], false, false, true, `${noodleOptZh}入味軟Q大腸搭配熱騰騰鍋燒湯麵，香氣十足。`, `${noodleOptEn}Savory braised pork intestine paired with hot pot-simmered noodles.`, `${noodleOptVi}Lòng heo kho mềm kết hợp cùng mì nấu nồi nóng hổi đậm vị.`, `${noodleOptId}Usus babi semur empuk disajikan dengan mie kuah pot hangat.`],
    ['ph14', '牛奶鍋燒麵（6種麵體任選）', 'Creamy Milk Pot Noodles (6 Choices)', 'Mì Nấu Nồi Sữa Béo (6 Loại Sợi)', 'Mie Pot Kuah Susu (6 Pilihan Mie)', 75, '580-720', ['小麥麩質', '牛奶', '大豆'], ['鍋燒麵', '牛奶'], ['Pot Noodles', 'Milk'], ['Mì nấu nồi', 'Nước sữa'], ['Mie Pot', 'Kuah Susu'], false, false, true, `${noodleOptZh}香濃牛奶湯頭緊緊巴住麵條，奶控必點！`, `${noodleOptEn}Velvety creamy milk soup coating your favorite noodle choice.`, `${noodleOptVi}Nước dùng sữa béo thơm quyện đều sợi mì, cực kỳ hấp dẫn.`, `${noodleOptId}Kuah susu kental creamy yang membalut mie pilihan Anda.`],
    ['ph15', '泡菜鍋燒麵（6種麵體任選）', 'Kimchi Pot-Simmered Noodles (6 Choices)', 'Mì Nấu Nồi Kim Chi (6 Loại Sợi)', 'Mie Pot Kimchi (6 Pilihan Mie)', 65, '500-640', ['小麥麩質', '甲殼類', '魚類', '大豆'], ['鍋燒麵', '韓式', '辣'], ['Pot Noodles', 'Kimchi'], ['Mì nấu nồi', 'Kim chi'], ['Mie Pot', 'Kimchi'], false, false, true, `${noodleOptZh}酸辣開胃韓式泡菜融入鍋燒湯麵，只要$65超划算。`, `${noodleOptEn}Tangy, spicy Korean kimchi pot noodles at an unbeatable $65.`, `${noodleOptVi}Mì kim chi chua cay đậm đà nóng hổi chỉ $65.`, `${noodleOptId}Mie pot kuah kimchi Korea asam pedas hangat hanya $65.`],
    ['ph16', '牛肉片鍋燒麵（6種麵體任選）', 'Sliced Beef Pot Noodles (6 Choices)', 'Mì Nấu Nồi Thịt Bò (6 Loại Sợi)', 'Mie Pot Irisan Sapi (6 Pilihan Mie)', 75, '540-680', ['小麥麩質', '大豆'], ['鍋燒麵', '含牛'], ['Pot Noodles', 'Beef'], ['Mì nấu nồi', 'Thịt bò'], ['Mie Pot', 'Sapi'], false, false, true, `${noodleOptZh}鮮嫩牛肉片搭配熱呼呼鍋燒湯頭，高蛋白又暖胃。`, `${noodleOptEn}Tender beef slices simmered in steaming pot noodle broth.`, `${noodleOptVi}Thịt bò thái lát mềm ngon trong nước dùng mì nóng hổi.`, `${noodleOptId}Irisan daging sapi empuk dalam kuah mie pot hangat tinggi protein.`],
    ['ph17', '泡菜湯餃', 'Kimchi Dumpling Soup', 'Canh Há Cảo Kim Chi', 'Sup Pangsit Kimchi', 65, '460-580', ['小麥麩質', '甲殼類', '魚類', '大豆'], ['湯餃', '韓式', '辣'], ['Dumplings', 'Kimchi'], ['Há cảo', 'Kim chi'], ['Pangsit', 'Kimchi'], false, false, true, '可選辣度。飽滿水餃浸潤在酸辣韓式泡菜湯底中，暖心又開胃。', 'Spice selectable. Plump boiled dumplings served in tangy Korean kimchi broth.', 'Chọn độ cay. Há cảo đầy đặn trong nước dùng kim chi chua cay ấm bụng.', 'Pilih level pedas. Pangsit rebus dalam kuah kimchi Korea asam pedas segar.'],
    ['ph18', '豬肉湯餃', 'Pork Broth Dumpling Soup', 'Canh Há Cảo Thịt Heo', 'Sup Pangsit Daging Babi', 65, '460-580', ['小麥麩質', '大豆'], ['湯餃', '平價'], ['Dumplings', 'Pork'], ['Há cảo', 'Thịt heo'], ['Pangsit', 'Babi'], false, false, true, '可選辣度。鮮甜高湯搭配豬肉片與飽滿水餃，清爽飽足。', 'Spice selectable. Savory clear soup loaded with pork slices and plump dumplings.', 'Chọn độ cay. Nước dùng thanh ngọt kèm thịt heo và há cảo nóng hổi.', 'Pilih level pedas. Sup kaldu gurih dengan irisan babi dan pangsit lembut.'],
    ['ph19', '酸白菜豬肉麵', 'Pickled Cabbage & Pork Noodles', 'Mì Cải Thảo Chua Thịt Heo', 'Mie Sawi Asam & Daging Babi', 70, '520-650', ['小麥麩質', '大豆'], ['湯麵', '酸香'], ['Noodles', 'Pickled Veg'], ['Mì nước', 'Cải chua'], ['Mie Kuah', 'Sawi Asam'], false, false, true, '可選辣度，加麵+$10限加一次。酸爽開胃的酸白菜湯底配上嫩豬肉片與Q彈麵條。', 'Spice selectable (+$10 extra noodle). Tangy pickled cabbage broth with tender pork and noodles.', 'Chọn độ cay (thêm mì +$10). Nước dùng cải thảo muối chua thanh mát cùng thịt heo và mì dai.', 'Pilih pedas (tambah mie +$10). Kuah sawi putih asam segar dengan daging babi empuk dan mie.'],
    ['ph20', '薑母雞麵', 'Ginger Sesame Chicken Noodles', 'Mì Gà Nấu Gừng Dầu Mè', 'Mie Ayam Jahe Minyak Wijen', 80, '600-740', ['小麥麩質', '芝麻', '大豆'], ['湯麵', '養生'], ['Noodles', 'Ginger Chicken'], ['Mì nước', 'Gà gừng'], ['Mie Kuah', 'Ayam Jahe'], false, false, true, '可選辣度，加麵+$10限加一次。香濃麻油老薑雞湯搭配滑順麵條，暖身必吃！', 'Spice selectable (+$10 extra noodle). Aromatic ginger sesame chicken broth with chewy noodles.', 'Chọn độ cay (thêm mì +$10). Nước dùng gà hầm gừng dầu mè thơm nồng ăn kèm sợi mì mềm.', 'Pilih pedas (tambah mie +$10). Mie kuah ayam jahe minyak wijen harum dan menghangatkan.'],
    ['ph21', '麻辣乾拌麵', 'Spicy Mala Dry Noodles', 'Mì Trộn Cay Tê Tứ Xuyên', 'Mie Kering Mala Pedas', 70, '540-660', ['小麥麩質', '大豆', '芝麻'], ['拌麵', '辣'], ['Dry Noodles', 'Spicy Mala'], ['Mì trộn', 'Cay tê'], ['Mie Kering', 'Mala Pedas'], false, false, false, '可選辣度，加麵+$10限加一次。香麻帶勁的特製麻辣醬汁緊緊裹住麵條，愛辣必點。', 'Spice selectable (+$10 extra noodle). Chewy noodles tossed in numbing-spicy mala chili oil.', 'Chọn độ cay (thêm mì +$10). Sợi mì dai trộn sốt cay tê đậm đà cực kỳ kích thích.', 'Pilih pedas (tambah mie +$10). Mie kenyal diaduk saus mala pedas harum yang menggugah selera.'],
    ['ph22', '韓式辣醬味噌麵', 'Korean Chili Miso Noodles', 'Mì Sốt Tương Ớt Miso Hàn Quốc', 'Mie Miso Saus Cabai Korea', 70, '560-680', ['小麥麩質', '大豆', '芝麻'], ['湯麵', '韓式', '辣'], ['Noodles', 'Korean Miso'], ['Mì nước', 'Miso cay'], ['Mie Kuah', 'Miso Pedas'], false, false, false, '可選辣度，加麵+$10限加一次。甘醇味噌融合韓式微甜辣醬，濃郁獨特超涮嘴。', 'Spice selectable (+$10 extra noodle). Savory miso blended with sweet-spicy Korean gochujang.', 'Chọn độ cay (thêm mì +$10). Sốt miso đậm đà hòa quyện tương ớt Hàn Quốc cay ngọt độc đáo.', 'Pilih pedas (tambah mie +$10). Perpaduan miso gurih dan saus gochujang Korea manis pedas.'],

    // 三、單點小菜與火鍋配料
    ['ph23', '單點：高麗菜', 'Side: Fresh Cabbage', 'Gọi thêm: Bắp Cải', 'Tambahan: Kol Segar', 30, '45-65', [], ['小菜', '素食可'], ['Side', 'Veg'], ['Gọi thêm', 'Rau xanh'], ['Tambahan', 'Sayur'], true, true, false, '新鮮清甜高麗菜一份，加料更均衡。', 'Fresh sweet cabbage portion for your hotpot.', 'Phần bắp cải tươi giòn ngọt gọi thêm.', 'Porsi kol segar renyah untuk tambahan hotpot.'],
    ['ph24', '單點：大腸', 'Side: Braised Pork Intestine', 'Gọi thêm: Lòng Heo Kho', 'Tambahan: Usus Babi Semur', 50, '240-300', ['大豆'], ['小菜', '人氣'], ['Side', 'Intestine'], ['Gọi thêm', 'Lòng heo'], ['Tambahan', 'Tradisional'], false, true, true, '滷製入味軟Q的招牌大腸一份。', 'Savory soy-braised pork intestine add-on.', 'Một phần lòng heo kho mềm thơm gọi thêm.', 'Tambahan usus babi semur empuk dan gurih.'],
    ['ph25', '單點：泡菜', 'Side: Korean Kimchi', 'Gọi thêm: Kim Chi', 'Tambahan: Kimchi Korea', 30, '40-60', ['甲殼類', '魚類'], ['小菜', '韓式', '辣'], ['Side', 'Kimchi'], ['Gọi thêm', 'Kim chi'], ['Tambahan', 'Kimchi'], false, true, false, '酸辣開胃韓式泡菜一份。', 'Tangy crunchy Korean kimchi side order.', 'Một phần kim chi Hàn Quốc chua cay giòn ngon.', 'Tambahan kimchi Korea asam pedas renyah.'],
    ['ph26', '單點：豆皮', 'Side: Fried Tofu Skin', 'Gọi thêm: Tàu Hũ Ky', 'Tambahan: Kulit Tahu Goreng', 30, '160-210', ['大豆'], ['小菜', '素食可'], ['Side', 'Tofu Skin'], ['Gọi thêm', 'Tàu hũ ky'], ['Tambahan', 'Kulit Tahu'], true, true, true, '吸飽火鍋湯汁最對味的經典炸豆皮。', 'Flaky fried tofu skin that soaks up delicious broth.', 'Tàu hũ ky chiên thấm đẫm nước lẩu béo thơm.', 'Kulit tahu goreng renyah yang meresap kuah hotpot.'],
    ['ph27', '單點：臭豆腐', 'Side: Braised Stinky Tofu', 'Gọi thêm: Đậu Hũ Thối', 'Tambahan: Tahu Bau', 30, '150-200', ['大豆'], ['小菜', '素食可'], ['Side', 'Stinky Tofu'], ['Gọi thêm', 'Đậu hũ thối'], ['Tambahan', 'Tahu'], true, true, true, '越煮越香、孔隙吸滿湯汁的招牌臭豆腐。', 'Signature savory stinky tofu bursting with broth.', 'Đậu hũ thối đặc trưng thấm nước dùng thơm lừng.', 'Tahu bau andalan yang penuh resapan kuah gurih.'],
    ['ph28', '單點：傳統豆腐', 'Side: Traditional Firm Tofu', 'Gọi thêm: Đậu Hũ Truyền Thống', 'Tambahan: Tahu Putih Tradisional', 10, '80-110', ['大豆'], ['小菜', '素食可', '銅板價'], ['Side', 'Tofu'], ['Gọi thêm', 'Đậu hũ'], ['Tambahan', 'Tahu'], true, true, true, '只要$10！豆香濃郁的滑嫩傳統板豆腐。', 'Only $10! Classic silky firm tofu.', 'Chỉ $10! Đậu hũ truyền thống mềm thơm đậm vị đậu.', 'Hanya $10! Tahu tradisional lembut kaya protein nabati.'],
    ['ph29', '單點：蛤蜊', 'Side: Fresh Clams', 'Gọi thêm: Nghêu Tươi', 'Tambahan: Kerang Segar', 40, '70-100', ['甲殼類'], ['小菜', '海鮮'], ['Side', 'Clams'], ['Gọi thêm', 'Nghêu'], ['Tambahan', 'Kerang'], false, true, true, '鮮甜飽滿的新鮮蛤蜊，讓湯頭瞬間升級！', 'Fresh sweet clams that elevate any hotpot broth.', 'Nghêu tươi ngọt thịt giúp nước lẩu thêm đậm đà.', 'Kerang segar manis yang membuat kuah makin lezat.'],
    ['ph30', '單點：米血', 'Side: Pig Blood Rice Cake', 'Gọi thêm: Bánh Nếp Huyết', 'Tambahan: Kue Beras Darah Babi', 30, '180-240', ['大豆'], ['小菜', '台味'], ['Side', 'Rice Cake'], ['Gọi thêm', 'Bánh huyết'], ['Tambahan', 'Tradisional'], false, false, false, '口感軟Q不爛的經典火鍋米血糕。', 'Soft, chewy Taiwanese rice blood cake for hotpot.', 'Bánh nếp huyết mềm dẻo rất hợp ăn lẩu.', 'Kue beras ketan darah babi lembut kenyal untuk hotpot.'],
    ['ph31', '單點：冬粉', 'Side: Glass Vermicelli', 'Gọi thêm: Miến', 'Tambahan: Soun', 30, '150-200', [], ['小菜', '素食可'], ['Side', 'Vermicelli'], ['Gọi thêm', 'Miến'], ['Tambahan', 'Soun'], true, true, false, '滑順吸汁的低負擔冬粉一份。', 'Silky low-calorie glass vermicelli noodles.', 'Miến mềm mượt ít calo thấm nước lẩu ngon tuyệt.', 'Soun lembut rendah kalori yang menyerap kuah gurih.'],
    ['ph32', '單點：牛肉片', 'Side: Sliced Beef', 'Gọi thêm: Thịt Bò Thái Lát', 'Tambahan: Irisan Daging Sapi', 50, '220-280', [], ['小菜', '含牛', '高蛋白'], ['Side', 'Beef'], ['Gọi thêm', 'Thịt bò'], ['Tambahan', 'Sapi'], false, true, true, '肉食控必加！鮮嫩牛肉片一份只要$50。', 'Extra portion of tender sliced beef for just $50.', 'Thêm 1 phần thịt bò thái lát mềm ngon chỉ $50.', 'Tambahan irisan daging sapi empuk hanya $50.'],
    ['ph33', '單點：豬肉片', 'Side: Sliced Pork', 'Gọi thêm: Thịt Heo Thái Lát', 'Tambahan: Irisan Daging Babi', 50, '210-270', [], ['小菜', '高蛋白'], ['Side', 'Pork'], ['Gọi thêm', 'Thịt heo'], ['Tambahan', 'Babi'], false, true, true, '軟嫩鮮甜的火鍋豬肉片一份。', 'Tender sliced pork portion for hotpot.', 'Một phần thịt heo thái lát tươi mềm gọi thêm.', 'Tambahan irisan daging babi empuk untuk hotpot.'],
    ['ph34', '單點：蟳味棒', 'Side: Imitation Crab Sticks', 'Gọi thêm: Thanh Cua', 'Tambahan: Crab Stick', 30, '90-130', ['魚類', '甲殼類', '小麥麩質'], ['小菜', '火鍋料'], ['Side', 'Crab Stick'], ['Gọi thêm', 'Thanh cua'], ['Tambahan', 'Crab Stick'], false, false, false, '鮮甜絲滑的經典火鍋蟳味棒。', 'Sweet, tender imitation crab sticks.', 'Thanh cua mềm ngọt quen thuộc cho nồi lẩu.', 'Crab stick lembut manis favorit untuk hotpot.'],
    ['ph35', '單點：魷魚', 'Side: Squid Slices', 'Gọi thêm: Mực Tươi', 'Tambahan: Irisan Cumi', 30, '100-140', ['甲殼類'], ['小菜', '海鮮'], ['Side', 'Squid'], ['Gọi thêm', 'Mực'], ['Tambahan', 'Cumi'], false, true, true, '口感爽脆彈牙的新鮮魷魚一份。', 'Crisp, bouncy fresh squid slices.', 'Mực tươi giòn dai ngọt thịt gọi thêm.', 'Irisan cumi segar kenyal dan rendah lemak.'],
    ['ph36', '單點：心心腸', 'Side: Mini Cocktail Sausages', 'Gọi thêm: Xúc Xích Mini', 'Tambahan: Sosis Mini', 30, '160-210', ['大豆'], ['小菜', '火鍋料'], ['Side', 'Sausages'], ['Gọi thêm', 'Xúc xích'], ['Tambahan', 'Sosis'], false, false, false, '彈牙多汁的小巧鑫鑫腸一份。', 'Juicy bite-sized Taiwanese cocktail sausages.', 'Xúc xích mini dai ngon hấp dẫn.', 'Sosis mini gurih kesukaan semua kalangan.'],
    ['ph37', '單點：貢丸', 'Side: Pork Meatballs', 'Gọi thêm: Thịt Viên', 'Tambahan: Bakso Babi', 30, '160-210', ['大豆'], ['小菜', '火鍋料'], ['Side', 'Meatballs'], ['Gọi thêm', 'Thịt viên'], ['Tambahan', 'Bakso'], false, true, true, '紮實彈牙的經典台式貢丸一份。', 'Bouncy, juicy Taiwanese pork meatballs.', 'Thịt viên Đài Loan dai giòn gọi thêm.', 'Bakso babi kenyal khas Taiwan.'],
    ['ph38', '單點：脆丸', 'Side: Crispy Fish Balls', 'Gọi thêm: Cá Viên Giòn', 'Tambahan: Bakso Ikan Renyah', 30, '130-170', ['魚類'], ['小菜', '火鍋料'], ['Side', 'Fish Balls'], ['Gọi thêm', 'Cá viên'], ['Tambahan', 'Bakso Ikan'], false, true, true, '咬下去清脆彈牙的鮮美脆丸。', 'Snap-tender crispy fish balls for hotpot.', 'Cá viên giòn sần sật thơm ngon.', 'Bakso ikan kenyal renyah untuk tambahan sup.'],
    ['ph39', '單點：蝦仁', 'Side: Fresh Shrimp', 'Gọi thêm: Tôm Bóc Vỏ', 'Tambahan: Udang Kupas Segar', 50, '100-140', ['甲殼類'], ['小菜', '海鮮', '高蛋白'], ['Side', 'Shrimp'], ['Gọi thêm', 'Tôm tươi'], ['Tambahan', 'Udang'], false, true, true, '鮮甜彈牙的去殼蝦仁一份，低碳高蛋白。', 'Plump, sweet peeled shrimp—high-protein & low-carb.', 'Tôm bóc vỏ tươi ngọt chắc thịt, giàu đạm.', 'Udang kupas segar manis, tinggi protein dan rendah karbo.'],
    ['ph40', '單點：蛋', 'Side: Fresh Egg', 'Gọi thêm: Trứng Gà', 'Tambahan: Telur Segar', 10, '75-90', [], ['小菜', '蛋奶素', '銅板價'], ['Side', 'Egg'], ['Gọi thêm', 'Trứng'], ['Tambahan', 'Telur'], true, true, true, '只要$10！打進滾燙火鍋中煮成滑嫩水波蛋。', 'Only $10! Drop into boiling hotpot for a silky poached egg.', 'Chỉ $10! Thả vào nồi lẩu nóng cho món trứng chần béo ngậy.', 'Hanya $10! Masukkan ke kuah panas untuk telur rebus lembut.'],
    ['ph41', '單點：燕餃', 'Side: Swallow Pork Dumplings', 'Gọi thêm: Hoành Thánh Thịt Yan Jiao', 'Tambahan: Pangsit Daging Yan Jiao', 40, '180-230', ['小麥麩質', '大豆'], ['小菜', '火鍋料'], ['Side', 'Dumplings'], ['Gọi thêm', 'Hoành thánh'], ['Tambahan', 'Pangsit'], false, false, true, '外皮滑順Q彈、肉餡鮮甜的經典火鍋燕餃。', 'Classic savory pork-skin wrapped Taiwanese hotpot dumplings.', 'Hoành thánh lẩu vỏ dai mềm nhân thịt ngọt đậm đà.', 'Pangsit daging hotpot klasik dengan kulit lembut gurih.'],
    ['ph42', '單點：凍豆腐', 'Side: Frozen Sponge Tofu', 'Gọi thêm: Đậu Hũ Đông Lạnh', 'Tambahan: Tahu Beku Spons', 30, '130-180', ['大豆'], ['小菜', '素食可'], ['Side', 'Tofu'], ['Gọi thêm', 'Đậu hũ'], ['Tambahan', 'Tahu'], true, true, true, '孔隙滿滿、吸滿濃郁湯頭超爆汁的凍豆腐。', 'Spongy frozen tofu cubes packed with hotpot broth.', 'Đậu hũ đông lạnh xốp mềm hút trọn tinh hoa nước lẩu.', 'Tahu beku berpori yang menyerap penuh kuah hotpot gurih.'],
    ['ph43', '單點：蛋餃', 'Side: Egg-Wrapped Dumplings', 'Gọi thêm: Há Cảo Vỏ Trứng', 'Tambahan: Pangsit Kulit Telur', 40, '190-240', ['大豆'], ['小菜', '火鍋料'], ['Side', 'Egg Dumplings'], ['Gọi thêm', 'Há cảo trứng'], ['Tambahan', 'Pangsit Telur'], false, true, true, '金黃蛋皮包裹鮮香肉餡的人氣火鍋蛋餃。', 'Golden egg crepes stuffed with savory minced pork.', 'Vỏ trứng vàng ươm bọc nhân thịt thơm ngon hấp dẫn.', 'Pangsit kulit telur keemasan berisi daging cincang gurih.'],
    ['ph44', '單點：魚餃', 'Side: Fish-Skin Dumplings', 'Gọi thêm: Há Cảo Vỏ Cá', 'Tambahan: Pangsit Ikan', 40, '170-220', ['魚類', '大豆'], ['小菜', '火鍋料'], ['Side', 'Fish Dumplings'], ['Gọi thêm', 'Há cảo cá'], ['Tambahan', 'Pangsit Ikan'], false, false, true, '口感彈牙帶鮮甜魚漿香氣的經典魚餃。', 'Bouncy savory Taiwanese fish-paste dumplings.', 'Há cảo vỏ chả cá dai giòn thơm ngon.', 'Pangsit kulit pasta ikan kenyal dan gurih.'],
    ['ph45', '單點：魚卵捲', 'Side: Fish Roe Rolls', 'Gọi thêm: Cuộn Trứng Cá', 'Tambahan: Gulungan Telur Ikan', 30, '150-200', ['魚類', '小麥麩質'], ['小菜', '火鍋料'], ['Side', 'Fish Roe Roll'], ['Gọi thêm', 'Trứng cá'], ['Tambahan', 'Telur Ikan'], false, false, false, '咬下會有啵啵爆漿口感的鮮甜魚卵捲。', 'Savory fish cake rolls bursting with crunchy fish roe.', 'Cuộn chả cá nhân trứng cá nổ lách tách vui miệng.', 'Gulungan kue ikan dengan isian telur ikan renyah.'],
    ['ph46', '單點：白飯', 'Side: Steamed White Rice', 'Gọi thêm: Cơm Trắng', 'Tambahan: Nasi Putih', 10, '240-280', [], ['小菜', '素食可', '銅板價'], ['Side', 'Rice'], ['Gọi thêm', 'Cơm trắng'], ['Tambahan', 'Nasi'], true, false, false, '只要$10！熱騰騰香Q白飯，配火鍋最對味。', 'Only $10! Fluffy steamed white rice to pair with hotpot.', 'Chỉ $10! Chén cơm trắng nóng hổi ăn kèm lẩu tuyệt vời.', 'Hanya $10! Nasi putih hangat pulen untuk menemani hotpot.']
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal, allergens,
    tags_zh, tags_en, tags_vi, tags_id, halal: false, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

// Shared helper to map compact rows into menu items
const mapCompactMenuRows = (r_id, rows) =>
  rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id, halal = false]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal,
    allergens, tags_zh, tags_en, tags_vi, tags_id, halal, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));

// 日香滷味（彰師大）
const buildRiXiangLuWeiItems = () => mapCompactMenuRows('ChIJk1o-iEA5aTQRitY8V8umdBc', [
  ['rx1', '鍋燒意麵', 'Pot-Simmered Yi Noodles', 'Mì Ý Chiên Nước Lèo', 'Mie Pot Goreng', 20, '240-300', ['小麥麩質', '大豆'], ['滷味', '麵類'], ['Braised', 'Noodles'], ['Món kho', 'Mì'], ['Lu Wei', 'Mie'], false, false, false, '吸飽滷汁的酥香鍋燒意麵。', 'Crispy yi-noodles steeped in savory braised broth.', 'Mì chiên thấm nước dùng kho đậm đà.', 'Mie goreng kering yang menyerap kuah rempah.'],
  ['rx2', '王子麵', 'Prince Instant Noodles', 'Mì Gói Đài Loan', 'Mie Instan Prince', 15, '220-270', ['小麥麩質', '大豆'], ['滷味', '麵類'], ['Braised', 'Noodles'], ['Món kho', 'Mì'], ['Lu Wei', 'Mie'], false, false, false, '滷味必點Q彈王子麵。', 'Classic bouncy instant noodles tossed in braising sauce.', 'Mì gói dai ngon trộn sốt kho đặc trưng.', 'Mie instan kenyal favorit untuk lu wei.'],
  ['rx3', '冬粉', 'Glass Vermicelli', 'Miến', 'Soun', 15, '140-180', ['大豆'], ['滷味', '麵類', '素食可'], ['Braised', 'Vermicelli'], ['Món kho', 'Miến'], ['Lu Wei', 'Soun'], true, true, false, '清爽滑順、吸汁力滿分的冬粉。', 'Silky glass vermicelli loaded with savory broth.', 'Miến mềm thấm đẫm nước dùng đậm vị.', 'Soun lembut yang menyerap kuah gurih.'],
  ['rx4', '腱子肉', 'Braised Pork Shank', 'Thịt Bắp Kho', 'Sengkel Babi Semur', 40, '180-230', ['大豆'], ['滷味', '肉類', '高蛋白'], ['Braised', 'High-protein'], ['Món kho', 'Giàu đạm'], ['Lu Wei', 'Tinggi Protein'], false, true, true, '軟嫩帶筋、滷香十足的腱子肉。', 'Tender soy-braised shank slices.', 'Thịt bắp kho mềm thơm đậm đà.', 'Irisan sengkel empuk berbumbu rempah.'],
  ['rx5', '豬肉片', 'Sliced Pork', 'Thịt Heo Thái Lát', 'Irisan Daging Babi', 40, '190-240', ['大豆'], ['滷味', '肉類', '高蛋白'], ['Braised', 'Pork'], ['Món kho', 'Thịt heo'], ['Lu Wei', 'Babi'], false, true, true, '現燙鮮嫩豬肉片拌入滷汁。', 'Freshly blanched pork slices glazed in braising sauce.', 'Thịt heo chần mềm trộn nước kho thơm.', 'Irisan daging babi rebus dengan saus rempah.'],
  ['rx6', '大腸', 'Braised Pork Intestine', 'Lòng Heo Kho', 'Usus Babi Semur', 35, '220-280', ['大豆'], ['滷味', '肉類'], ['Braised', 'Intestine'], ['Món kho', 'Lòng heo'], ['Lu Wei', 'Tradisional'], false, true, true, '處理乾淨、軟Q入味的大腸。', 'Tender braised pork intestine.', 'Lòng heo kho mềm béo thấm vị.', 'Usus babi semur empuk dan gurih.'],
  ['rx7', '高麗菜', 'Braised Cabbage', 'Bắp Cải', 'Kol', 25, '45-65', ['大豆'], ['滷味', '蔬菜', '素食可'], ['Braised', 'Veg'], ['Món kho', 'Rau'], ['Lu Wei', 'Sayur'], true, true, false, '爽脆清甜的現燙高麗菜。', 'Crisp sweet blanched cabbage.', 'Bắp cải chần giòn ngọt.', 'Kol rebus renyah dan manis.'],
  ['rx8', '金針菇', 'Enoki Mushrooms', 'Nấm Kim Châm', 'Jamur Enoki', 20, '35-50', ['大豆'], ['滷味', '蔬菜', '素食可'], ['Braised', 'Mushroom'], ['Món kho', 'Nấm'], ['Lu Wei', 'Jamur'], true, true, false, '脆口多汁、吸附滷汁的金針菇。', 'Juicy enoki mushrooms coated in savory sauce.', 'Nấm kim châm giòn ngọt thấm vị.', 'Jamur enoki renyah dengan kuah gurih.'],
  ['rx9', '甜不辣', 'Fish Cake Tempura', 'Chả Cá Đài Loan', 'Otak-otak Ikan', 10, '110-150', ['魚類', '小麥麩質', '大豆'], ['滷味', '火鍋料', '銅板價'], ['Braised', 'Fish Cake'], ['Món kho', 'Chả cá'], ['Lu Wei', 'Kue Ikan'], false, false, false, '軟Q帶魚鮮味的經典甜不辣。', 'Chewy Taiwanese fish cake.', 'Chả cá mềm dai thơm ngon.', 'Kue ikan kenyal khas Taiwan.'],
  ['rx10', '黑輪', 'Oden Fish Roll', 'Chả Cá Cuộn', 'Fish Roll', 10, '100-140', ['魚類', '小麥麩質', '大豆'], ['滷味', '火鍋料', '銅板價'], ['Braised', 'Fish Roll'], ['Món kho', 'Chả cá'], ['Lu Wei', 'Fish Roll'], false, false, false, '只要$10的經典彈牙黑輪。', 'Bouncy savory fish roll for $10.', 'Chả cá cuộn dai ngon chỉ $10.', 'Fish roll kenyal gurih hanya $10.'],
  ['rx11', '大豆干', 'Large Braised Tofu', 'Đậu Hũ Khô Lớn', 'Tahu Padat Besar', 20, '140-180', ['大豆'], ['滷味', '素食可'], ['Braised', 'Tofu'], ['Món kho', 'Đậu hũ'], ['Lu Wei', 'Tahu'], true, true, true, '紮實豆香、越嚼越香的大豆干。', 'Firm, hearty soy-braised tofu.', 'Đậu hũ khô chắc bùi thấm vị.', 'Tahu padat berbumbu rempah gurih.'],
  ['rx12', '豆包', 'Fried Bean Curd Sheet', 'Tàu Hũ Ky Cuộn', 'Kulit Tahu Lipat', 15, '150-190', ['大豆'], ['滷味', '素食可'], ['Braised', 'Bean Curd'], ['Món kho', 'Tàu hũ ky'], ['Lu Wei', 'Kulit Tahu'], true, true, true, '層層吸滿滷汁的多汁豆包。', 'Layered bean curd pocket bursting with broth.', 'Tàu hũ ky nhiều lớp thấm đẫm nước kho.', 'Kulit tahu berlapis yang menyerap kuah.']
]);

// 我家炸雞（師大店）
const buildWoJiaFriedChickenItems = () => mapCompactMenuRows('ChIJR0tjDeo4aTQR7XXqY9_l2P4', [
  ['wj1', '鹽酥雞', 'Taiwanese Popcorn Chicken', 'Gà Chiên Giòn Đài Loan', 'Ayam Popcorn Taiwan', 50, '420-560', ['小麥麩質', '大豆'], ['炸物', '人氣'], ['Fried', 'Chicken'], ['Đồ chiên', 'Gà'], ['Gorengan', 'Ayam'], false, false, true, '小$50 / 大$100。外酥內嫩、九層塔香氣十足。', 'Small $50 / Large $100. Crispy, juicy popcorn chicken.', 'Nhỏ $50 / Lớn $100. Gà chiên giòn rụm thơm lừng.', 'Kecil $50 / Besar $100. Ayam popcorn renyah juicy.'],
  ['wj2', '三角骨', 'Crispy Chicken Cartilage Bone', 'Sụn Gà Chiên Giòn', 'Tulang Rawan Ayam Goreng', 50, '380-500', ['小麥麩質', '大豆'], ['炸物'], ['Fried', 'Chicken'], ['Đồ chiên', 'Gà'], ['Gorengan', 'Ayam'], false, false, true, '小$50 / 大$100。啃起來超涮嘴的酥香三角骨。', 'Small $50 / Large $100. Crunchy, savory chicken shoulder bones.', 'Nhỏ $50 / Lớn $100. Xương sụn gà chiên giòn vui miệng.', 'Kecil $50 / Besar $100. Tulang ayam goreng renyah gurih.'],
  ['wj3', '魷魚', 'Crispy Fried Squid', 'Mực Chiên Giòn', 'Cumi Goreng Tepung', 50, '360-480', ['甲殼類', '小麥麩質'], ['炸物', '海鮮'], ['Fried', 'Squid'], ['Đồ chiên', 'Mực'], ['Gorengan', 'Cumi'], false, false, true, '小$50 / 大$100。Q彈鮮甜的酥炸魷魚圈。', 'Small $50 / Large $100. Bouncy deep-fried squid.', 'Nhỏ $50 / Lớn $100. Mực chiên giòn dai ngọt.', 'Kecil $50 / Besar $100. Cumi goreng tepung kenyal.'],
  ['wj4', '招牌香雞排', 'Signature Fried Chicken Cutlet', 'Gà Miếng Chiên Giòn', 'Ayam Fillet Goreng Besar', 60, '580-720', ['小麥麩質', '大豆'], ['炸物', '雞排', '招牌'], ['Fried', 'Signature'], ['Đồ chiên', 'Đặc trưng'], ['Gorengan', 'Andalan'], false, false, true, '可選切或不切，胡椒／梅子／辣味／綜合任選。', 'Cut or whole; pepper, plum, spicy, or mixed seasoning.', 'Chọn cắt hoặc nguyên miếng với nhiều vị rắc.', 'Bisa potong/utuh dengan pilihan bumbu lada, plum, atau pedas.'],
  ['wj5', '杏鮑菇', 'Fried King Oyster Mushrooms', 'Nấm Đùi Gà Chiên', 'Jamur Tiram Raja Goreng', 30, '220-300', ['小麥麩質'], ['炸物', '蔬菜', '素食可'], ['Fried', 'Mushroom'], ['Đồ chiên', 'Nấm'], ['Gorengan', 'Jamur'], true, false, false, '小$30 / 大$50。咬下爆汁的酥炸杏鮑菇。', 'Small $30 / Large $50. Juicy battered king oyster mushrooms.', 'Nhỏ $30 / Lớn $50. Nấm đùi gà chiên mọng nước.', 'Kecil $30 / Besar $50. Jamur goreng renyah dan juicy.'],
  ['wj6', '四季豆', 'Fried Green Beans', 'Đậu Cô Ve Chiên', 'Buncis Goreng', 30, '160-220', [], ['炸物', '蔬菜', '素食可'], ['Fried', 'Veg'], ['Đồ chiên', 'Rau'], ['Gorengan', 'Sayur'], true, true, false, '清甜爽脆的宵夜解膩蔬菜。', 'Crisp, sweet flash-fried green beans.', 'Đậu cô ve chiên giòn ngọt giải ngấy.', 'Buncis goreng renyah pelepas jenuh gorengan.']
]);

// Yuki 咖哩
const buildYukiCurryItems = () => mapCompactMenuRows('ChIJNRL4xKc5aTQRJ-fKqtPKmlo', [
  ['yk1', '柳葉魚咖哩飯', 'Capelin Fish Curry Rice', 'Cơm Cà Ri Cá Trứng', 'Nasi Kari Ikan Shishamo', 120, '680-820', ['魚類', '小麥麩質', '大豆'], ['咖哩', '飯食'], ['Curry', 'Fish'], ['Cà ri', 'Cá'], ['Kari', 'Ikan'], false, false, true, '內附溏心蛋與味噌湯。酥炸柳葉魚搭配濃郁日式咖哩。', 'Includes soft-boiled egg & miso soup.', 'Kèm trứng lòng đào và súp miso.', 'Termasuk telur setengah matang & sup miso.'],
  ['yk2', '卡拉雞咖哩飯', 'Crispy Chicken Curry Rice', 'Cơm Cà Ri Gà Giòn', 'Nasi Kari Ayam Krispi', 120, '740-880', ['小麥麩質', '大豆'], ['咖哩', '飯食'], ['Curry', 'Chicken'], ['Cà ri', 'Gà'], ['Kari', 'Ayam'], false, false, true, '內附溏心蛋與味噌湯。微辣酥脆卡拉雞超下飯。', 'Includes soft-boiled egg & miso soup.', 'Kèm trứng lòng đào và súp miso.', 'Termasuk telur setengah matang & sup miso.'],
  ['yk3', '香煎雞腿排咖哩飯', 'Pan-Seared Chicken Thigh Curry Rice', 'Cơm Cà Ri Đùi Gà Áp Chảo', 'Nasi Kari Paha Ayam Panggang', 150, '760-900', ['小麥麩質', '大豆'], ['咖哩', '飯食', '高蛋白'], ['Curry', 'Chicken'], ['Cà ri', 'Đùi gà'], ['Kari', 'Ayam'], false, false, true, '內附溏心蛋與味噌湯。厚實多汁香煎去骨雞腿排。', 'Includes soft-boiled egg & miso soup.', 'Kèm trứng lòng đào và súp miso.', 'Termasuk telur setengah matang & sup miso.'],
  ['yk4', '炸魚排咖哩飯', 'Fried Fish Fillet Curry Rice', 'Cơm Cà Ri Cá Chiên Xù', 'Nasi Kari Fillet Ikan Goreng', 130, '700-840', ['魚類', '小麥麩質', '大豆'], ['咖哩', '飯食'], ['Curry', 'Fish'], ['Cà ri', 'Cá'], ['Kari', 'Ikan'], false, false, true, '內附溏心蛋與味噌湯。外酥內嫩炸魚排配咖哩。', 'Includes soft-boiled egg & miso soup.', 'Kèm trứng lòng đào và súp miso.', 'Termasuk telur setengah matang & sup miso.'],
  ['yk5', '純醬咖哩飯', 'Classic Curry Sauce Rice', 'Cơm Sốt Cà Ri Thuần', 'Nasi Saus Kari Polos', 90, '520-640', ['小麥麩質', '大豆'], ['咖哩', '飯食', '平價'], ['Curry', 'Budget'], ['Cà ri', 'Giá rẻ'], ['Kari', 'Hemat'], false, false, false, '內附溏心蛋與味噌湯。平價享受濃郁咖哩醬。', 'Includes soft-boiled egg & miso soup.', 'Kèm trứng lòng đào và súp miso.', 'Termasuk telur setengah matang & sup miso.'],
  ['yk6', '單點：柳葉魚', 'Side: Fried Capelin', 'Gọi thêm: Cá Trứng Chiên', 'Tambahan: Ikan Shishamo', 40, '180-240', ['魚類', '小麥麩質'], ['單點'], ['Side', 'Fish'], ['Gọi thêm', 'Cá'], ['Tambahan', 'Ikan'], false, true, true, '金黃酥脆柳葉魚單點。', 'Crispy golden capelin side order.', 'Cá trứng chiên giòn gọi thêm.', 'Tambahan ikan shishamo goreng renyah.'],
  ['yk7', '單點：溏心蛋', 'Side: Soft-Boiled Egg', 'Gọi thêm: Trứng Lòng Đào', 'Tambahan: Telur Setengah Matang', 20, '75-95', ['大豆'], ['單點', '蛋奶素'], ['Side', 'Egg'], ['Gọi thêm', 'Trứng'], ['Tambahan', 'Telur'], true, true, true, '滑嫩入味的日式溏心蛋。', 'Jammy marinated soft-boiled egg.', 'Trứng lòng đào béo mịn.', 'Telur setengah matang lembut gurih.']
]);

// 蓋飯家族
const buildGaiFanJiaZuItems = () => mapCompactMenuRows('ChIJse4ud8I4aTQRDL2anIqLGKk', [
  ['gf1', '火腿蛋炒飯', 'Ham & Egg Fried Rice', 'Cơm Chiên Giăm Bông Trứng', 'Nasi Goreng Ham & Telur', 60, '560-680', ['大豆'], ['炒飯', '平價'], ['Fried Rice', 'Budget'], ['Cơm chiên', 'Giá rẻ'], ['Nasi Goreng', 'Hemat'], false, false, false, '粒粒分明的平價火腿蛋炒飯。', 'Wok-tossed ham and egg fried rice.', 'Cơm chiên tơi hạt với giăm bông và trứng.', 'Nasi goreng ham dan telur hemat.'],
  ['gf2', '肉絲蛋炒飯', 'Shredded Pork Fried Rice', 'Cơm Chiên Thịt Sợi', 'Nasi Goreng Babi Suwir', 65, '580-700', ['大豆'], ['炒飯'], ['Fried Rice', 'Pork'], ['Cơm chiên', 'Thịt heo'], ['Nasi Goreng', 'Babi'], false, false, true, '鍋氣十足的經典肉絲蛋炒飯。', 'Savory shredded pork and egg fried rice.', 'Cơm chiên thịt sợi thơm mùi chảo.', 'Nasi goreng daging babi suwir gurih.'],
  ['gf3', '牛肉蛋炒飯', 'Beef & Egg Fried Rice', 'Cơm Chiên Thịt Bò', 'Nasi Goreng Sapi', 90, '620-760', ['大豆'], ['炒飯', '含牛'], ['Fried Rice', 'Beef'], ['Cơm chiên', 'Thịt bò'], ['Nasi Goreng', 'Sapi'], false, false, true, '滑嫩牛肉搭配香噴噴蛋炒飯。', 'Tender beef slices tossed with egg fried rice.', 'Thịt bò mềm xào cùng cơm chiên trứng.', 'Nasi goreng telur dengan irisan sapi empuk.'],
  ['gf4', '蝦仁蛋炒飯', 'Shrimp & Egg Fried Rice', 'Cơm Chiên Tôm', 'Nasi Goreng Udang', 90, '580-700', ['甲殼類', '大豆'], ['炒飯', '海鮮'], ['Fried Rice', 'Shrimp'], ['Cơm chiên', 'Tôm'], ['Nasi Goreng', 'Udang'], false, false, true, '鮮甜彈牙蝦仁蛋炒飯。', 'Plump shrimp fried rice with egg.', 'Cơm chiên tôm tươi giòn ngọt.', 'Nasi goreng udang segar dan telur.'],
  ['gf5', '肉絲炒麵', 'Shredded Pork Fried Noodles', 'Mì Xào Thịt Sợi', 'Mie Goreng Babi Suwir', 65, '560-680', ['小麥麩質', '大豆'], ['炒麵'], ['Fried Noodles', 'Pork'], ['Mì xào', 'Thịt heo'], ['Mie Goreng', 'Babi'], false, false, false, '醬香滑順的台式肉絲炒麵。', 'Taiwanese stir-fried noodles with shredded pork.', 'Mì xào thịt sợi đậm vị.', 'Mie goreng babi suwir khas Taiwan.'],
  ['gf6', '親子丼蓋飯', 'Chicken & Egg Donburi', 'Cơm Gà Trứng Oyakodon', 'Donburi Ayam & Telur', 90, '620-760', ['大豆'], ['蓋飯'], ['Donburi', 'Chicken'], ['Cơm phủ', 'Gà'], ['Donburi', 'Ayam'], false, false, true, '滑蛋與鮮嫩雞肉淋在熱白飯上。', 'Simmered chicken and silky egg over rice.', 'Thịt gà mềm và trứng sệt phủ cơm nóng.', 'Ayam dan telur lembut di atas nasi hangat.'],
  ['gf7', '豬肉燴飯', 'Pork Gravy Rice', 'Cơm Sốt Thịt Heo', 'Nasi Siram Babi', 70, '600-740', ['大豆'], ['燴飯'], ['Gravy Rice', 'Pork'], ['Cơm sốt', 'Thịt heo'], ['Nasi Siram', 'Babi'], false, false, true, '滑順勾芡肉片燴飯，飽足又順口。', 'Savory thickened pork gravy over steamed rice.', 'Cơm chan sốt thịt heo sánh mịn.', 'Nasi siram kuah kental daging babi.'],
  ['gf8', '牛肉燴飯', 'Beef Gravy Rice', 'Cơm Sốt Thịt Bò', 'Nasi Siram Sapi', 70, '620-760', ['大豆'], ['燴飯', '含牛'], ['Gravy Rice', 'Beef'], ['Cơm sốt', 'Thịt bò'], ['Nasi Siram', 'Sapi'], false, false, true, '香濃牛肉滑蛋燴飯，只要$70。', 'Rich savory beef gravy over rice for $70.', 'Cơm sốt thịt bò đậm đà chỉ $70.', 'Nasi siram kuah daging sapi hanya $70.']
]);

// 老K餐飲店
const buildLaoKItems = () => mapCompactMenuRows('ChIJS857_ek4aTQRfNUEkzmCOnc', [
  ['lk1', '什錦羹', 'Assorted Thick Soup', 'Súp Sệt Thập Cẩm', 'Sup Kental Komplit', 85, '460-600', ['魚類', '甲殼類', '小麥麩質', '大豆'], ['羹湯', '招牌'], ['Thick Soup', 'Combo'], ['Súp sệt', 'Thập cẩm'], ['Sup Kental', 'Komplit'], false, false, true, '小$85 / 大$90；可選羹／麵／飯／米粉／冬粉。', 'Small $85 / Large $90; choice of soup, noodles, or rice.', 'Nhỏ $85 / Lớn $90; chọn súp, mì hoặc cơm.', 'Kecil $85 / Besar $90; pilih kuah, mie, atau nasi.'],
  ['lk2', '土魠羹', 'Spanish Mackerel Thick Soup', 'Súp Cá Thu Chiên', 'Sup Kental Ikan Tenggiri', 70, '480-620', ['魚類', '小麥麩質', '大豆'], ['羹湯', '魚類'], ['Thick Soup', 'Fish'], ['Súp sệt', 'Cá'], ['Sup Kental', 'Ikan'], false, false, true, '小$70 / 大$75；酥炸土魠魚塊配清甜羹湯。', 'Small $70 / Large $75; crispy mackerel in sweet thick broth.', 'Nhỏ $70 / Lớn $75; cá thu chiên trong súp ngọt thanh.', 'Kecil $70 / Besar $75; ikan tenggiri goreng dalam kuah kental.'],
  ['lk3', '羊肉羹', 'Lamb Thick Soup', 'Súp Thịt Cừu', 'Sup Kental Kambing', 70, '460-600', ['小麥麩質', '大豆'], ['羹湯'], ['Thick Soup', 'Lamb'], ['Súp sệt', 'Thịt cừu'], ['Sup Kental', 'Kambing'], false, false, true, '小$70 / 大$75；沙茶九層塔香氣濃郁。', 'Small $70 / Large $75; fragrant basil and lamb thick soup.', 'Nhỏ $70 / Lớn $75; súp thịt cừu thơm lá quế.', 'Kecil $70 / Besar $75; sup kental daging kambing harum.'],
  ['lk4', '花枝羹', 'Squid Thick Soup', 'Súp Mực Sệt', 'Sup Kental Cumi', 60, '400-520', ['甲殼類', '小麥麩質', '大豆'], ['羹湯', '海鮮'], ['Thick Soup', 'Squid'], ['Súp sệt', 'Mực'], ['Sup Kental', 'Cumi'], false, false, true, '小$60 / 大$65；爽脆花枝搭配清甜羹湯。', 'Small $60 / Large $65; crisp squid in savory thick broth.', 'Nhỏ $60 / Lớn $65; mực giòn trong súp sệt.', 'Kecil $60 / Besar $65; cumi renyah dalam kuah kental.'],
  ['lk5', '蝦仁羹', 'Shrimp Thick Soup', 'Súp Tôm Sệt', 'Sup Kental Udang', 60, '400-520', ['甲殼類', '小麥麩質', '大豆'], ['羹湯', '海鮮'], ['Thick Soup', 'Shrimp'], ['Súp sệt', 'Tôm'], ['Sup Kental', 'Udang'], false, false, true, '小$60 / 大$65；鮮甜蝦仁可搭麵、飯、米粉或冬粉。', 'Small $60 / Large $65; sweet shrimp thick soup.', 'Nhỏ $60 / Lớn $65; súp tôm ngọt thanh.', 'Kecil $60 / Besar $65; sup kental udang manis.'],
  ['lk6', '魷魚羹', 'Cuttlefish Thick Soup', 'Súp Mực Nang', 'Sup Kental Cumi Kering', 60, '400-520', ['甲殼類', '小麥麩質', '大豆'], ['羹湯', '海鮮'], ['Thick Soup', 'Squid'], ['Súp sệt', 'Mực'], ['Sup Kental', 'Cumi'], false, false, true, '小$60 / 大$65；脆口魷魚配柴魚羹湯。', 'Small $60 / Large $65; crunchy squid in bonito thick soup.', 'Nhỏ $60 / Lớn $65; mực giòn đậm vị.', 'Kecil $60 / Besar $65; cumi kenyal kuah bonito.'],
  ['lk7', '肉燥（飯／麵／米粉／冬粉）', 'Braised Pork Rice / Noodles', 'Cơm / Mì Thịt Băm Kho', 'Nasi / Mie Babi Cincang', 35, '420-560', ['小麥麩質', '大豆'], ['銅板價', '飯食'], ['Budget', 'Pork'], ['Giá rẻ', 'Thịt băm'], ['Hemat', 'Babi'], false, false, false, '小$35 / 大$45；古早味鹹香肉燥。', 'Small $35 / Large $45; classic braised minced pork.', 'Nhỏ $35 / Lớn $45; thịt băm kho truyền thống.', 'Kecil $35 / Besar $45; babi cincang semur klasik.'],
  ['lk8', '土魠盤', 'Fried Mackerel Plate', 'Đĩa Cá Thu Chiên', 'Piring Ikan Tenggiri Goreng', 60, '320-420', ['魚類', '小麥麩質'], ['小菜', '魚類'], ['Side', 'Fish'], ['Món phụ', 'Cá'], ['Lauk', 'Ikan'], false, true, true, '單點香酥土魠魚塊一盤。', 'Plate of crispy fried Spanish mackerel.', 'Đĩa cá thu chiên giòn gọi thêm.', 'Sepiring ikan tenggiri goreng renyah.'],
  ['lk9', '加購：滷蛋', 'Add-on: Braised Egg', 'Thêm: Trứng Kho', 'Tambahan: Telur Semur', 15, '80-100', ['大豆'], ['加購', '蛋奶素'], ['Add-on', 'Egg'], ['Thêm', 'Trứng'], ['Tambahan', 'Telur'], true, true, true, '加購一顆入味滷蛋 +$15。', 'Add a soy-braised egg for +$15.', 'Thêm 1 quả trứng kho +$15.', 'Tambah 1 telur semur +$15.']
]);

// 蘇菠麵
const buildSuBoItems = () => mapCompactMenuRows('ChIJ2YJmaMI4aTQRtNSVhrgJeLg', [
  ['sb1', '招牌蘇菠麵', 'Signature Su Bo Noodles', 'Mì Đặc Trưng Su Bo', 'Mie Andalan Su Bo', 85, '500-620', ['小麥麩質', '大豆'], ['麵食', '招牌'], ['Noodles', 'Signature'], ['Mì', 'Đặc trưng'], ['Mie', 'Andalan'], false, false, false, '進德商圈人氣菠菜麵與香濃拌醬。', 'Popular spinach noodles with savory house sauce.', 'Mì cải bó xôi nổi tiếng với sốt đậm đà.', 'Mie bayam populer dengan saus gurih khas.'],
  ['sb2', '麻醬蘇菠麵', 'Sesame Paste Spinach Noodles', 'Mì Cải Bó Xôi Sốt Mè', 'Mie Bayam Saus Wijen', 75, '520-640', ['小麥麩質', '大豆', '芝麻'], ['麵食', '素食可'], ['Noodles', 'Sesame'], ['Mì', 'Sốt mè'], ['Mie', 'Wijen'], true, false, false, '香濃芝麻醬拌翠綠菠菜麵。', 'Nutty sesame sauce tossed with green spinach noodles.', 'Mì xanh trộn sốt mè béo thơm.', 'Mie bayam dengan saus wijen harum.']
]);

// 彰香豆腐麵
const buildChangXiangItems = () => mapCompactMenuRows('ChIJefrKBuo4aTQRSzzdS3pn1WI', [
  ['cx1', '麻辣豆腐麵', 'Spicy Tofu Noodles', 'Mì Đậu Hũ Cay', 'Mie Tahu Pedas', 80, '500-650', ['小麥麩質', '大豆'], ['麵食', '豆腐', '辣'], ['Noodles', 'Spicy'], ['Mì', 'Cay'], ['Mie', 'Pedas'], false, false, true, '吸飽麻辣湯汁的嫩豆腐與麵條。', 'Silky tofu and noodles in spicy broth.', 'Đậu hũ thấm nước dùng cay cùng sợi mì dai.', 'Tahu lembut dan mie dalam kuah pedas.'],
  ['cx2', '鴨血豆腐煲', 'Duck Blood & Tofu Pot', 'Thố Huyết Vịt Đậu Hũ', 'Pot Tahu & Darah Bebek', 85, '360-480', ['大豆'], ['湯品', '辣'], ['Soup', 'Tofu'], ['Canh', 'Đậu hũ'], ['Sup', 'Tahu'], false, true, true, '低碳高蛋白的暖胃鴨血豆腐。', 'Warming low-carb duck blood and tofu pot.', 'Huyết vịt và đậu hũ nóng hổi ít tinh bột.', 'Pot tahu dan darah bebek hangat rendah karbo.']
]);

// 酷樂豬
const buildKuLeZhuItems = () => mapCompactMenuRows('ChIJy9pQ_ek4aTQRbo6XSAh8mxk', [
  ['kl1', '酷樂豬排飯', 'Ku Le Pork Chop Rice', 'Cơm Sườn Heo Chiên Ku Le', 'Nasi Katsu Babi Ku Le', 95, '700-850', ['小麥麩質', '大豆'], ['飯食', '炸豬排'], ['Rice', 'Pork Chop'], ['Cơm', 'Sườn heo'], ['Nasi', 'Katsu'], false, false, true, '厚切酥炸豬排搭配白飯與配菜。', 'Crispy thick-cut pork chop over rice.', 'Sườn heo chiên giòn dày thịt ăn kèm cơm.', 'Katsu babi tebal renyah di atas nasi.'],
  ['kl2', '照燒雞腿飯', 'Teriyaki Chicken Rice', 'Cơm Đùi Gà Sốt Teriyaki', 'Nasi Ayam Teriyaki', 100, '660-800', ['小麥麩質', '大豆'], ['飯食', '高蛋白'], ['Rice', 'Chicken'], ['Cơm', 'Gà'], ['Nasi', 'Ayam'], false, false, true, '鹹甜照燒醬烤雞腿排。', 'Sweet-savory glazed chicken thigh over rice.', 'Đùi gà sốt teriyaki mặn ngọt ăn kèm cơm.', 'Paha ayam saus teriyaki manis gurih.']
]);

// Brayy 茶食空間
const buildBrayyItems = () => mapCompactMenuRows('ChIJV-k6DK05aTQRFOUtc4F0W8s', [
  ['br1', 'Brayy 輕食沙拉', 'Brayy Light Salad', 'Salad Nhẹ Brayy', 'Salad Segar Brayy', 160, '300-400', ['堅果'], ['輕食', '沙拉', '清真友善'], ['Salad', 'Halal'], ['Salad', 'Halal'], ['Salad', 'Halal'], true, true, true, '清爽無負擔的堅果時蔬沙拉。', 'Crisp seasonal greens with roasted nuts.', 'Rau củ tươi mát kèm các loại hạt.', 'Sayuran segar renyah dengan taburan kacang.', true],
  ['br2', '原葉冷泡茶', 'Cold-Brew Whole Leaf Tea', 'Trà Ủ Lạnh Lá Nguyên', 'Teh Seduh Dingin', 65, '0-10', [], ['茶飲', '清真友善'], ['Tea', 'Halal'], ['Trà', 'Halal'], ['Teh', 'Halal'], true, true, false, '回甘解膩、無糖零負擔。', 'Smooth, unsweetened cold-brew tea.', 'Trà ủ lạnh không đường thanh mát.', 'Teh seduh dingin tanpa gula yang segar.', true]
]);

// 老六麵館
const buildLaoLiuItems = () => mapCompactMenuRows('ChIJgYYgy6A5aTQR0D5rQpENpz8', [
  ['ll1', '紅燒牛肉麵', 'Braised Beef Noodle Soup', 'Mì Bò Hầm', 'Mie Sapi Semur', 150, '600-750', ['小麥麩質', '大豆'], ['麵食', '牛肉麵'], ['Noodles', 'Beef'], ['Mì', 'Thịt bò'], ['Mie', 'Sapi'], false, false, true, '醇厚紅燒湯頭搭配大塊牛肉。', 'Rich braised beef broth with tender beef.', 'Nước dùng bò hầm đậm đà.', 'Kuah semur sapi kaya rasa.'],
  ['ll2', '榨菜肉絲麵', 'Pickled Mustard & Pork Noodles', 'Mì Dưa Cải Thịt Sợi', 'Mie Sawi Asin & Babi', 70, '480-600', ['小麥麩質', '大豆'], ['麵食', '不含牛'], ['Noodles', 'Pork'], ['Mì', 'Thịt heo'], ['Mie', 'Babi'], false, false, false, '清爽順口的經典家常麵。', 'Comforting pickled mustard greens noodle soup.', 'Mì dưa cải thanh đạm quen thuộc.', 'Mie kuah sawi asin gurih.']
]);

// 雲南小吃
const buildYunnanItems = () => mapCompactMenuRows('ChIJGc7X0tU5aTQRpW4et8799Gk', [
  ['yn1', '雲南過橋米線', 'Yunnan Crossing-the-Bridge Rice Noodles', 'Bún Qua Cầu Vân Nam', 'Bihun Kuah Yunnan', 90, '450-550', ['大豆'], ['米線', '湯麵'], ['Rice Noodle', 'Soup'], ['Bún', 'Món nước'], ['Bihun', 'Kuah'], false, false, true, '清甜高湯搭配滑順米線與豐富配料。', 'Silky rice noodles in aromatic broth.', 'Bún mềm trong nước dùng thanh ngọt.', 'Bihun lembut dalam kuah kaldu harum.'],
  ['yn2', '雲南巴巴絲', 'Yunnan Baba Rice Noodles', 'Phở Sợi Baba Vân Nam', 'Mie Beras Baba Yunnan', 85, '440-540', ['大豆'], ['巴巴絲', '湯麵'], ['Rice Noodle', 'Soup'], ['Phở', 'Món nước'], ['Mie Beras', 'Kuah'], false, false, false, '口感柔韌的雲南特色米食。', 'Soft, chewy Yunnan-style flat rice noodles.', 'Sợi phở dẻo mềm đặc trưng Vân Nam.', 'Mie beras pipih kenyal khas Yunnan.']
]);

// 左岸小吃
const buildZuoAnItems = () => mapCompactMenuRows('ChIJ_7qlNdg5aTQR-O5Duu0QjDs', [
  ['za1', '招牌乾麵', 'Signature Dry Noodles', 'Mì Trộn Đặc Trưng', 'Mie Kering Andalan', 45, '380-480', ['小麥麩質', '大豆'], ['麵食', '銅板價'], ['Noodles', 'Budget'], ['Mì trộn', 'Giá rẻ'], ['Mie Kering', 'Hemat'], true, false, false, '進德路旁平價耐吃的古早味乾麵。', 'Simple, savory homestyle dry noodles.', 'Mì trộn truyền thống giá bình dân.', 'Mie kering rumahan hemat dan gurih.'],
  ['za2', '餛飩湯', 'Wonton Soup', 'Canh Hoành Thánh', 'Sup Pangsit', 35, '180-240', ['小麥麩質', '大豆'], ['湯品', '銅板價'], ['Soup', 'Wonton'], ['Canh', 'Hoành thánh'], ['Sup', 'Pangsit'], false, false, true, '搭配乾麵剛好的清爽餛飩湯。', 'Light wonton soup ideal with dry noodles.', 'Canh hoành thánh thanh ngọt.', 'Sup pangsit ringan pendamping mie.']
]);

// 如意樂活蔬食早午餐
const buildRuyiVegItems = () => mapCompactMenuRows('r_ruyi_veg', [
  ['ry1', '厚蛋歐姆吐司', 'Thick Omelet Toast', 'Bánh Mì Trứng Cuộn Dày', 'Roti Panggang Omelet Tebal', 65, '380-480', ['小麥麩質', '牛奶', '大豆'], ['早午餐', '吐司', '蛋奶素'], ['Brunch', 'Veg'], ['Bữa sáng', 'Chay'], ['Sarapan', 'Vegetarian'], true, false, true, '蓬鬆厚蛋與新鮮生菜的蔬食早午餐。', 'Fluffy omelet and crisp greens on toast.', 'Trứng dày mềm và rau tươi kẹp bánh mì.', 'Roti panggang isi omelet tebal dan sayur segar.'],
  ['ry2', '黑芝麻豆漿', 'Black Sesame Soy Milk', 'Sữa Đậu Nành Mè Đen', 'Susu Kedelai Wijen Hitam', 35, '140-190', ['大豆', '芝麻'], ['飲品', '豆漿', '素食可'], ['Drink', 'Soy Milk'], ['Đồ uống', 'Sữa đậu'], ['Minuman', 'Kedelai'], true, true, true, '香濃順口的無負擔早餐豆漿。', 'Nutty black sesame soy milk.', 'Sữa đậu nành mè đen béo thơm.', 'Susu kedelai wijen hitam gurih.']
]);

// 50嵐
const build50LanItems = () => mapCompactMenuRows('r_50lan', [
  ['fl1', '1號（四季春＋珍波椰）', 'No.1 Four Seasons Tea w/ Pearls & Coconut', 'Trà Xuân Số 1 Full Topping', 'Teh Four Seasons No.1', 45, '240-360', [], ['茶飲', '飲料'], ['Tea', 'Drink'], ['Trà', 'Đồ uống'], ['Teh', 'Minuman'], true, false, false, '清爽四季春茶搭配珍珠、波霸與椰果。', 'Crisp oolong tea with pearls, boba, and coconut jelly.', 'Trà thanh mát kèm trân châu và thạch dừa.', 'Teh segar dengan boba dan nata de coco.'],
  ['fl2', '波霸奶茶', 'Boba Milk Tea', 'Trà Sữa Trân Châu Đen', 'Milk Tea Boba', 55, '380-520', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Boba'], ['Trà sữa', 'Trân châu'], ['Milk Tea', 'Boba'], true, false, false, '經典Q彈波霸與香濃奶茶。', 'Classic milk tea with chewy tapioca pearls.', 'Trà sữa truyền thống với trân châu dai.', 'Milk tea klasik dengan boba kenyal.']
]);

// 牛媽媽專業飲料茶坊
const buildCowMamaItems = () => mapCompactMenuRows('r_cow_mama', [
  ['cm1', '木瓜牛奶', 'Papaya Milk', 'Sữa Đu Đủ Tươi', 'Susu Pepaya Segar', 65, '260-360', ['牛奶'], ['飲料', '牛奶'], ['Milk', 'Fruit'], ['Sữa', 'Trái cây'], ['Susu', 'Buah'], true, false, false, '現打香濃木瓜牛奶，彰師大周邊人氣飲品。', 'Freshly blended creamy papaya milk.', 'Sữa đu đủ xay tươi béo mịn.', 'Jus pepaya susu segar creamy.'],
  ['cm2', '冬瓜檸檬', 'Winter Melon Lemon Tea', 'Trà Bí Đao Chanh', 'Teh Kundur Lemon', 45, '140-210', [], ['茶飲', '飲料'], ['Tea', 'Lemon'], ['Trà', 'Chanh'], ['Teh', 'Lemon'], true, false, false, '酸甜解渴的冬瓜檸檬。', 'Sweet winter melon tea brightened with fresh lemon.', 'Trà bí đao chanh chua ngọt giải khát.', 'Teh kundur segar dengan perasan lemon.']
]);

// --- Real Data ---
const initialRestaurants = [
  { id: 'ChIJ_7qlNdg5aTQR-O5Duu0QjDs', name_zh: '左岸小吃', name_en: 'Zuo An Snacks', name_vi: 'Quán Ăn Vặt Zuo An', name_id: 'Kedai Zuo An', walk_time_mins: 2, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ_7qlNdg5aTQR-O5Duu0QjDs', rating: 4.3, dine_in: true },
  { id: 'ChIJGc7X0tU5aTQRpW4et8799Gk', name_zh: '雲南小吃', name_en: 'Yunnan Snacks', name_vi: 'Quán Ăn Vân Nam', name_id: 'Kedai Yunnan', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJGc7X0tU5aTQRpW4et8799Gk', rating: 4.2, dine_in: true },
  { id: 'ChIJ2YJmaMI4aTQRtNSVhrgJeLg', name_zh: '蘇菠麵', name_en: 'Su Bo Noodles', name_vi: 'Mì Su Bo', name_id: 'Mie Su Bo', walk_time_mins: 4, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJ2YJmaMI4aTQRtNSVhrgJeLg', rating: 4.5, dine_in: true },
  { id: 'ChIJgYYgy6A5aTQR0D5rQpENpz8', name_zh: '老六麵館', name_en: 'Lao Liu Noodle Shop', name_vi: 'Tiệm Mì Lao Liu', name_id: 'Kedai Mie Lao Liu', walk_time_mins: 10, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJgYYgy6A5aTQR0D5rQpENpz8', rating: 4.4, dine_in: true },
  { id: 'ChIJC68kDuo4aTQRVglq5Ud3voM', name_zh: '聞香牛肉麵', name_en: 'Wen Xiang Beef Noodles', name_vi: 'Mì Bò Wen Xiang', name_id: 'Mie Sapi Wen Xiang', walk_time_mins: 4, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJC68kDuo4aTQRVglq5Ud3voM', rating: 4.6, dine_in: true },
  { id: 'ChIJeSiSZ8I4aTQRTED3OfXh2UA', name_zh: '大大牛肉麵', name_en: 'Da Da Beef Noodles', name_vi: 'Mì Bò Da Da', name_id: 'Mie Sapi Da Da', walk_time_mins: 4, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJeSiSZ8I4aTQRTED3OfXh2UA', rating: 4.2, dine_in: true },
  { id: 'ChIJy9pQ_ek4aTQRbo6XSAh8mxk', name_zh: '酷樂豬', name_en: 'Ku Le Zhu', name_vi: 'Cơm Sườn Ku Le Zhu', name_id: 'Ku Le Zhu', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJy9pQ_ek4aTQRbo6XSAh8mxk', rating: 4.3, dine_in: true },
  { id: 'ChIJefrKBuo4aTQRSzzdS3pn1WI', name_zh: '彰香豆腐麵', name_en: 'Chang Xiang Tofu Noodles', name_vi: 'Mì Đậu Hũ Chang Xiang', name_id: 'Mie Tahu Chang Xiang', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJefrKBuo4aTQRSzzdS3pn1WI', rating: 4.3, dine_in: true },
  { id: 'ChIJS857_ek4aTQRfNUEkzmCOnc', name_zh: '老K餐飲店', name_en: 'Lao K Diner', name_vi: 'Quán Ăn Lao K', name_id: 'Warung Makan Lao K', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJS857_ek4aTQRfNUEkzmCOnc', rating: 3.8, dine_in: true },
  { id: 'ChIJV-k6DK05aTQRFOUtc4F0W8s', name_zh: 'Brayy 茶食空間', name_en: 'Brayy Tea Space', name_vi: 'Không Gian Trà Brayy', name_id: 'Ruang Teh Brayy', walk_time_mins: 18, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJV-k6DK05aTQRFOUtc4F0W8s', rating: 4.9, dine_in: true },
  { id: 'r_ruyi_veg', name_zh: '如意樂活蔬食早午餐', name_en: 'Ruyi LOHAS Veg Brunch', name_vi: 'Bữa Sáng Chay Ruyi', name_id: 'Sarapan Vegetarian Ruyi', walk_time_mins: 4, map_url: 'https://www.google.com/maps/search/?api=1&query=如意樂活蔬食早午餐+彰化', rating: 4.6, dine_in: true },
  { id: 'r_50lan', name_zh: '50嵐', name_en: '50 Lan Tea Shop', name_vi: 'Trà Sữa 50 Lan', name_id: '50 Lan Tea', walk_time_mins: 6, map_url: 'https://www.google.com/maps/search/?api=1&query=50嵐+彰化師大', rating: 4.4, dine_in: false },
  { id: 'r_cow_mama', name_zh: '牛媽媽專業飲料茶坊', name_en: 'Cow Mama Tea Shop', name_vi: 'Trà Sữa Cow Mama', name_id: 'Kedai Teh Cow Mama', walk_time_mins: 5, map_url: 'https://www.google.com/maps/search/?api=1&query=牛媽媽專業飲料茶坊+彰化', rating: 4.5, dine_in: false },
  { id: 'ChIJNRL4xKc5aTQRJ-fKqtPKmlo', name_zh: 'Yuki 咖哩', name_en: 'Yuki Curry', name_vi: 'Cơm Cà Ri Yuki', name_id: 'Kari Yuki', walk_time_mins: 2, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJNRL4xKc5aTQRJ-fKqtPKmlo', rating: 4.8, dine_in: true },
  { id: 'ChIJse4ud8I4aTQRDL2anIqLGKk', name_zh: '蓋飯家族', name_en: 'Gai Fan Jia Zu', name_vi: 'Quán Cơm Phủ Gai Fan Jia Zu', name_id: 'Gai Fan Jia Zu', walk_time_mins: 2, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJse4ud8I4aTQRDL2anIqLGKk', rating: 3.6, dine_in: true },
  { id: 'ChIJR0tjDeo4aTQR7XXqY9_l2P4', name_zh: '我家炸雞（師大店）', name_en: 'Wo Jia Fried Chicken', name_vi: 'Gà Rán Wo Jia', name_id: 'Ayam Goreng Wo Jia', walk_time_mins: 2, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJR0tjDeo4aTQR7XXqY9_l2P4', rating: 3.7, dine_in: false },
  { id: 'ChIJk1o-iEA5aTQRitY8V8umdBc', name_zh: '日香滷味（彰師大）', name_en: 'Ri Xiang Braised Delicacies', name_vi: 'Món Kho Đài Loan Ri Xiang', name_id: 'Lu Wei Ri Xiang', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJk1o-iEA5aTQRitY8V8umdBc', rating: 4.7, dine_in: false },
  { id: 'ChIJJausjrQ5aTQRp5GSo0khp5U', name_zh: '品禾臭臭鍋（師大總店）', name_en: 'Pin He Mini Hotpot', name_vi: 'Lẩu Mini Pin He', name_id: 'Hotpot Mini Pin He', walk_time_mins: 3, map_url: 'https://www.google.com/maps/place//data=!4m2!3m1!19sChIJJausjrQ5aTQRp5GSo0khp5U', rating: 3.8, dine_in: true },
];

const initialMenu = [
  // 完整收錄 18 家餐廳菜單
  ...buildPinHeHotpotItems(),
  ...buildRiXiangLuWeiItems(),
  ...buildWoJiaFriedChickenItems(),
  ...buildYukiCurryItems(),
  ...buildGaiFanJiaZuItems(),
  ...buildLaoKItems(),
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
    disclaimer: '熱量與過敏原資訊僅供參考，由社群共同維護。',
    disclaimer_full: '免責聲明：本站採免登入輕量體驗與社群信任制，所有熱量預估與過敏原資訊（標註「社群提供」）皆僅供參考；若有嚴重過敏體質，請務必於點餐前向店家再次確認。',
    guest_note: '免登入即可完整使用搜尋、篩選、抽籤與回報',
    community_provided: '社群提供',
    community_updated: '社群已更新',
    report_trust_note: '社群信任制：無須登入即可回報，送出後將即時標註為「社群提供」供同學參考。',
    favorites: '個人收藏',
    optional_login: '登入收藏',
    logout: '登出',
    login_title: '選用登入：啟用個人收藏',
    login_desc: '核心功能（搜尋、篩選、抽籤、回報）皆免登入即可使用！登入暱稱即可啟用您的「個人收藏」清單。',
    nickname_label: '輸入暱稱或學號',
    nickname_placeholder: '例如：彰師大吃貨、小明',
    login_btn: '啟用個人收藏',
    no_results: '找不到符合條件的餐點。',
    rolling: '為您抽籤中...', pick_again: '再抽一次', close: '關閉', recommended: '為您推薦！',
    read_more: '...展開', show_less: '收起',
    add_item: '新增餐點', store_name: '店家名稱', meal_name: '餐點名稱', price_input: '價格',
    auto_eval_add: 'AI 評估並新增', generating: '生成中...', error_gen: '生成失敗，請再試一次。',
    synced_pool: '已同步篩選條件',
    pool_count_prefix: '從',
    pool_count_suffix: '道符合餐點中抽選',
    empty_pool_title: '目前沒有符合條件的餐點',
    empty_pool_desc: '目前的篩選條件較嚴格（共 0 筆符合），建議放寬「排除過敏原」、「價格」、「距離」或「特殊飲食」條件後再抽一次！',
    relax_filters: '一鍵放寬並重置條件',
    open_filters: '調整詳細篩選',
    all_pool_hint: '目前從全部餐點中隨機抽選'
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
    disclaimer: 'Calories and allergens are estimated. For reference only.',
    disclaimer_full: 'Disclaimer: This app offers a no-login lightweight experience with a community trust model. Estimated calories and allergen info ("Community Provided") are for reference only; please confirm with the restaurant for severe allergies.',
    guest_note: 'No login required for search, filters, dice roll & reporting',
    community_provided: 'Community Provided',
    community_updated: 'Community Updated',
    report_trust_note: 'Community Trust: No login needed to report. Updates are tagged as "Community Provided" for peers.',
    favorites: 'Favorites',
    optional_login: 'Sign in',
    logout: 'Sign out',
    login_title: 'Optional Sign-In: Personal Favorites',
    login_desc: 'Core features require no login! Sign in optionally with a nickname to unlock your Personal Favorites list.',
    nickname_label: 'Nickname or Student ID',
    nickname_placeholder: 'e.g. Foodie, Alex',
    login_btn: 'Enable Favorites',
    no_results: 'No matching items found.',
    rolling: 'Rolling...', pick_again: 'Roll Again', close: 'Close', recommended: 'Highly Recommended!',
    read_more: '...more', show_less: 'less',
    add_item: 'Add Item', store_name: 'Store Name', meal_name: 'Meal Name', price_input: 'Price',
    auto_eval_add: 'AI Eval & Add', generating: 'Generating...', error_gen: 'Failed to generate, try again.',
    synced_pool: 'Filters Synced',
    pool_count_prefix: 'Drawing from',
    pool_count_suffix: 'matching items',
    empty_pool_title: 'No Matching Meals Found',
    empty_pool_desc: 'Your current filters are quite strict (0 matches). Try relaxing allergen exclusions, price, distance, or dietary filters and roll again!',
    relax_filters: 'Relax & Reset Filters',
    open_filters: 'Adjust Filters',
    all_pool_hint: 'Drawing from all available meals'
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
    disclaimer: 'Chỉ mang tính chất tham khảo.',
    disclaimer_full: 'Miễn trừ trách nhiệm: Ứng dụng không cần đăng nhập và hoạt động theo cơ chế tin cậy cộng đồng. Thông tin calo và dị ứng ("Cộng đồng đóng góp") chỉ mang tính tham khảo; vui lòng xác nhận lại với quán nếu bạn bị dị ứng nặng.',
    guest_note: 'Không cần đăng nhập để tìm kiếm, lọc và báo cáo',
    community_provided: 'Cộng đồng đóng góp',
    community_updated: 'Cộng đồng đã cập nhật',
    report_trust_note: 'Tin cậy cộng đồng: Báo cáo không cần đăng nhập, sẽ hiển thị nhãn "Cộng đồng đóng góp".',
    favorites: 'Yêu thích',
    optional_login: 'Đăng nhập',
    logout: 'Đăng xuất',
    login_title: 'Đăng nhập tùy chọn: Món yêu thích',
    login_desc: 'Tìm kiếm, lọc và báo cáo đều không cần đăng nhập! Đăng nhập tùy chọn để lưu danh sách Yêu thích của riêng bạn.',
    nickname_label: 'Nhập biệt danh hoặc Mã SV',
    nickname_placeholder: 'VD: Minh, NCUE Foodie',
    login_btn: 'Bật mục Yêu thích',
    no_results: 'Không tìm thấy kết quả.',
    rolling: 'Đang quay...', pick_again: 'Quay lại', close: 'Đóng', recommended: 'Gợi ý cho bạn!',
    read_more: '...thêm', show_less: 'thu gọn',
    add_item: 'Thêm món', store_name: 'Tên quán', meal_name: 'Tên món', price_input: 'Giá',
    auto_eval_add: 'Đánh giá & Thêm', generating: 'Đang tạo...', error_gen: 'Tạo thất bại, thử lại.',
    synced_pool: 'Đã đồng bộ bộ lọc',
    pool_count_prefix: 'Chọn từ',
    pool_count_suffix: 'món phù hợp',
    empty_pool_title: 'Không có món nào phù hợp',
    empty_pool_desc: 'Bộ lọc hiện tại khá chặt (0 kết quả). Hãy thử nới lỏng điều kiện dị ứng, giá, khoảng cách hoặc chế độ ăn rồi quay lại nhé!',
    relax_filters: 'Nới lỏng & Đặt lại bộ lọc',
    open_filters: 'Chỉnh bộ lọc',
    all_pool_hint: 'Đang quay ngẫu nhiên từ tất cả món ăn'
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
    disclaimer: 'Hanya untuk referensi.',
    disclaimer_full: 'Penafian: Aplikasi ini ringan tanpa login dengan sistem kepercayaan komunitas. Perkiraan kalori dan info alergen ("Info Komunitas") hanya sebagai referensi; harap konfirmasi langsung ke restoran jika alergi berat.',
    guest_note: 'Tanpa login untuk mencari, memfilter, dan melapor',
    community_provided: 'Info Komunitas',
    community_updated: 'Diperbarui Komunitas',
    report_trust_note: 'Kepercayaan Komunitas: Lapor tanpa login; pembaruan langsung ditandai "Info Komunitas".',
    favorites: 'Favorit',
    optional_login: 'Masuk',
    logout: 'Keluar',
    login_title: 'Masuk Opsional: Daftar Favorit',
    login_desc: 'Fitur utama bebas login! Masuk secara opsional dengan nama panggilan untuk menyimpan daftar Favorit pribadi Anda.',
    nickname_label: 'Nama panggilan atau NIM',
    nickname_placeholder: 'Contoh: Budi, Foodie',
    login_btn: 'Aktifkan Favorit',
    no_results: 'Tidak ada item yang cocok.',
    rolling: 'Mengacak...', pick_again: 'Acak Lagi', close: 'Tutup', recommended: 'Rekomendasi untuk Anda!',
    read_more: '...selengkapnya', show_less: 'lebih sedikit',
    add_item: 'Tambah Menu', store_name: 'Nama Toko', meal_name: 'Nama Makanan', price_input: 'Harga',
    auto_eval_add: 'Evaluasi & Tambah', generating: 'Menghasilkan...', error_gen: 'Gagal menghasilkan.',
    synced_pool: 'Filter Tersinkron',
    pool_count_prefix: 'Diundi dari',
    pool_count_suffix: 'menu yang cocok',
    empty_pool_title: 'Tidak Ada Menu yang Cocok',
    empty_pool_desc: 'Filter saat ini terlalu ketat (0 menu cocok). Coba longgarkan pengecualian alergen, harga, jarak, atau diet lalu acak lagi!',
    relax_filters: 'Longgarkan & Reset Filter',
    open_filters: 'Atur Filter',
    all_pool_hint: 'Mengacak dari semua menu tersedia'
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

const FoodCard = ({ item, lang, t, openReportModal, restaurants, isFavorite, onToggleFavorite }) => {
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
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <button
            onClick={() => onToggleFavorite(item.id)}
            title={t.favorites}
            aria-label={t.favorites}
            className={`w-8 h-8 rounded-full backdrop-blur-sm border shadow-sm flex items-center justify-center transition-all hover:scale-110 active:scale-95 ${
              isFavorite
                ? 'bg-rose-500 border-rose-500 text-white'
                : 'bg-white/95 border-orange-200/80 text-stone-400 hover:text-rose-500'
            }`}
          >
            <IconHeart filled={isFavorite} />
          </button>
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
          <div className="bg-rose-50/60 px-3 py-2.5 rounded-2xl border border-rose-100/90 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-rose-700 font-bold shrink-0 flex items-center gap-1">
                <span>⚠️</span>
                <span>{t.allergens}</span>
              </span>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  item.communityReported
                    ? 'bg-amber-100/90 text-amber-800 border-amber-300'
                    : 'bg-white/80 text-stone-500 border-stone-200/80'
                }`}
                title={t.disclaimer}
              >
                <span>🤝</span>
                <span>{item.communityReported ? t.community_updated : t.community_provided}</span>
              </span>
            </div>
            <div className="flex items-center justify-end">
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

  // Optional Login & Personal Favorites State (Core features stay 100% no-login)
  const [currentUser, setCurrentUser] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginNickname, setLoginNickname] = useState('');
  const [pendingFavId, setPendingFavId] = useState(null);

  // States
  const [randomModalOpen, setRandomModalOpen] = useState(false);
  const [rolling, setRolling] = useState(false);
  const [randomItem, setRandomItem] = useState(null);
  const rollIntervalRef = useRef(null);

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
      const matchFavorite = !favoritesOnly || favoriteIds.includes(item.id);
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

      return matchStore && matchCategory && matchFavorite && matchSearch && matchTakeout && matchDineIn && matchOpen && 
             matchHalal && matchVeg && matchLowCarb && matchHighProtein &&
             matchDistance && matchPrice && matchRating && matchCal && matchAllergens;
    });
  }, [menuItems, search, selectedStore, selectedCategory, favoritesOnly, favoriteIds, filters, restaurants]);

  // Active Filter Summary Badges (for Random Picker sync transparency)
  const activeFilterBadges = useMemo(() => {
    const badges = [];
    if (search.trim()) badges.push(`🔍 "${search.trim()}"`);
    if (selectedStore !== 'all') {
      const st = restaurants.find(r => r.id === selectedStore);
      if (st) badges.push(`🏪 ${st[`name_${lang}`] || st.name_zh}`);
    }
    if (selectedCategory !== 'all') {
      const cat = FOOD_CATEGORIES.find(c => c.id === selectedCategory);
      if (cat) badges.push(`${cat.icon} ${lang === 'id' ? cat.id_lang : (cat[lang] || cat.zh)}`);
    }
    if (favoritesOnly) badges.push(`❤️ ${t.favorites}`);
    if (filters.open_now) badges.push(`🟢 ${t.open_now}`);
    if (filters.dine_in) badges.push(`🪑 ${t.dine_in}`);
    if (filters.takeout) badges.push(`🛍️ ${t.takeout}`);
    if (filters.distance) badges.push(`🚶 ≤ ${filters.distance}${t.mins}`);
    if (filters.price) badges.push(`💰 ≤ $${filters.price}`);
    if (filters.cal) badges.push(`🔥 ≤ ${filters.cal}`);
    if (filters.rating) badges.push(`★ ${filters.rating}+`);
    if (filters.halal) badges.push(`☪️ ${t.halal}`);
    if (filters.veg) badges.push(`🌿 ${t.veg}`);
    if (filters.low_carb) badges.push(`🥑 ${t.low_carb}`);
    if (filters.high_protein) badges.push(`💪 ${t.high_protein}`);
    filters.excludeAllergens.forEach(a => {
      const meta = getAllergenMeta(a);
      badges.push(`🚫 ${meta.icon} ${meta[lang] || meta.zh}`);
    });
    return badges;
  }, [search, selectedStore, selectedCategory, favoritesOnly, filters, restaurants, lang, t]);

  // Cleanup rolling timer on unmount or when filter pool updates
  useEffect(() => {
    return () => {
      if (rollIntervalRef.current) clearInterval(rollIntervalRef.current);
    };
  }, []);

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
    setFavoritesOnly(false);
    setFilters({ takeout: false, dine_in: false, open_now: false, distance: null, price: null, cal: null, rating: null, halal: false, veg: false, low_carb: false, high_protein: false, excludeAllergens: [] });
  };

  const handleToggleFavorite = (itemId) => {
    if (!currentUser) {
      setPendingFavId(itemId);
      setLoginModalOpen(true);
      return;
    }
    setFavoriteIds(prev => prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]);
  };

  const handleToggleFavoritesFilter = () => {
    if (!currentUser) {
      setPendingFavId(null);
      setLoginModalOpen(true);
      return;
    }
    setFavoritesOnly(prev => !prev);
  };

  const handleOptionalLogin = () => {
    const trimmed = loginNickname.trim();
    if (!trimmed) return;
    setCurrentUser({ name: trimmed });
    if (pendingFavId) {
      setFavoriteIds(prev => prev.includes(pendingFavId) ? prev : [...prev, pendingFavId]);
      setPendingFavId(null);
    }
    setLoginNickname('');
    setLoginModalOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setFavoritesOnly(false);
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
          communityReported: true,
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
    // Clear any in-progress roll timer to prevent stale state updates
    if (rollIntervalRef.current) {
      clearInterval(rollIntervalRef.current);
      rollIntervalRef.current = null;
    }

    // Strictly use the live filteredData dynamic array
    const pool = filteredData;
    setRandomModalOpen(true);

    // Friendly guidance when 0 items match the active filters
    if (pool.length === 0) {
      setRolling(false);
      setRandomItem(null);
      return;
    }

    // If only 1 item matches, reveal it smoothly without redundant spins
    if (pool.length === 1) {
      setRolling(false);
      setRandomItem(pool[0]);
      return;
    }

    setRolling(true);
    let rollCount = 0;
    rollIntervalRef.current = setInterval(() => {
      const nextPick = pool[Math.floor(Math.random() * pool.length)];
      setRandomItem(nextPick);
      rollCount++;
      if (rollCount >= 15) {
        clearInterval(rollIntervalRef.current);
        rollIntervalRef.current = null;
        setRolling(false);
      }
    }, 100);
  };

  const closeRandomModal = () => {
    if (rollIntervalRef.current) {
      clearInterval(rollIntervalRef.current);
      rollIntervalRef.current = null;
    }
    setRolling(false);
    setRandomModalOpen(false);
  };

  const handleRelaxAndReset = () => {
    resetFilters();
    setSearch('');
    closeRandomModal();
  };

  const handleAdjustFilters = () => {
    setShowAdvanced(true);
    closeRandomModal();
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
      item.id === reportItem.id
        ? { ...item, allergens: Array.from(new Set([...(item.allergens || []), ...selectedAllergens])), communityReported: true }
        : item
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
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 bg-[#FFFBF5]/90 backdrop-blur-md border-b border-orange-100/80">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
            {/* Brand Logo: keep on a single line on narrow mobile screens */}
            <div className="inline-flex items-center font-black text-lg sm:text-2xl tracking-tight text-stone-800 whitespace-nowrap shrink-0">
              <span>Eat</span>
              <span className="text-orange-500 ml-1">蝦米</span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 shrink-0">
              {currentUser ? (
                <div className="flex items-center gap-1 sm:gap-1.5 bg-rose-50 border border-rose-200/80 px-2 sm:px-2.5 py-1 rounded-xl">
                  <span className="text-rose-600 text-xs font-extrabold flex items-center gap-1">
                    <IconUser />
                    <span className="max-w-[56px] sm:max-w-[72px] truncate">{currentUser.name}</span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-[11px] font-bold text-stone-400 hover:text-rose-600 transition ml-0.5 whitespace-nowrap"
                  >
                    {t.logout}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setPendingFavId(null); setLoginModalOpen(true); }}
                  className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-white border border-orange-200 text-orange-600 hover:bg-orange-50 transition shadow-sm shrink-0"
                  title={t.login_title}
                >
                  <IconUser />
                  <span className="hidden sm:inline">{t.optional_login}</span>
                </button>
              )}
              <div className="flex items-center bg-orange-50/90 p-0.5 sm:p-1 rounded-xl border border-orange-100 gap-0.5 sm:gap-1">
                {[
                  { code: 'zh', flag: '🇹🇼', label: '繁中' },
                  { code: 'en', flag: '🇺🇸', label: 'EN' },
                  { code: 'vi', flag: '🇻🇳', label: 'VI' },
                  { code: 'id', flag: '🇮🇩', label: 'ID' }
                ].map(l => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-sm font-bold whitespace-nowrap transition-all ${
                      lang === l.code
                        ? 'bg-orange-500 text-white shadow-sm shadow-orange-200'
                        : 'text-stone-500 hover:text-orange-600 hover:bg-white/80'
                    }`}
                  >
                    <span className="text-xs sm:text-sm leading-none">{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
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
                <button onClick={handleToggleFavoritesFilter} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition border ${favoritesOnly ? 'bg-rose-500 border-rose-500 text-white shadow-md shadow-rose-200' : 'bg-white border-rose-100 text-rose-600 hover:bg-rose-50 hover:border-rose-200'}`}>
                  <IconHeart filled={favoritesOnly} />
                  <span>{t.favorites}{currentUser ? ` (${favoriteIds.length})` : ''}</span>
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

                  {/* Exclude Allergens Filter */}
                  <div className="mb-5">
                    <div className="text-sm font-bold text-rose-700 mb-2 flex items-center">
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
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors border ${
                              isExcluded
                                ? 'bg-rose-500 border-rose-500 text-white shadow-sm'
                                : 'bg-orange-50/50 border-orange-100 text-stone-600 hover:bg-rose-50 hover:border-rose-200'
                            }`}
                          >
                            <span>{opt.icon}</span>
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

          {/* Filtered Menu Grid */}
          {filteredData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredData.map(item => (
                <FoodCard
                  key={item.id}
                  item={item}
                  lang={lang}
                  t={t}
                  restaurants={restaurants}
                  openReportModal={openReportModal}
                  isFavorite={Boolean(currentUser && favoriteIds.includes(item.id))}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-white/80 rounded-3xl border border-orange-100 max-w-lg mx-auto">
              <div className="text-4xl mb-3">🍽️</div>
              <div className="text-stone-700 font-extrabold text-lg mb-2">{t.no_results}</div>
              <p className="text-stone-500 text-sm mb-5">{t.empty_pool_desc}</p>
              <button
                onClick={handleRelaxAndReset}
                className="px-6 py-2.5 rounded-full font-bold text-white bg-orange-500 hover:bg-orange-600 shadow-md shadow-orange-200 transition text-sm"
              >
                {t.relax_filters}
              </button>
            </div>
          )}
        </main>

        {/* Footer Disclaimer */}
        <footer className="text-center text-stone-500 text-xs sm:text-sm py-8 max-w-3xl mx-auto px-6 border-t border-orange-100/80 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-700 font-bold text-xs">
            <span>✨</span>
            <span>{t.guest_note}</span>
          </div>
          <p className="leading-relaxed text-stone-400">{t.disclaimer_full}</p>
        </footer>
      </div>

      {/* Optional Login Modal for Personal Favorites */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-sm shadow-2xl border border-orange-100 overflow-hidden animate-in fade-in zoom-in duration-200 relative">
            <button onClick={() => setLoginModalOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 z-10 p-1 rounded-full hover:bg-orange-50 transition">
              <IconX />
            </button>
            <div className="p-6 border-b border-orange-100 bg-rose-50/40">
              <h2 className="text-lg font-extrabold text-stone-800">{t.login_title}</h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1.5 leading-relaxed">{t.login_desc}</p>
            </div>
            <div className="p-6">
              <label className="block text-sm font-bold text-stone-600 mb-1.5">{t.nickname_label}</label>
              <input
                type="text"
                placeholder={t.nickname_placeholder}
                value={loginNickname}
                onChange={(e) => setLoginNickname(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleOptionalLogin(); }}
                className="w-full bg-orange-50/30 border border-orange-200 rounded-xl px-4 py-2.5 text-stone-800 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-200 transition"
              />
            </div>
            <div className="p-4 bg-orange-50/30 border-t border-orange-100 flex gap-3">
              <button
                onClick={() => setLoginModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl font-bold text-stone-500 hover:text-stone-700 bg-white border border-orange-100 transition"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleOptionalLogin}
                disabled={!loginNickname.trim()}
                className={`flex-1 py-2.5 rounded-xl font-bold text-white transition ${
                  loginNickname.trim()
                    ? 'bg-rose-500 hover:bg-rose-600 shadow-md shadow-rose-200'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                {t.login_btn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button (Always clickable; shows synced pool count badge) */}
      <button 
        onClick={rollDice}
        title={`${t.synced_pool} (${filteredData.length})`}
        className={`fixed bottom-7 right-7 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white transition-all hover:scale-110 active:scale-95 z-40 ring-4 ring-white
          ${filteredData.length === 0 
            ? 'bg-gradient-to-br from-stone-400 to-stone-500 hover:from-orange-400 hover:to-rose-400' 
            : 'bg-gradient-to-br from-orange-400 via-orange-500 to-rose-500 hover:shadow-orange-400/50'}`}
      >
        <IconDice />
        <span className={`absolute -top-1.5 -right-1.5 min-w-[26px] h-[26px] px-1.5 rounded-full text-xs font-black flex items-center justify-center border-2 border-white shadow-md ${
          filteredData.length === 0 ? 'bg-rose-500 text-white' : 'bg-amber-400 text-stone-900'
        }`}>
          {filteredData.length}
        </span>
      </button>

      {/* Random Gacha Modal (Strictly synced with filteredData) */}
      {randomModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
          <div className="bg-[#FFFBF5] rounded-3xl w-full max-w-md shadow-2xl border border-orange-100 overflow-hidden animate-in fade-in zoom-in duration-200 relative max-h-[90vh] flex flex-col">
            <button onClick={closeRandomModal} className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 z-10 p-1 rounded-full hover:bg-orange-100/60 transition">
              <IconX />
            </button>

            {filteredData.length === 0 || (!randomItem && !rolling) ? (
              /* Friendly Empty-Pool Guidance State */
              <div className="p-8 text-center">
                <div className="mx-auto w-16 h-16 bg-rose-100 text-rose-500 rounded-2xl flex items-center justify-center mb-4 text-3xl shadow-inner">
                  🍽️
                </div>
                <h2 className="text-xl font-black text-stone-800 mb-2">{t.empty_pool_title}</h2>
                <p className="text-sm text-stone-500 leading-relaxed mb-5">
                  {t.empty_pool_desc}
                </p>

                {activeFilterBadges.length > 0 && (
                  <div className="bg-white/90 border border-orange-100 rounded-2xl p-3.5 mb-6 text-left">
                    <div className="text-xs font-bold text-stone-400 mb-2">{t.synced_pool}：</div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeFilterBadges.map((badge, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200/80 text-orange-700 text-xs font-bold">
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    onClick={handleAdjustFilters}
                    className="flex-1 py-2.5 px-4 rounded-xl font-bold text-stone-600 bg-white border border-orange-200 hover:bg-orange-50 transition text-sm"
                  >
                    {t.open_filters}
                  </button>
                  <button
                    onClick={handleRelaxAndReset}
                    className="flex-1 py-2.5 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 shadow-md shadow-orange-200 transition text-sm"
                  >
                    {t.relax_filters}
                  </button>
                </div>
              </div>
            ) : (
              /* Synced Random Picker Result State */
              <>
                <div className="p-6 pb-4 text-center bg-gradient-to-b from-orange-100/70 to-[#FFFBF5]">
                  <div className={`mx-auto w-14 h-14 bg-gradient-to-br from-orange-400 to-rose-500 text-white rounded-2xl flex items-center justify-center mb-3 shadow-lg shadow-orange-200 ${rolling ? 'animate-spin' : 'animate-bounce'}`}>
                    <IconDice />
                  </div>
                  <h2 className="text-2xl font-black mb-1 text-stone-800">{rolling ? t.rolling : t.recommended}</h2>

                  {/* Synced Pool Info Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-orange-200/80 text-xs font-bold text-orange-700 shadow-sm mt-1">
                    <span>🎯</span>
                    <span>
                      {t.synced_pool}：{t.pool_count_prefix} {filteredData.length} {t.pool_count_suffix}
                    </span>
                  </div>

                  {/* Active Filter Summary Pills */}
                  {activeFilterBadges.length > 0 ? (
                    <div className="flex flex-wrap justify-center gap-1.5 mt-2.5">
                      {activeFilterBadges.map((badge, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-full bg-orange-50 border border-orange-200/70 text-orange-700 text-[11px] font-bold">
                          {badge}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-stone-400 font-medium mt-2">{t.all_pool_hint}</div>
                  )}
                </div>
                
                <div className="px-6 pb-5 overflow-y-auto">
                   {randomItem ? (
                     <div className={`transition-opacity duration-300 ${rolling ? 'opacity-50 blur-sm pointer-events-none' : 'opacity-100'}`}>
                        <FoodCard
                          item={randomItem}
                          lang={lang}
                          t={t}
                          restaurants={restaurants}
                          openReportModal={openReportModal}
                          isFavorite={Boolean(currentUser && favoriteIds.includes(randomItem.id))}
                          onToggleFavorite={handleToggleFavorite}
                        />
                     </div>
                   ) : null}
                </div>

                {!rolling && (
                  <div className="p-4 border-t border-orange-100 bg-white/80 flex justify-center gap-3">
                     <button onClick={closeRandomModal} className="px-5 py-2.5 rounded-full font-bold text-stone-500 hover:text-stone-700 bg-stone-100 hover:bg-stone-200/70 transition text-sm">
                       {t.close}
                     </button>
                     <button onClick={rollDice} className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-2.5 rounded-full shadow-md shadow-orange-200 transition text-sm">
                       {t.pick_again}
                     </button>
                  </div>
                )}
              </>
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
