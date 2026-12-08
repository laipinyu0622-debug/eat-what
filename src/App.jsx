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
    ['ph33', '單點：豬肉片', 'Side: Sliced Pork', 'Gọi thêm: Thịt Heo Thái Lát', 'Tambahan: Irisan Daging Babi', 40, '210-270', [], ['小菜', '高蛋白'], ['Side', 'Pork'], ['Gọi thêm', 'Thịt heo'], ['Tambahan', 'Babi'], false, true, true, '鮮嫩豬肉片一份，加量超滿足。', 'Extra portion of tender sliced pork.', 'Thêm 1 phần thịt heo thái lát mềm ngon.', 'Tambahan irisan daging babi empuk.'],
    ['ph34', '單點：羊肉片', 'Side: Sliced Lamb', 'Gọi thêm: Thịt Cừu Thái Lát', 'Tambahan: Irisan Daging Domba', 50, '230-290', [], ['小菜', '高蛋白'], ['Side', 'Lamb'], ['Gọi thêm', 'Thịt cừu'], ['Tambahan', 'Domba'], false, true, true, '香氣濃郁的嫩羊肉片一份。', 'Tender flavorful sliced lamb add-on.', 'Thịt cừu thái lát thơm mềm gọi thêm.', 'Tambahan irisan daging domba empuk.'],
    ['ph35', '單點：金針菇', 'Side: Enoki Mushrooms', 'Gọi thêm: Nấm Kim Châm', 'Tambahan: Jamur Enoki', 30, '40-60', [], ['小菜', '素食可'], ['Side', 'Mushroom'], ['Gọi thêm', 'Nấm'], ['Tambahan', 'Jamur'], true, true, false, '爽脆低卡的金針菇一份。', 'Crisp low-calorie enoki mushrooms.', 'Nấm kim châm giòn ngọt ít calo.', 'Jamur enoki renyah rendah kalori.'],
    ['ph36', '單點：杏鮑菇', 'Side: King Oyster Mushroom', 'Gọi thêm: Nấm Đùi Gà', 'Tambahan: Jamur Tiram Raja', 30, '50-75', [], ['小菜', '素食可'], ['Side', 'Mushroom'], ['Gọi thêm', 'Nấm'], ['Tambahan', 'Jamur'], true, true, false, '厚切多汁的Q彈杏鮑菇。', 'Juicy sliced king oyster mushrooms.', 'Nấm đùi gà thái lát giòn ngọt.', 'Irisan jamur tiram raja juicy.'],
    ['ph37', '單點：大陸妹', 'Side: Fresh Lettuce Greens', 'Gọi thêm: Rau Xà Lách Tươi', 'Tambahan: Selada Segar', 30, '35-55', [], ['小菜', '素食可'], ['Side', 'Veg'], ['Gọi thêm', 'Rau xanh'], ['Tambahan', 'Sayur'], true, true, false, '現燙爽脆鮮嫩大陸妹青菜。', 'Crisp fresh Taiwanese lettuce greens.', 'Rau xà lách tươi giòn nhúng lẩu.', 'Sayur selada segar renyah.'],
    ['ph38', '單點：凍豆腐', 'Side: Frozen Sponge Tofu', 'Gọi thêm: Đậu Hũ Đông Lạnh', 'Tambahan: Tahu Beku', 20, '110-150', ['大豆'], ['小菜', '素食可'], ['Side', 'Tofu'], ['Gọi thêm', 'Đậu hũ'], ['Tambahan', 'Tahu'], true, true, true, '孔隙吸滿湯汁的經典火鍋凍豆腐。', 'Spongy frozen tofu that absorbs rich broth.', 'Đậu hũ đông lạnh thấm đẫm nước lẩu.', 'Tahu beku yang meresap kuah hotpot.'],
    ['ph39', '單點：貢丸', 'Side: Pork Meatballs', 'Gọi thêm: Thịt Viên Đài Loan', 'Tambahan: Bakso Babi', 30, '160-210', ['大豆'], ['小菜'], ['Side', 'Meatballs'], ['Gọi thêm', 'Thịt viên'], ['Tambahan', 'Bakso'], false, true, true, '彈牙多汁的經典台式貢丸。', 'Bouncy juicy Taiwanese pork meatballs.', 'Thịt viên Đài Loan dai ngon.', 'Bakso babi kenyal khas Taiwan.'],
    ['ph40', '單點：魚餃', 'Side: Fish Dumplings', 'Gọi thêm: Há Cảo Cá', 'Tambahan: Pangsit Ikan', 30, '150-200', ['魚類', '小麥麩質'], ['小菜', '火鍋料'], ['Side', 'Fish'], ['Gọi thêm', 'Há cảo cá'], ['Tambahan', 'Ikan'], false, false, true, '外皮滑Q鮮甜的手工魚餃。', 'Savory bouncy fish-skin dumplings.', 'Há cảo cá dai ngon đậm vị.', 'Pangsit ikan kenyal dan gurih.'],
    ['ph41', '單點：蛋餃', 'Side: Egg Dumplings', 'Gọi thêm: Há Cảo Trứng', 'Tambahan: Pangsit Telur', 30, '160-210', ['大豆'], ['小菜', '火鍋料'], ['Side', 'Egg'], ['Gọi thêm', 'Há cảo trứng'], ['Tambahan', 'Telur'], false, true, true, '蛋香撲鼻的飽滿肉餡蛋餃。', 'Fragrant golden egg dumplings.', 'Há cảo vỏ trứng thơm ngon.', 'Pangsit kulit telur gurih.'],
    ['ph42', '單點：鑫鑫腸', 'Side: Mini Hotpot Sausages', 'Gọi thêm: Xúc Xích Mini', 'Tambahan: Sosis Mini', 30, '180-230', ['大豆'], ['小菜', '火鍋料'], ['Side', 'Sausage'], ['Gọi thêm', 'Xúc xích'], ['Tambahan', 'Sosis'], false, true, false, '火鍋必備彈嫩小熱狗鑫鑫腸。', 'Classic mini hotpot sausages.', 'Xúc xích mini quen thuộc ăn lẩu.', 'Sosis mini klasik untuk hotpot.'],
    ['ph43', '單點：王子麵', 'Side: Instant Hotpot Noodles', 'Gọi thêm: Mì Gói Ăn Lẩu', 'Tambahan: Mie Instan Hotpot', 15, '240-290', ['小麥麩質', '大豆'], ['小菜', '素食可'], ['Side', 'Noodles'], ['Gọi thêm', 'Mì gói'], ['Tambahan', 'Mie'], true, false, false, '吸滿火鍋精華湯汁的經典王子麵。', 'Classic instant noodles cooked in hotpot broth.', 'Mì gói ăn lẩu thấm vị cực ngon.', 'Mie instan klasik untuk kuah hotpot.'],
    ['ph44', '單點：烏龍麵', 'Side: Chewy Udon Noodles', 'Gọi thêm: Mì Udon Dai', 'Tambahan: Mie Udon Kenyal', 20, '260-320', ['小麥麩質'], ['小菜', '素食可'], ['Side', 'Udon'], ['Gọi thêm', 'Udon'], ['Tambahan', 'Udon'], true, false, false, '滑順Q彈的讚岐口感烏龍麵。', 'Smooth chewy udon noodles.', 'Sợi mì udon mềm dai hấp dẫn.', 'Mie udon kenyal dan lembut.'],
    ['ph45', '單點：白飯', 'Side: Steamed White Rice', 'Gọi thêm: Cơm Trắng', 'Tambahan: Nasi Putih', 10, '220-260', [], ['小菜', '素食可', '銅板價'], ['Side', 'Rice'], ['Gọi thêm', 'Cơm'], ['Tambahan', 'Nasi'], true, false, false, '香Q飽滿白飯一碗只要$10。', 'Steamed white rice bowl for $10.', 'Chén cơm trắng dẻo thơm chỉ $10.', 'Semangkuk nasi putih hangat hanya $10.'],
    ['ph46', '單點：雞蛋', 'Side: Fresh Egg', 'Gọi thêm: Trứng Gà Tươi', 'Tambahan: Telur Ayam Segar', 15, '75-90', [], ['小菜', '蛋奶素'], ['Side', 'Egg'], ['Gọi thêm', 'Trứng'], ['Tambahan', 'Telur'], true, true, true, '現打新鮮雞蛋一顆，煮半熟蛋最對味。', 'Fresh whole egg to poach in your hotpot.', 'Trứng gà tươi nhúng lẩu béo ngậy.', 'Telur ayam segar untuk direbus di hotpot.']
  ];

  return rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal,
    allergens, tags_zh, tags_en, tags_vi, tags_id, halal: false, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));
};

// Shared compact menu row mapper for restaurant builders
const mapCompactMenuRows = (r_id, rows) =>
  rows.map(([id, name_zh, name_en, name_vi, name_id, price, cal, allergens, tags_zh, tags_en, tags_vi, tags_id, veg, low_carb, high_protein, desc_zh, desc_en, desc_vi, desc_id, halal = false]) => ({
    id, r_id, name_zh, name_en, name_vi, name_id, price, takeout: true, open_now: true, cal,
    allergens, tags_zh, tags_en, tags_vi, tags_id, halal, veg, low_carb, high_protein,
    desc_zh, desc_en, desc_vi, desc_id
  }));

// Helper for concise categorized menu lists
const buildCatalogItems = (r_id, prefix, groups) =>
  mapCompactMenuRows(
    r_id,
    groups.flatMap((group, gIdx) =>
      group.items.map(([name_zh, name_en, name_vi, name_id, price, extraAllergens = []], iIdx) => [
        `${prefix}_${gIdx + 1}_${iIdx + 1}`,
        name_zh, name_en, name_vi, name_id, price, group.cal,
        Array.from(new Set([...(group.allergens || []), ...extraAllergens])),
        group.tags_zh, group.tags_en, group.tags_vi, group.tags_id,
        Boolean(group.veg), Boolean(group.low_carb), Boolean(group.high_protein),
        `${name_zh}，${group.desc_zh}`,
        `${name_en}. ${group.desc_en}`,
        `${name_vi}. ${group.desc_vi}`,
        `${name_id}. ${group.desc_id}`,
        Boolean(group.halal)
      ])
    )
  );

// 日香滷味（彰師大）
const buildRiXiangLuWeiItems = () => buildCatalogItems('ChIJk1o-iEA5aTQRitY8V8umdBc', 'rx', [
  {
    cal: '140-260', allergens: ['大豆'], tags_zh: ['滷味', '主食'], tags_en: ['Braised', 'Noodles'], tags_vi: ['Món kho', 'Mì'], tags_id: ['Lu Wei', 'Mie'], veg: true, low_carb: false, high_protein: false,
    desc_zh: '吸滿日香招牌中藥滷汁的彈牙主食。', desc_en: 'Chewy noodles soaked in Ri Xiang aromatic herbal braised sauce.', desc_vi: 'Mì thấm đẫm nước kho thảo mộc thơm lừng.', desc_id: 'Mie kenyal meresap kuah bumbu herbal khas Ri Xiang.',
    items: [
      ['王子麵', 'Instant Noodles', 'Mì Gói', 'Mie Instan', 20, ['小麥麩質']],
      ['科學麵', 'Crispy Instant Noodles', 'Mì Gói Giòn', 'Mie Kering', 20, ['小麥麩質']],
      ['意麵', 'Taiwanese Yi Noodles', 'Mì Ý Đài Loan', 'Mie Yi Taiwan', 25, ['小麥麩質']],
      ['蒸煮麵', 'Steamed Noodles', 'Mì Hấp', 'Mie Kukus', 25, ['小麥麩質']],
      ['冬粉', 'Glass Vermicelli', 'Miến', 'Soun', 20],
      ['烏龍麵', 'Udon Noodles', 'Mì Udon', 'Mie Udon', 25, ['小麥麩質']],
      ['粄條', 'Flat Rice Noodles', 'Hủ Tiếu Bản To', 'Kwetiau', 25],
      ['寬冬粉', 'Wide Vermicelli', 'Miến Bản To', 'Soun Lebar', 25]
    ]
  },
  {
    cal: '60-150', allergens: ['大豆'], tags_zh: ['滷味', '蔬菜', '素食可'], tags_en: ['Braised', 'Veggies'], tags_vi: ['Món kho', 'Rau củ'], tags_id: ['Lu Wei', 'Sayur'], veg: true, low_carb: true, high_protein: false,
    desc_zh: '清爽解膩的當季現燙滷味時蔬。', desc_en: 'Freshly blanched seasonal greens tossed in savory braised sauce.', desc_vi: 'Rau củ tươi luộc thấm nước kho thanh mát.', desc_id: 'Sayuran segar rebus dengan siraman saus semur gurih.',
    items: [
      ['高麗菜', 'Cabbage', 'Bắp Cải', 'Kol', 30],
      ['大陸妹', 'Taiwanese Lettuce', 'Rau Xà Lách', 'Selada', 30],
      ['空心菜', 'Water Spinach', 'Rau Muống', 'Kangkung', 30],
      ['青花菜', 'Broccoli', 'Bông Cải Xanh', 'Brokoli', 35],
      ['金針菇', 'Enoki Mushrooms', 'Nấm Kim Châm', 'Jamur Enoki', 30],
      ['杏鮑菇', 'King Oyster Mushroom', 'Nấm Đùi Gà', 'Jamur Tiram Raja', 35],
      ['香菇', 'Shiitake Mushrooms', 'Nấm Hương', 'Jamur Shiitake', 35],
      ['玉米筍', 'Baby Corn', 'Bắp Non', 'Jagung Muda', 35],
      ['四季豆', 'Green Beans', 'Đậu Que', 'Buncis', 35],
      ['白蘿蔔', 'Braised Daikon', 'Củ Cải Trắng', 'Lobak Putih', 25],
      ['海帶', 'Braised Kelp', 'Rong Biển', 'Rumput Laut', 20],
      ['木耳', 'Black Fungus', 'Mộc Nhĩ', 'Jamur Kuping', 25]
    ]
  },
  {
    cal: '120-260', allergens: ['大豆'], tags_zh: ['滷味', '豆製品', '高蛋白'], tags_en: ['Braised', 'Tofu'], tags_vi: ['Món kho', 'Đậu hũ'], tags_id: ['Lu Wei', 'Tahu'], veg: true, low_carb: true, high_protein: true,
    desc_zh: '滷得入味多汁的經典豆製品。', desc_en: 'Juicy soy-braised tofu delicacy.', desc_vi: 'Đậu hũ kho thấm vị thơm ngon.', desc_id: 'Aneka tahu semur gurih dan juicy.',
    items: [
      ['大豆干', 'Large Firm Tofu', 'Đậu Hũ Miếng Lớn', 'Tahu Padat Besar', 20],
      ['小豆干', 'Mini Braised Tofu', 'Đậu Hũ Nhỏ', 'Tahu Kecil', 15],
      ['百頁豆腐', 'Braised Hundred-Layer Tofu', 'Đậu Hũ Bách Diệp', 'Tahu Lembut', 25],
      ['蘭花干', 'Spongy Fried Tofu', 'Đậu Hũ Chiên Xốp', 'Tahu Goreng Spons', 25],
      ['豆皮', 'Tofu Skin', 'Tàu Hũ Ky', 'Kulit Tahu', 25],
      ['凍豆腐', 'Frozen Tofu', 'Đậu Hũ Đông Lạnh', 'Tahu Beku', 20],
      ['素雞', 'Braised Soy Roll', 'Gà Chay Kho', 'Tahu Gulung', 25],
      ['滷蛋', 'Braised Egg', 'Trứng Kho', 'Telur Semur', 15],
      ['鳥蛋', 'Quail Eggs', 'Trứng Cút', 'Telur Puyuh', 25],
      ['甜不辣', 'Taiwanese Tempura', 'Chả Cá Đài Loan', 'Tempura Ikan', 25, ['魚類', '小麥麩質']]
    ]
  },
  {
    cal: '180-320', allergens: ['大豆'], tags_zh: ['滷味', '肉類', '高蛋白'], tags_en: ['Braised', 'Meat'], tags_vi: ['Món kho', 'Thịt'], tags_id: ['Lu Wei', 'Daging'], veg: false, low_carb: true, high_protein: true,
    desc_zh: '鹹香入味、越嚼越香的招牌滷味肉品與火鍋料。', desc_en: 'Savory braised meat and classic hotpot bites.', desc_vi: 'Thịt kho đậm đà thơm ngon.', desc_id: 'Daging dan lauk semur gurih meresap.',
    items: [
      ['豬肉片', 'Sliced Pork', 'Thịt Heo Thái Lát', 'Irisan Babi', 45],
      ['牛肉片', 'Sliced Beef', 'Thịt Bò Thái Lát', 'Irisan Sapi', 55],
      ['腱子肉', 'Braised Pork Shank', 'Thịt Bắp Kho', 'Daging Sengkel', 55],
      ['豬耳朵', 'Braised Pig Ear', 'Tai Heo Kho', 'Telinga Babi Semur', 40],
      ['大腸頭', 'Braised Pork Intestine', 'Lòng Heo Kho', 'Usus Babi Semur', 50],
      ['鴨血', 'Braised Duck Blood', 'Huyết Vịt Kho', 'Darah Bebek Semur', 30],
      ['米血糕', 'Pig Blood Rice Cake', 'Bánh Nếp Huyết', 'Kue Beras Darah', 20],
      ['貢丸', 'Pork Meatballs', 'Thịt Viên', 'Bakso Babi', 25],
      ['水晶餃', 'Crystal Dumplings', 'Bánh Bột Lọc', 'Pangsit Kristal', 25],
      ['鑫鑫腸', 'Mini Sausages', 'Xúc Xích Mini', 'Sosis Mini', 25],
      ['雞胗', 'Braised Chicken Gizzard', 'Mề Gà Kho', 'Ampela Ayam Semur', 35],
      ['雞心', 'Braised Chicken Hearts', 'Tim Gà Kho', 'Hati Ayam Semur', 35]
    ]
  }
]);

// 我家炸雞（師大店）
const buildWoJiaFriedChickenItems = () => buildCatalogItems('ChIJR0tjDeo4aTQR7XXqY9_l2P4', 'wj', [
  {
    cal: '360-580', allergens: ['小麥麩質', '大豆'], tags_zh: ['炸物', '雞排', '高蛋白'], tags_en: ['Fried Chicken', 'Crispy'], tags_vi: ['Gà rán', 'Giòn'], tags_id: ['Ayam Goreng', 'Renyah'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '現點現炸外酥內嫩多汁，宵夜點心首選。', desc_en: 'Freshly fried crispy and juicy chicken specialty.', desc_vi: 'Gà chiên giòn nóng hổi thơm ngon.', desc_id: 'Ayam goreng renyah dan juicy khas Taiwan.',
    items: [
      ['招牌香雞排', 'Signature Crispy Chicken Cutlet', 'Gà Rán Miếng Lớn', 'Ayam Fillet Goreng Besar', 80],
      ['脆皮雞排', 'Extra-Crispy Chicken Cutlet', 'Gà Rán Da Giòn', 'Ayam Goreng Kulit Renyah', 85],
      ['無骨鹽酥雞', 'Boneless Popcorn Chicken', 'Gà Viên Chiên Giòn', 'Ayam Popcorn Tanpa Tulang', 60],
      ['三角骨', 'Crispy Chicken Cartilage', 'Sụn Gà Chiên Giòn', 'Tulang Muda Ayam Goreng', 60],
      ['酥炸雞腿', 'Crispy Fried Drumstick', 'Đùi Gà Rán', 'Paha Ayam Goreng', 55],
      ['香酥雞翅', 'Crispy Chicken Wings', 'Cánh Gà Rán', 'Sayap Ayam Goreng', 30],
      ['雞腿排', 'Fried Chicken Thigh Steak', 'Đùi Gà Lọc Xương Chiên', 'Steak Paha Ayam Goreng', 75],
      ['酥炸雞皮', 'Crispy Chicken Skin', 'Da Gà Chiên Giòn', 'Kulit Ayam Goreng', 40],
      ['香酥雞屁股（七里香）', 'Fried Chicken Tail', 'Phao Câu Gà Chiên', 'Brutu Ayam Goreng', 40],
      ['酥炸雞胗', 'Fried Chicken Gizzard', 'Mề Gà Chiên', 'Ampela Goreng', 40],
      ['酥炸雞心', 'Fried Chicken Hearts', 'Tim Gà Chiên', 'Jantung Ayam Goreng', 40],
      ['深海魷魚腳', 'Crispy Fried Squid Tentacles', 'Râu Mực Chiên Giòn', 'Cumi Goreng Renyah', 60, ['甲殼類']],
      ['雞塊（6塊）', 'Chicken Nuggets (6 pcs)', 'Gà Viên Nuggets (6 miếng)', 'Nugget Ayam (6 pcs)', 50]
    ]
  },
  {
    cal: '220-380', allergens: ['小麥麩質', '大豆'], tags_zh: ['炸物', '點心'], tags_en: ['Fried Snack', 'Sides'], tags_vi: ['Đồ chiên', 'Ăn vặt'], tags_id: ['Gorengan', 'Camilan'], veg: false, low_carb: false, high_protein: false,
    desc_zh: '撒上特製胡椒鹽與九層塔的台式經典炸物。', desc_en: 'Classic Taiwanese night-market fried snack with pepper salt.', desc_vi: 'Đồ chiên giòn rắc tiêu muối thơm lừng.', desc_id: 'Camilan goreng khas Taiwan dengan bumbu lada garam.',
    items: [
      ['甜不辣', 'Fried Fish Tempura', 'Chả Cá Chiên', 'Tempura Ikan Goreng', 35, ['魚類']],
      ['米血糕', 'Fried Rice Blood Cake', 'Bánh Huyết Chiên', 'Kue Beras Darah Goreng', 25],
      ['百頁豆腐', 'Crispy Hundred-Layer Tofu', 'Đậu Hũ Chiên Phồng', 'Tahu Goreng Renyah', 35],
      ['豆干', 'Fried Firm Tofu', 'Đậu Hũ Miếng Chiên', 'Tahu Padat Goreng', 25],
      ['芋粿巧', 'Fried Taro Cake', 'Bánh Khoai Môn Chiên', 'Kue Talas Goreng', 30],
      ['銀絲卷', 'Fried Sweet Mantou Roll', 'Bánh Bao Chiên Sữa', 'Mantou Goreng Manis', 35, ['牛奶']],
      ['熱狗（3支）', 'Mini Hot Dogs (3 pcs)', 'Xúc Xích Chiên (3 cây)', 'Sosis Goreng (3 pcs)', 25],
      ['起司條', 'Mozzarella Cheese Sticks', 'Phô Mai Que Chiên', 'Stik Keju Goreng', 45, ['牛奶']],
      ['洋蔥圈', 'Crispy Onion Rings', 'Hành Tây Chiên Vòng', 'Onion Ring', 40],
      ['花枝丸', 'Fried Cuttlefish Balls', 'Chả Mực Viên Chiên', 'Bakso Cumi Goreng', 35, ['甲殼類']]
    ]
  },
  {
    cal: '150-320', allergens: [], tags_zh: ['炸物', '素食可', '點心'], tags_en: ['Fried Veg', 'Fries'], tags_vi: ['Khoai chiên', 'Rau chiên'], tags_id: ['Kentang', 'Sayur Goreng'], veg: true, low_carb: false, high_protein: false,
    desc_zh: '酥脆涮嘴的現炸薯條與鮮甜時蔬。', desc_en: 'Crispy golden fries and fresh fried vegetables.', desc_vi: 'Khoai chiên giòn và rau củ chiên thơm ngon.', desc_id: 'Kentang dan sayuran goreng renyah.',
    items: [
      ['黃金脆薯', 'Golden Crispy Fries', 'Khoai Tây Chiên Giòn', 'Kentang Goreng Renyah', 40],
      ['甘梅地瓜條', 'Plum Sweet Potato Fries', 'Khoai Lang Chiên Xí Muội', 'Ubi Goreng Bumbu Plum', 40],
      ['薯餅', 'Crispy Hash Brown', 'Khoai Tây Nghiền Chiên', 'Hash Brown', 25],
      ['地瓜球', 'Crispy Sweet Potato Balls', 'Bánh Khoai Lang Chiên', 'Bola Ubi Goreng', 35],
      ['四季豆', 'Fried Green Beans', 'Đậu Que Chiên', 'Buncis Goreng', 40],
      ['杏鮑菇', 'Fried King Oyster Mushroom', 'Nấm Đùi Gà Chiên', 'Jamur Tiram Goreng', 45],
      ['青椒', 'Fried Green Bell Pepper', 'Ớt Chuông Xanh Chiên', 'Paprika Hijau Goreng', 35],
      ['花椰菜', 'Fried Broccoli', 'Bông Cải Chiên', 'Brokoli Goreng', 40],
      ['玉米筍', 'Fried Baby Corn', 'Bắp Non Chiên', 'Jagung Muda Goreng', 40],
      ['芋條', 'Crispy Taro Fries', 'Khoai Môn Chiên Sợi', 'Stik Talas Goreng', 35]
    ]
  }
]);

// Yuki 咖哩
const buildYukiCurryItems = () => mapCompactMenuRows('ChIJNRL4xKc5aTQRJ-fKqtPKmlo', [
  ['yk1', '招牌雞肉咖哩飯', 'Signature Chicken Curry Rice', 'Cơm Cà Ri Gà Đặc Trưng', 'Nasi Kari Ayam Andalan', 130, '680-820', ['小麥麩質', '大豆'], ['飯食', '咖哩', '高蛋白'], ['Rice', 'Curry'], ['Cơm', 'Cà ri'], ['Nasi', 'Kari'], false, false, true, '濃郁微甜日式熟成咖哩搭配滑嫩雞腿肉。', 'Rich Japanese curry simmered with tender chicken thigh.', 'Cà ri Nhật đậm đà ăn kèm thịt đùi gà mềm.', 'Kari Jepang kental dengan potongan paha ayam empuk.'],
  ['yk2', '酥炸豬排咖哩飯', 'Crispy Pork Katsu Curry Rice', 'Cơm Cà Ri Sườn Heo Chiên Xù', 'Nasi Kari Katsu Babi', 150, '780-940', ['小麥麩質', '大豆'], ['飯食', '咖哩', '豬排'], ['Rice', 'Katsu Curry'], ['Cơm', 'Sườn chiên'], ['Nasi', 'Katsu'], false, false, true, '厚切金黃酥脆炸豬排淋上香濃咖哩醬。', 'Golden crispy pork cutlet topped with savory Japanese curry.', 'Sườn heo chiên xù giòn rụm phủ sốt cà ri thơm béo.', 'Katsu babi renyah keemasan disiram saus kari gurih.'],
  ['yk3', '唐揚炸雞咖哩飯', 'Karaage Fried Chicken Curry Rice', 'Cơm Cà Ri Gà Chiên Karaage', 'Nasi Kari Ayam Karaage', 150, '760-900', ['小麥麩質', '大豆'], ['飯食', '咖哩', '唐揚雞'], ['Rice', 'Karaage'], ['Cơm', 'Gà chiên'], ['Nasi', 'Karaage'], false, false, true, '外酥內嫩多汁日式唐揚雞配濃郁咖哩。', 'Juicy Japanese karaage chicken served over rich curry rice.', 'Gà chiên kiểu Nhật giòn mềm kết hợp cơm cà ri đậm đà.', 'Ayam karaage juicy disajikan di atas nasi kari hangat.'],
  ['yk4', '滑嫩牛肉咖哩飯', 'Tender Beef Curry Rice', 'Cơm Cà Ri Thịt Bò Mềm', 'Nasi Kari Daging Sapi', 160, '740-880', ['小麥麩質', '大豆'], ['飯食', '咖哩', '含牛'], ['Rice', 'Beef Curry'], ['Cơm', 'Cà ri bò'], ['Nasi', 'Kari Sapi'], false, false, true, '慢燉牛肉融入醇厚咖哩，香氣十足。', 'Slow-simmered tender beef in velvety Japanese curry.', 'Thịt bò hầm mềm hòa quyện cùng sốt cà ri thơm nồng.', 'Daging sapi empuk dalam kuah kari Jepang kaya rasa.'],
  ['yk5', '鮮蔬起司咖哩飯', 'Veggie Cheese Curry Rice', 'Cơm Cà Ri Rau Củ Phô Mai', 'Nasi Kari Sayur Keju', 120, '580-700', ['小麥麩質', '牛奶', '大豆'], ['飯食', '咖哩', '蛋奶素'], ['Rice', 'Veg Curry'], ['Cơm', 'Chay'], ['Nasi', 'Vegetarian'], true, false, false, '滿滿時蔬搭配炙燒濃郁起司咖哩。', 'Seasonal veggies and melted cheese over fragrant curry rice.', 'Rau củ tươi và phô mai tan chảy phủ trên cơm cà ri.', 'Aneka sayur segar dan keju leleh di atas nasi kari.'],
  ['yk6', '歐姆蛋包咖哩飯', 'Omelet Curry Rice', 'Cơm Cà Ri Trứng Cuộn Omurice', 'Nasi Kari Omelet', 140, '680-820', ['小麥麩質', '牛奶', '大豆'], ['飯食', '咖哩', '蛋奶素'], ['Rice', 'Omurice'], ['Cơm', 'Trứng cuộn'], ['Nasi', 'Omelet'], true, false, true, '滑嫩金黃歐姆蛋包裹白飯，淋上香濃咖哩。', 'Silky golden omelet over steamed rice bathed in Japanese curry.', 'Trứng cuộn mềm mịn phủ cơm nóng và sốt cà ri đậm vị.', 'Omelet lembut keemasan di atas nasi dengan saus kari kental.'],
  ['yk7', '單點：日式唐揚雞', 'Side: Japanese Karaage Chicken', 'Gọi thêm: Gà Chiên Karaage', 'Tambahan: Ayam Karaage', 70, '320-420', ['小麥麩質', '大豆'], ['小菜', '唐揚雞', '高蛋白'], ['Side', 'Karaage'], ['Món phụ', 'Gà chiên'], ['Lauk', 'Karaage'], false, true, true, '現炸多汁日式唐揚雞塊，配咖哩超滿足。', 'Crispy juicy Japanese fried chicken bites.', 'Gà chiên kiểu Nhật giòn rụm mọng nước.', 'Potongan ayam goreng karaage renyah dan juicy.']
]);

// 蓋飯家族（18 道）
const buildGaiFanJiaZuItems = () => buildCatalogItems('ChIJse4ud8I4aTQRDL2anIqLGKk', 'gf', [
  {
    cal: '650-820', allergens: ['大豆', '小麥麩質'], tags_zh: ['飯食', '蓋飯', '高蛋白'], tags_en: ['Rice Bowl', 'Donburi'], tags_vi: ['Cơm phủ', 'Bữa chính'], tags_id: ['Rice Bowl', 'Nasi'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '份量十足、學生最愛的平價熱騰騰蓋飯。', desc_en: 'Hearty, budget-friendly Taiwanese rice bowl.', desc_vi: 'Cơm phủ đầy đặn, giá sinh viên cực kỳ no bụng.', desc_id: 'Rice bowl hangat porsi besar ramah di kantong.',
    items: [
      ['招牌豬肉蓋飯', 'Signature Pork Rice Bowl', 'Cơm Phủ Thịt Heo', 'Nasi Bowl Babi Andalan', 85],
      ['滑蛋牛肉蓋飯', 'Egg & Beef Rice Bowl', 'Cơm Phủ Thịt Bò Trứng', 'Nasi Bowl Sapi Telur', 95],
      ['親子雞肉蓋飯', 'Chicken & Egg Oyakodon', 'Cơm Phủ Gà Trứng', 'Oyakodon Ayam Telur', 90],
      ['酥炸豬排蓋飯', 'Crispy Pork Katsu Don', 'Cơm Phủ Sườn Heo Chiên', 'Katsudon Babi', 100],
      ['唐揚雞塊蓋飯', 'Fried Chicken Rice Bowl', 'Cơm Phủ Gà Chiên', 'Nasi Bowl Ayam Goreng', 100],
      ['起司豬排蓋飯', 'Cheese Pork Katsu Don', 'Cơm Sườn Phô Mai', 'Katsudon Keju', 110, ['牛奶']],
      ['泡菜豬肉蓋飯', 'Kimchi Pork Rice Bowl', 'Cơm Phủ Kim Chi Thịt Heo', 'Nasi Bowl Kimchi Babi', 95, ['甲殼類', '魚類']],
      ['泡菜牛肉蓋飯', 'Kimchi Beef Rice Bowl', 'Cơm Phủ Kim Chi Thịt Bò', 'Nasi Bowl Kimchi Sapi', 105, ['甲殼類', '魚類']],
      ['照燒雞腿蓋飯', 'Teriyaki Chicken Rice Bowl', 'Cơm Phủ Gà Teriyaki', 'Nasi Bowl Ayam Teriyaki', 105],
      ['黑胡椒豬柳蓋飯', 'Black Pepper Pork Rice Bowl', 'Cơm Thịt Heo Tiêu Đen', 'Nasi Bowl Babi Lada Hitam', 95],
      ['黑胡椒牛柳蓋飯', 'Black Pepper Beef Rice Bowl', 'Cơm Thịt Bò Tiêu Đen', 'Nasi Bowl Sapi Lada Hitam', 105],
      ['泰式打拋豬蓋飯', 'Thai Basil Pork Rice Bowl', 'Cơm Thịt Heo Lá Quế Thái', 'Nasi Bowl Babi Kemangi', 95, ['魚類']],
      ['麻婆豆腐蓋飯', 'Mapo Tofu Rice Bowl', 'Cơm Đậu Hũ Tứ Xuyên', 'Nasi Bowl Mapo Tahu', 85],
      ['宮保雞丁蓋飯', 'Kung Pao Chicken Rice Bowl', 'Cơm Gà Xào Cay Đậu Phộng', 'Nasi Bowl Ayam Kung Pao', 100, ['花生']],
      ['咖哩豬排蓋飯', 'Curry Pork Katsu Rice Bowl', 'Cơm Cà Ri Sườn Chiên', 'Nasi Kari Katsu', 110],
      ['咖哩雞肉蓋飯', 'Curry Chicken Rice Bowl', 'Cơm Cà Ri Gà', 'Nasi Kari Ayam', 95],
      ['蝦仁滑蛋蓋飯', 'Shrimp & Egg Rice Bowl', 'Cơm Tôm Trứng Mềm', 'Nasi Bowl Udang Telur', 100, ['甲殼類']],
      ['鮮蔬滑蛋蓋飯', 'Veggie & Egg Rice Bowl', 'Cơm Rau Củ Trứng Chay', 'Nasi Bowl Sayur Telur', 80]
    ]
  }
]);

// 老K餐飲店（11 道）
const buildLaoKItems = () => mapCompactMenuRows('ChIJS857_ek4aTQRfNUEkzmCOnc', [
  ['lk1', '老K招牌排骨飯', 'Lao K Pork Rib Rice', 'Cơm Sườn Đặc Trưng Lao K', 'Nasi Iga Babi Lao K', 85, '680-820', ['小麥麩質', '大豆'], ['飯食', '便當', '排骨'], ['Rice', 'Pork Rib'], ['Cơm', 'Sườn heo'], ['Nasi', 'Iga Babi'], false, false, true, '古早味醃漬香酥排骨配三樣家常配菜。', 'Classic marinated pork rib with steamed rice and three sides.', 'Sườn heo ướp đậm vị chiên thơm ăn kèm cơm và 3 món phụ.', 'Iga babi goreng bumbu klasik dengan nasi dan tiga lauk.'],
  ['lk2', '香酥雞腿飯', 'Crispy Chicken Leg Rice', 'Cơm Đùi Gà Chiên Giòn', 'Nasi Paha Ayam Renyah', 95, '720-860', ['小麥麩質', '大豆'], ['飯食', '便當', '雞腿'], ['Rice', 'Chicken Leg'], ['Cơm', 'Đùi gà'], ['Nasi', 'Paha Ayam'], false, false, true, '現炸整支酥脆大雞腿，外酥內嫩超滿足。', 'Whole crispy fried chicken leg bento box.', 'Nguyên đùi gà chiên giòn rụm nóng hổi.', 'Bento paha ayam goreng utuh yang renyah dan juicy.'],
  ['lk3', '滷雞腿飯', 'Braised Chicken Leg Rice', 'Cơm Đùi Gà Kho', 'Nasi Paha Ayam Semur', 95, '660-780', ['大豆'], ['飯食', '便當', '雞腿'], ['Rice', 'Braised Chicken'], ['Cơm', 'Gà kho'], ['Nasi', 'Ayam Semur'], false, false, true, '老滷慢燉入味的軟嫩滷雞腿便當。', 'Tender soy-braised chicken leg served over rice.', 'Đùi gà kho nước tương mềm thấm vị.', 'Paha ayam semur kecap empuk dengan nasi hangat.'],
  ['lk4', '控肉飯', 'Braised Pork Belly Rice', 'Cơm Thịt Ba Chỉ Kho Tàu', 'Nasi Babi Semur Empuk', 85, '720-860', ['大豆'], ['飯食', '便當', '台味'], ['Rice', 'Pork Belly'], ['Cơm', 'Thịt kho'], ['Nasi', 'Babi Semur'], false, false, true, '肥瘦適中入口即化的彰化經典控肉飯。', 'Changhua-style melt-in-mouth braised pork belly over rice.', 'Thịt ba chỉ kho mềm tan đặc sản Chương Hóa.', 'Nasi babi semur empuk khas Changhua.'],
  ['lk5', '香酥魚排飯', 'Crispy Fish Fillet Rice', 'Cơm Cá Phi Lê Chiên Giòn', 'Nasi Fillet Ikan Goreng', 85, '620-760', ['魚類', '小麥麩質', '大豆'], ['飯食', '便當', '海鮮'], ['Rice', 'Fish'], ['Cơm', 'Cá chiên'], ['Nasi', 'Ikan'], false, false, true, '外酥內嫩金黃魚排配家常現炒青菜。', 'Crispy golden fish fillet bento with fresh veggies.', 'Cá phi lê chiên vàng giòn kèm rau xào tươi.', 'Fillet ikan goreng keemasan dengan nasi dan sayuran.'],
  ['lk6', '肉燥飯', 'Braised Pork Rice', 'Cơm Thịt Băm Kho', 'Nasi Babi Cincang', 40, '460-580', ['大豆'], ['飯食', '銅板價'], ['Rice', 'Budget'], ['Cơm', 'Giá rẻ'], ['Nasi', 'Hemat'], false, false, false, '香噴噴古早味滷肉燥飯，平價好滋味。', 'Classic savory Taiwanese braised minced pork rice.', 'Cơm thịt băm kho thơm ngon giá bình dân.', 'Nasi babi cincang semur gurih hemat.'],
  ['lk7', '肉絲蛋炒飯', 'Shredded Pork Egg Fried Rice', 'Cơm Chiên Trứng Thịt Sợi', 'Nasi Goreng Telur & Babi', 75, '620-750', ['大豆'], ['飯食', '炒飯'], ['Fried Rice', 'Pork'], ['Cơm chiên', 'Thịt sợi'], ['Nasi Goreng', 'Babi'], false, false, true, '大火快炒粒粒分明的蛋香肉絲炒飯。', 'Wok-fried rice with fluffy egg and shredded pork.', 'Cơm chiên lửa lớn tơi hạt thơm mùi trứng và thịt.', 'Nasi goreng harum telur dengan suwiran daging babi.'],
  ['lk8', '蝦仁蛋炒飯', 'Shrimp Egg Fried Rice', 'Cơm Chiên Tôm Trứng', 'Nasi Goreng Udang Telur', 85, '600-720', ['甲殼類', '大豆'], ['飯食', '炒飯', '海鮮'], ['Fried Rice', 'Shrimp'], ['Cơm chiên', 'Tôm'], ['Nasi Goreng', 'Udang'], false, false, true, '鮮甜彈牙蝦仁搭配金黃蛋炒飯。', 'Fragrant egg fried rice tossed with plump shrimp.', 'Cơm chiên trứng vàng ươm cùng tôm tươi giòn.', 'Nasi goreng telur gurih dengan udang segar.'],
  ['lk9', '肉絲炒麵', 'Stir-Fried Pork Noodles', 'Mì Xào Thịt Sợi', 'Mie Goreng Daging Babi', 75, '600-720', ['小麥麩質', '大豆'], ['麵食', '炒麵'], ['Fried Noodles', 'Pork'], ['Mì xào', 'Thịt sợi'], ['Mie Goreng', 'Babi'], false, false, true, '大火快炒香氣撲鼻的台式古早味炒麵。', 'Savory Taiwanese wok-fried noodles with shredded pork.', 'Mì xào kiểu Đài Loan thơm lừng cùng thịt sợi.', 'Mie goreng wajan khas Taiwan dengan daging babi.'],
  ['lk10', '紫菜蛋花湯', 'Seaweed Egg Drop Soup', 'Canh Rong Biển Trứng', 'Sup Rumput Laut Telur', 25, '80-120', ['大豆'], ['湯品', '蛋奶素'], ['Soup', 'Egg'], ['Canh', 'Rong biển'], ['Sup', 'Telur'], true, true, false, '清爽暖胃的家常紫菜蛋花湯。', 'Light comforting seaweed and egg drop soup.', 'Canh rong biển trứng thanh đạm ấm bụng.', 'Sup rumput laut dan telur kocok yang hangat.'],
  ['lk11', '貢丸湯', 'Pork Meatball Soup', 'Canh Thịt Viên', 'Sup Bakso Babi', 30, '150-200', ['大豆'], ['湯品'], ['Soup', 'Meatball'], ['Canh', 'Thịt viên'], ['Sup', 'Bakso'], false, true, true, '鮮甜清湯搭配彈牙貢丸與芹菜末。', 'Clear savory broth with bouncy Taiwanese pork meatballs.', 'Nước dùng thanh ngọt kèm thịt viên dai ngon.', 'Sup bening gurih dengan bakso babi kenyal.']
]);

// 蘇菠麵（43 道）
const buildSuBoItems = () => buildCatalogItems('ChIJ2YJmaMI4aTQRtNSVhrgJeLg', 'sb', [
  {
    cal: '480-660', allergens: ['小麥麩質', '大豆'], tags_zh: ['麵食', '招牌', '蘇菠麵'], tags_en: ['Noodles', 'Signature'], tags_vi: ['Mì', 'Đặc trưng'], tags_id: ['Mie', 'Andalan'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '蘇菠麵人氣主打，菠菜手工麵條Q彈滑順。', desc_en: 'Su Bo signature chewy spinach noodles.', desc_vi: 'Mì cải bó xôi thủ công dai ngon đặc trưng.', desc_id: 'Mie bayam buatan sendiri yang kenyal khas Su Bo.',
    items: [
      ['招牌蘇菠麵（乾）', 'Signature Su Bo Dry Noodles', 'Mì Khô Su Bo Đặc Trưng', 'Mie Kering Su Bo', 65],
      ['招牌蘇菠麵（湯）', 'Signature Su Bo Noodle Soup', 'Mì Nước Su Bo Đặc Trưng', 'Mie Kuah Su Bo', 65],
      ['麻醬蘇菠麵', 'Sesame Sauce Spinach Noodles', 'Mì Cải Bó Xôi Sốt Mè', 'Mie Bayam Saus Wijen', 65, ['芝麻']],
      ['炸醬蘇菠麵', 'Bean Paste Spinach Noodles', 'Mì Cải Bó Xôi Tương Đen', 'Mie Bayam Saus Kedelai', 65],
      ['香辣蘇菠麵', 'Spicy Chili Spinach Noodles', 'Mì Cải Bó Xôi Cay Thơm', 'Mie Bayam Pedas', 70, ['芝麻']],
      ['沙茶蘇菠麵', 'Shacha Sauce Spinach Noodles', 'Mì Cải Bó Xôi Sốt Sa Tế', 'Mie Bayam Saus Sacha', 70, ['甲殼類', '魚類']],
      ['肉燥蘇菠乾麵', 'Braised Pork Spinach Dry Noodles', 'Mì Khô Thịt Băm', 'Mie Kering Babi Cincang', 60],
      ['榨菜肉絲蘇菠麵', 'Pickled Veg & Pork Noodles', 'Mì Dưa Cải Thịt Sợi', 'Mie Sawi Asin Babi', 75],
      ['餛飩蘇菠麵', 'Wonton Spinach Noodles', 'Mì Hoành Thánh', 'Mie Pangsit', 80],
      ['貢丸蘇菠麵', 'Meatball Spinach Noodles', 'Mì Thịt Viên', 'Mie Bakso', 75],
      ['排骨酥蘇菠麵', 'Crispy Pork Rib Noodles', 'Mì Sườn Heo Chiên Giòn', 'Mie Iga Babi Goreng', 90],
      ['紅燒牛肉蘇菠麵', 'Braised Beef Spinach Noodles', 'Mì Bò Kho', 'Mie Sapi Semur', 130],
      ['半筋半肉蘇菠麵', 'Beef & Tendon Spinach Noodles', 'Mì Bò Gân', 'Mie Sapi Urat', 150],
      ['牛湯蘇菠麵', 'Beef Broth Spinach Noodles', 'Mì Nước Bò', 'Mie Kuah Sapi', 85],
      ['泡菜豬肉蘇菠麵', 'Kimchi Pork Spinach Noodles', 'Mì Kim Chi Thịt Heo', 'Mie Kimchi Babi', 95, ['甲殼類', '魚類']],
      ['海鮮蘇菠麵', 'Seafood Spinach Noodles', 'Mì Hải Sản', 'Mie Seafood', 100, ['甲殼類', '魚類']],
      ['豬肝蘇菠麵', 'Pork Liver Spinach Noodles', 'Mì Gan Heo', 'Mie Hati Babi', 85],
      ['瘦肉蘇菠麵', 'Lean Pork Spinach Noodles', 'Mì Thịt Nạc', 'Mie Daging Babi', 80],
      ['酸辣蘇菠麵', 'Hot & Sour Spinach Noodles', 'Mì Chua Cay', 'Mie Asam Pedas', 75],
      ['素食蘇菠麵', 'Vegetarian Spinach Noodles', 'Mì Cải Bó Xôi Chay', 'Mie Bayam Vegetarian', 65]
    ]
  },
  {
    cal: '480-640', allergens: ['大豆'], tags_zh: ['飯食', '抄手'], tags_en: ['Rice', 'Wontons'], tags_vi: ['Cơm', 'Hoành thánh'], tags_id: ['Nasi', 'Pangsit'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '飽足實在的經典飯食與手工抄手水餃。', desc_en: 'Hearty rice bowls and handmade dumplings.', desc_vi: 'Cơm và há cảo thủ công đầy đặn.', desc_id: 'Menu nasi dan pangsit buatan sendiri.',
    items: [
      ['招牌滷肉飯', 'Braised Pork Rice', 'Cơm Thịt Kho', 'Nasi Babi Semur', 45],
      ['雞肉飯', 'Shredded Chicken Rice', 'Cơm Gà Xé', 'Nasi Ayam Suwir', 50],
      ['控肉飯', 'Braised Pork Belly Rice', 'Cơm Ba Chỉ Kho', 'Nasi Babi Belly Semur', 80],
      ['排骨飯', 'Pork Rib Rice', 'Cơm Sườn Heo', 'Nasi Iga Babi', 90],
      ['紅油抄手', 'Spicy Chili Oil Wontons', 'Hoành Thánh Dầu Ớt', 'Pangsit Minyak Cabai', 65, ['小麥麩質', '芝麻']],
      ['原味鮮肉抄手', 'Savory Pork Wontons', 'Hoành Thánh Thịt Tươi', 'Pangsit Daging Gurih', 60, ['小麥麩質']],
      ['高麗菜水餃（10顆）', 'Cabbage Pork Dumplings (10 pcs)', 'Há Cảo Bắp Cải (10 viên)', 'Pangsit Kol (10 pcs)', 65, ['小麥麩質']],
      ['韭菜水餃（10顆）', 'Chive Pork Dumplings (10 pcs)', 'Há Cảo Hẹ (10 viên)', 'Pangsit Kucai (10 pcs)', 65, ['小麥麩質']],
      ['酸辣湯餃', 'Hot & Sour Dumpling Soup', 'Canh Chua Cay Há Cảo', 'Sup Pangsit Asam Pedas', 80, ['小麥麩質']],
      ['牛肉湯餃', 'Beef Broth Dumpling Soup', 'Canh Bò Há Cảo', 'Sup Pangsit Kuah Sapi', 90, ['小麥麩質']]
    ]
  },
  {
    cal: '90-220', allergens: ['大豆'], tags_zh: ['湯品', '小菜'], tags_en: ['Soup', 'Side Dish'], tags_vi: ['Canh', 'Món phụ'], tags_id: ['Sup', 'Lauk'], veg: false, low_carb: true, high_protein: false,
    desc_zh: '配麵必點的暖心湯品與滷味小菜。', desc_en: 'Comforting soups and braised side dishes.', desc_vi: 'Canh nóng và món phụ ăn kèm mì.', desc_id: 'Sup hangat dan lauk pendamping mie.',
    items: [
      ['餛飩湯', 'Wonton Soup', 'Canh Hoành Thánh', 'Sup Pangsit', 45, ['小麥麩質']],
      ['貢丸湯', 'Pork Meatball Soup', 'Canh Thịt Viên', 'Sup Bakso', 35],
      ['蛋花湯', 'Egg Drop Soup', 'Canh Trứng', 'Sup Telur', 35],
      ['酸辣湯', 'Hot & Sour Soup', 'Canh Chua Cay', 'Sup Asam Pedas', 40],
      ['豬肝湯', 'Pork Liver Soup', 'Canh Gan Heo', 'Sup Hati Babi', 45],
      ['青菜湯', 'Vegetable Soup', 'Canh Rau Xanh', 'Sup Sayur', 30],
      ['燙青菜', 'Blanched Seasonal Greens', 'Rau Xanh Luộc', 'Sayur Rebus', 40],
      ['皮蛋豆腐', 'Century Egg & Tofu', 'Đậu Hũ Trứng Bắc Thảo', 'Tahu Telur Pitan', 45, ['魚類']],
      ['滷豆干海帶', 'Braised Tofu & Kelp', 'Đậu Hũ & Rong Biển Kho', 'Tahu & Rumput Laut Semur', 35],
      ['滷蛋', 'Braised Egg', 'Trứng Kho', 'Telur Semur', 15],
      ['油豆腐', 'Braised Fried Tofu', 'Đậu Hũ Chiên Kho', 'Tahu Goreng Semur', 25],
      ['涼拌小黃瓜', 'Marinated Cucumber', 'Dưa Leo Trộn', 'Acar Timun', 35, ['芝麻']],
      ['豬耳朵', 'Braised Pig Ear', 'Tai Heo Kho', 'Telinga Babi Semur', 45]
    ]
  }
]);

// 彰香豆腐麵（11 道）
const buildChangXiangItems = () => mapCompactMenuRows('ChIJefrKBuo4aTQRSzzdS3pn1WI', [
  ['cx1', '招牌豆腐麵（不辣／辣）', 'Signature Stinky Tofu Noodles', 'Mì Đậu Hũ Đặc Trưng', 'Mie Tahu Khas Chang Xiang', 80, '520-660', ['小麥麩質', '大豆'], ['麵食', '豆腐', '招牌'], ['Noodles', 'Tofu'], ['Mì', 'Đậu hũ'], ['Mie', 'Tahu'], false, false, true, '吸飽濃郁湯汁的招牌豆腐搭配Q彈麵條。', 'Aromatic braised tofu served with chewy noodles.', 'Đậu hũ thấm vị ăn kèm sợi mì dai ngon.', 'Tahu empuk meresap kuah disajikan dengan mie kenyal.'],
  ['cx2', '鴨血豆腐麵', 'Duck Blood & Tofu Noodles', 'Mì Huyết Vịt Đậu Hũ', 'Mie Darah Bebek & Tahu', 90, '540-680', ['小麥麩質', '大豆'], ['麵食', '鴨血豆腐'], ['Noodles', 'Duck Blood'], ['Mì', 'Huyết vịt'], ['Mie', 'Tahu'], false, false, true, '滑嫩鴨血與入味豆腐雙重享受。', 'Silky duck blood and juicy tofu in savory noodle soup.', 'Huyết vịt mềm và đậu hũ đậm đà trong tô mì nóng.', 'Perpaduan darah bebek lembut dan tahu dalam mie kuah.'],
  ['cx3', '麻辣鴨血豆腐麵', 'Spicy Mala Duck Blood & Tofu Noodles', 'Mì Cay Tê Huyết Vịt Đậu Hũ', 'Mie Mala Pedas Tahu & Darah Bebek', 95, '560-700', ['小麥麩質', '大豆', '芝麻'], ['麵食', '辣', '鴨血豆腐'], ['Noodles', 'Spicy Mala'], ['Mì', 'Cay tê'], ['Mie', 'Mala Pedas'], false, false, true, '香麻微辣湯底越喝越順口，愛辣必點。', 'Aromatic numbing-spicy mala broth with duck blood and tofu.', 'Nước dùng cay tê thơm nồng cùng huyết vịt và đậu hũ.', 'Kuah mala pedas harum dengan tahu dan darah bebek.'],
  ['cx4', '豬肉豆腐麵', 'Pork & Tofu Noodles', 'Mì Thịt Heo Đậu Hũ', 'Mie Babi & Tahu', 95, '580-720', ['小麥麩質', '大豆'], ['麵食', '豆腐'], ['Noodles', 'Pork'], ['Mì', 'Thịt heo'], ['Mie', 'Babi'], false, false, true, '鮮嫩豬肉片搭配入味嫩豆腐與麵條。', 'Tender sliced pork and flavorful tofu noodles.', 'Thịt heo thái lát mềm cùng đậu hũ và mì.', 'Irisan daging babi empuk dengan mie kuah tahu.'],
  ['cx5', '牛肉豆腐麵', 'Beef & Tofu Noodles', 'Mì Thịt Bò Đậu Hũ', 'Mie Sapi & Tahu', 110, '620-760', ['小麥麩質', '大豆'], ['麵食', '含牛', '豆腐'], ['Noodles', 'Beef'], ['Mì', 'Thịt bò'], ['Mie', 'Sapi'], false, false, true, '香嫩牛肉片加上招牌入味豆腐。', 'Savory sliced beef paired with signature braised tofu.', 'Thịt bò mềm thơm ăn cùng đậu hũ đặc trưng.', 'Irisan daging sapi empuk dengan tahu semur andalan.'],
  ['cx6', '豆腐冬粉', 'Tofu Glass Vermicelli', 'Miến Đậu Hũ', 'Soun Kuah Tahu', 80, '420-520', ['大豆'], ['麵食', '冬粉', '豆腐'], ['Vermicelli', 'Tofu'], ['Miến', 'Đậu hũ'], ['Soun', 'Tahu'], false, true, true, '清爽低負擔冬粉吸滿濃郁豆腐湯汁。', 'Low-carb glass vermicelli soaking up rich tofu broth.', 'Miến ít tinh bột thấm đẫm nước dùng đậu hũ.', 'Soun lembut meresap kuah tahu gurih rendah karbo.'],
  ['cx7', '鴨血冬粉', 'Duck Blood Glass Vermicelli', 'Miến Huyết Vịt', 'Soun Darah Bebek', 80, '400-500', ['大豆'], ['麵食', '冬粉'], ['Vermicelli', 'Duck Blood'], ['Miến', 'Huyết vịt'], ['Soun', 'Kuah'], false, true, true, '滑嫩入味鴨血搭配Q彈冬粉。', 'Silky duck blood and chewy vermicelli.', 'Huyết vịt mềm mượt kết hợp miến dai.', 'Soun kenyal dengan darah bebek lembut.'],
  ['cx8', '綜合鴨血豆腐煲（附白飯）', 'Duck Blood & Tofu Hotpot (w/ Rice)', 'Nồi Huyết Vịt Đậu Hũ (Kèm Cơm)', 'Pot Tahu & Darah Bebek (+Nasi)', 105, '620-760', ['大豆'], ['飯食', '湯品', '鴨血豆腐'], ['Hotpot', 'Rice'], ['Cơm', 'Đậu hũ'], ['Nasi', 'Tahu'], false, false, true, '滿滿鴨血、豆腐、蔬菜與肉片，附白飯超飽足。', 'Hearty duck blood & tofu pot served with steamed rice.', 'Nồi huyết vịt đậu hũ đầy đặn ăn kèm cơm trắng.', 'Pot tahu dan darah bebek lengkap dengan nasi putih.'],
  ['cx9', '單點：麻辣鴨血', 'Side: Spicy Braised Duck Blood', 'Gọi thêm: Huyết Vịt Cay', 'Tambahan: Darah Bebek Pedas', 45, '120-160', ['大豆'], ['小菜', '辣'], ['Side', 'Spicy'], ['Món phụ', 'Cay'], ['Lauk', 'Pedas'], false, true, true, '滑嫩多汁入味麻辣鴨血。', 'Juicy tender spicy braised duck blood.', 'Huyết vịt kho cay mềm tan.', 'Darah bebek semur pedas lembut.'],
  ['cx10', '單點：麻辣臭豆腐', 'Side: Spicy Braised Stinky Tofu', 'Gọi thêm: Đậu Hũ Thối Cay', 'Tambahan: Tahu Bau Pedas', 45, '160-220', ['大豆'], ['小菜', '辣', '素食可'], ['Side', 'Tofu'], ['Món phụ', 'Đậu hũ'], ['Lauk', 'Tahu'], true, true, true, '孔隙飽滿湯汁的招牌麻辣臭豆腐。', 'Savory spicy stinky tofu bursting with flavor.', 'Đậu hũ thối kho cay thấm đẫm gia vị.', 'Tahu bau pedas gurih meresap bumbu.'],
  ['cx11', '單點：燙青菜', 'Side: Blanched Greens', 'Gọi thêm: Rau Xanh Luộc', 'Tambahan: Sayur Rebus', 35, '55-80', ['大豆'], ['小菜', '素食可'], ['Side', 'Veg'], ['Món phụ', 'Rau'], ['Lauk', 'Sayur'], true, true, false, '現燙鮮脆時蔬，清爽解辣。', 'Fresh blanched seasonal vegetables.', 'Rau xanh luộc tươi giòn giải cay.', 'Sayuran rebus segar penyeimbang pedas.']
]);

// 酷樂豬（18 道）
const buildKuLeZhuItems = () => buildCatalogItems('ChIJy9pQ_ek4aTQRbo6XSAh8mxk', 'kl', [
  {
    cal: '680-860', allergens: ['小麥麩質', '大豆'], tags_zh: ['飯食', '便當', '高蛋白'], tags_en: ['Rice', 'Pork Chop'], tags_vi: ['Cơm', 'Sườn chiên'], tags_id: ['Nasi', 'Pork Chop'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '酷樂豬人氣主餐便當，肉排厚實多汁。', desc_en: 'Ku Le Zhu hearty signature cutlet rice meal.', desc_vi: 'Cơm sườn đặc trưng đầy đặn của Ku Le Zhu.', desc_id: 'Menu nasi cutlet andalan Ku Le Zhu yang mengenyangkan.',
    items: [
      ['招牌厚切豬排飯', 'Signature Thick Pork Chop Rice', 'Cơm Sườn Heo Dày', 'Nasi Pork Chop Tebal', 100],
      ['起司藍帶豬排飯', 'Cordon Bleu Cheese Pork Chop Rice', 'Cơm Sườn Phô Mai', 'Nasi Pork Chop Keju', 115, ['牛奶']],
      ['泰式酸辣豬排飯', 'Thai Sweet Chili Pork Chop Rice', 'Cơm Sườn Sốt Thái', 'Nasi Pork Chop Saus Thai', 110],
      ['蜂蜜芥末豬排飯', 'Honey Mustard Pork Chop Rice', 'Cơm Sườn Mù Tạt Mật Ong', 'Nasi Pork Chop Honey Mustard', 110],
      ['日式照燒豬排飯', 'Teriyaki Pork Chop Rice', 'Cơm Sườn Sốt Teriyaki', 'Nasi Pork Chop Teriyaki', 110],
      ['咖哩豬排飯', 'Curry Pork Chop Rice', 'Cơm Cà Ri Sườn Heo', 'Nasi Kari Pork Chop', 115],
      ['香酥大雞排飯', 'Crispy Chicken Cutlet Rice', 'Cơm Gà Rán Miếng Lớn', 'Nasi Ayam Fillet Goreng', 100],
      ['無骨雞腿排飯', 'Boneless Chicken Thigh Rice', 'Cơm Đùi Gà Không Xương', 'Nasi Paha Ayam Tanpa Tulang', 110],
      ['椒麻雞腿飯', 'Spicy Numbing Chicken Leg Rice', 'Cơm Gà Tứ Xuyên Cay', 'Nasi Ayam Pedas Szechuan', 115, ['芝麻']],
      ['酥炸鱈魚排飯', 'Crispy Cod Fillet Rice', 'Cơm Cá Tuyết Chiên Giòn', 'Nasi Fillet Ikan Kod', 105, ['魚類']],
      ['雙拼海陸便當', 'Surf & Turf Combo Bento', 'Cơm Hải Lục Hai Món', 'Bento Komplit Laut & Darat', 130, ['魚類']],
      ['醬燒梅花豬飯', 'Glazed Pork Collar Rice', 'Cơm Thịt Heo Nướng Sốt', 'Nasi Babi Panggang Saus', 95]
    ]
  },
  {
    cal: '220-420', allergens: ['小麥麩質', '大豆'], tags_zh: ['小菜', '炸物', '單點'], tags_en: ['Side', 'Crispy'], tags_vi: ['Món phụ', 'Đồ chiên'], tags_id: ['Lauk', 'Gorengan'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '可單點加菜的酥脆主菜與人氣小點。', desc_en: 'Crispy add-on cutlet and snack.', desc_vi: 'Món chiên giòn gọi thêm.', desc_id: 'Lauk goreng renyah tambahan.',
    items: [
      ['單點：厚切豬排', 'Side: Thick Pork Chop', 'Gọi thêm: Sườn Heo Chiên', 'Tambahan: Pork Chop', 70],
      ['單點：藍帶起司豬排', 'Side: Cheese Pork Chop', 'Gọi thêm: Sườn Phô Mai', 'Tambahan: Pork Chop Keju', 80, ['牛奶']],
      ['單點：酥炸雞腿排', 'Side: Crispy Chicken Thigh', 'Gọi thêm: Đùi Gà Chiên', 'Tambahan: Paha Ayam Goreng', 75],
      ['單點：黃金脆薯', 'Side: Golden Crispy Fries', 'Gọi thêm: Khoai Tây Chiên', 'Tambahan: Kentang Goreng', 40],
      ['單點：雞塊（5塊）', 'Side: Chicken Nuggets (5 pcs)', 'Gọi thêm: Gà Nuggets', 'Tambahan: Nugget Ayam', 45],
      ['味噌豆腐湯', 'Miso Tofu Soup', 'Canh Miso Đậu Hũ', 'Sup Miso Tahu', 25]
    ]
  }
]);

// Brayy 茶食空間（37 道）
const buildBrayyItems = () => buildCatalogItems('ChIJV-k6DK05aTQRFOUtc4F0W8s', 'br', [
  {
    cal: '300-460', allergens: ['堅果'], tags_zh: ['輕食', '沙拉', '清真友善'], tags_en: ['Salad', 'Halal', 'Light'], tags_vi: ['Salad', 'Thanh đạm'], tags_id: ['Salad', 'Ringan'], veg: true, low_carb: true, high_protein: true, halal: true,
    desc_zh: 'Brayy 質感手作輕食與清爽蔬食沙拉。', desc_en: 'Artisanal fresh salad and wholesome light bites.', desc_vi: 'Salad tươi và món nhẹ thủ công.', desc_id: 'Salad segar dan hidangan ringan sehat.',
    items: [
      ['Brayy 招牌輕食沙拉', 'Brayy Signature Light Salad', 'Salad Thanh Đạm Brayy', 'Salad Ringan Brayy', 160],
      ['胡麻豆腐溫沙拉', 'Sesame Tofu Warm Salad', 'Salad Đậu Hũ Sốt Mè', 'Salad Hangat Tahu Wijen', 165, ['大豆', '芝麻']],
      ['酪梨鮮果輕食盤', 'Avocado & Fruit Plate', 'Đĩa Bơ & Trái Cây', 'Piring Alpukat & Buah', 180],
      ['舒肥雞胸沙拉（非素）', 'Sous-Vide Chicken Salad', 'Salad Ức Gà Sous-Vide', 'Salad Dada Ayam Sous-Vide', 185],
      ['烤時蔬野菇溫沙拉', 'Roasted Veggie & Mushroom Salad', 'Salad Nấm Rau Nướng', 'Salad Sayur Jamur Panggang', 170]
    ]
  },
  {
    cal: '360-540', allergens: ['小麥麩質', '牛奶'], tags_zh: ['早午餐', '點心', '蛋奶素'], tags_en: ['Brunch', 'Dessert'], tags_vi: ['Bữa sáng', 'Bánh ngọt'], tags_id: ['Sarapan', 'Dessert'], veg: true, low_carb: false, high_protein: false,
    desc_zh: '外酥內Q現烤手作雞蛋仔、厚片與質感早午餐。', desc_en: 'Freshly baked egg waffles, thick toast, and brunch plates.', desc_vi: 'Bánh trứng gà non nướng nóng và bánh mì dày.', desc_id: 'Wafel telur panggang segar dan roti tebal.',
    items: [
      ['原味香草雞蛋仔', 'Original Vanilla Egg Waffle', 'Bánh Trứng Gà Non Vani', 'Wafel Telur Vanila', 75],
      ['宇治抹茶雞蛋仔', 'Uji Matcha Egg Waffle', 'Bánh Trứng Matcha', 'Wafel Telur Matcha', 85],
      ['苦甜可可雞蛋仔', 'Dark Cocoa Egg Waffle', 'Bánh Trứng Ca Cao', 'Wafel Telur Kakao', 85, ['大豆']],
      ['伯爵茶香雞蛋仔', 'Earl Grey Tea Egg Waffle', 'Bánh Trứng Trà Bá Tước', 'Wafel Telur Earl Grey', 85],
      ['麻糬雙餡雞蛋仔', 'Mochi Filled Egg Waffle', 'Bánh Trứng Nhân Mochi', 'Wafel Telur Isi Mochi', 95],
      ['蜂蜜奶油厚片', 'Honey Butter Thick Toast', 'Bánh Mì Dày Bơ Mật Ong', 'Roti Tebal Mentega Madu', 70],
      ['抹茶奶酥厚片', 'Matcha Crumble Thick Toast', 'Bánh Mì Dày Bơ Matcha', 'Roti Tebal Krim Matcha', 80],
      ['焙茶奶酥厚片', 'Hojicha Crumble Thick Toast', 'Bánh Mì Dày Trà Rang', 'Roti Tebal Krim Hojicha', 80],
      ['花生麻糬厚片', 'Peanut Mochi Thick Toast', 'Bánh Mì Dày Đậu Phộng Mochi', 'Roti Tebal Kacang Mochi', 85, ['花生']],
      ['焦糖肉桂捲', 'Caramel Cinnamon Roll', 'Bánh Cuộn Quế Caramel', 'Cinnamon Roll Karamel', 95],
      ['巴斯克乳酪蛋糕', 'Basque Burnt Cheesecake', 'Bánh Phô Mai Cháy Basque', 'Basque Cheesecake', 130],
      ['手作焦糖布丁', 'Homemade Caramel Pudding', 'Bánh Pudding Caramel', 'Puding Karamel Rumahan', 85]
    ]
  },
  {
    cal: '40-260', allergens: [], tags_zh: ['茶飲', '飲品', '素食可'], tags_en: ['Tea', 'Cafe Drink'], tags_vi: ['Trà', 'Đồ uống'], tags_id: ['Teh', 'Minuman'], veg: true, low_carb: true, high_protein: false, halal: true,
    desc_zh: '嚴選台灣精品原葉茶與手沖特調飲品。', desc_en: 'Specialty loose-leaf Taiwanese tea and crafted cafe drinks.', desc_vi: 'Trà lá nguyên chất Đài Loan pha thủ công.', desc_id: 'Teh daun pilihan khas Taiwan dan minuman kafe.',
    items: [
      ['日月潭紅玉紅茶', 'Sun Moon Lake Ruby Black Tea', 'Hồng Trà Hồ Nhật Nguyệt', 'Teh Hitam Sun Moon Lake', 70],
      ['阿里山金萱烏龍', 'Alishan Jinxuan Oolong', 'Trà Ô Long Alishan', 'Teh Oolong Alishan', 75],
      ['蜜香烏龍冷泡茶', 'Honey Oolong Cold Brew', 'Trà Ô Long Hương Mật Lạnh', 'Cold Brew Oolong Madu', 75],
      ['桂花四季春', 'Osmanthus Four Seasons Tea', 'Trà Xuân Hoa Quế', 'Teh Four Seasons Osmanthus', 65],
      ['白桃烏龍茶', 'White Peach Oolong Tea', 'Trà Ô Long Đào Trắng', 'Teh Oolong Persik Putih', 75],
      ['玫瑰果香紅茶', 'Rose Fruity Black Tea', 'Trà Đen Hoa Hồng', 'Teh Hitam Mawar', 75],
      ['鮮橙冷泡綠茶', 'Fresh Orange Cold Brew Green Tea', 'Trà Xanh Cam Tươi', 'Cold Brew Teh Hijau Jeruk', 85],
      ['青檸氣泡飲', 'Sparkling Lime Fizz', 'Soda Chanh Xanh', 'Soda Jeruk Nipis', 85],
      ['百香果氣泡飲', 'Passionfruit Sparkling Drink', 'Soda Chanh Dây', 'Soda Markisa', 85],
      ['莓果氣泡飲', 'Mixed Berry Sparkling Drink', 'Soda Quả Mọng', 'Soda Berry', 90]
    ]
  },
  {
    cal: '190-340', allergens: ['牛奶'], tags_zh: ['茶飲', '鮮奶', '拿鐵'], tags_en: ['Latte', 'Fresh Milk'], tags_vi: ['Latte', 'Sữa tươi'], tags_id: ['Latte', 'Susu Segar'], veg: true, low_carb: false, high_protein: false,
    desc_zh: '茶香與小農鮮奶交織的滑順拿鐵系列。', desc_en: 'Velvety tea & coffee lattes with local farm fresh milk.', desc_vi: 'Latte trà và cà phê pha cùng sữa tươi mịn màng.', desc_id: 'Latte teh dan kopi lembut dengan susu segar.',
    items: [
      ['紅玉鮮奶茶', 'Ruby Black Tea Latte', 'Trà Sữa Tươi Hồng Ngọc', 'Ruby Tea Latte', 90],
      ['伯爵鮮奶茶', 'Earl Grey Tea Latte', 'Trà Bá Tước Sữa Tươi', 'Earl Grey Latte', 90],
      ['鐵觀音鮮奶茶', 'Tieguanyin Oolong Latte', 'Trà Thiết Quan Âm Sữa Tươi', 'Tieguanyin Latte', 90],
      ['小山園抹茶拿鐵', 'Matcha Fresh Milk Latte', 'Matcha Sữa Tươi', 'Matcha Latte', 110],
      ['京都焙茶拿鐵', 'Kyoto Hojicha Latte', 'Trà Rang Hojicha Sữa Tươi', 'Hojicha Latte', 105],
      ['黑糖珍珠鮮奶', 'Brown Sugar Boba Fresh Milk', 'Sữa Tươi Trân Châu Đường Đen', 'Susu Gula Aren Boba', 95],
      ['法芙娜可可歐蕾', 'Valrhona Cocoa Au Lait', 'Ca Cao Sữa Tươi', 'Kakao Susu Segar', 105, ['大豆']],
      ['經典美式咖啡', 'Classic Americano', 'Cà Phê Americano', 'Americano Klasik', 80],
      ['經典拿鐵咖啡', 'Classic Cafe Latte', 'Cà Phê Latte', 'Cafe Latte Klasik', 100],
      ['海鹽焦糖拿鐵', 'Sea Salt Caramel Latte', 'Latte Caramel Muối Biển', 'Sea Salt Caramel Latte', 115]
    ]
  }
]);

// 老六麵館（39 道）
const buildLaoLiuItems = () => buildCatalogItems('ChIJgYYgy6A5aTQR0D5rQpENpz8', 'll', [
  {
    cal: '540-760', allergens: ['小麥麩質', '大豆'], tags_zh: ['麵食', '湯麵', '高蛋白'], tags_en: ['Noodles', 'Soup'], tags_vi: ['Mì nước', 'Đậm đà'], tags_id: ['Mie Kuah', 'Gurih'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '老六麵館招牌手工湯麵，湯頭鮮香回甘。', desc_en: 'Lao Liu signature comforting noodle soup.', desc_vi: 'Mì nước đặc trưng của tiệm Lao Liu.', desc_id: 'Mie kuah hangat andalan kedai Lao Liu.',
    items: [
      ['紅燒牛肉麵', 'Braised Beef Noodle Soup', 'Mì Bò Kho', 'Mie Kuah Sapi Semur', 150],
      ['清燉牛肉麵', 'Clear Broth Beef Noodles', 'Mì Bò Nước Thanh', 'Mie Sapi Kuah Bening', 150],
      ['半筋半肉麵', 'Half Beef Half Tendon Noodles', 'Mì Bò Nửa Gân Nửa Thịt', 'Mie Sapi & Urat', 180],
      ['牛肉湯麵', 'Beef Broth Noodles', 'Mì Nước Dùng Bò', 'Mie Kuah Kaldu Sapi', 85],
      ['榨菜肉絲麵', 'Pickled Mustard & Pork Noodles', 'Mì Dưa Cải Thịt Sợi', 'Mie Sawi Asin Babi', 75],
      ['餛飩湯麵', 'Wonton Noodle Soup', 'Mì Hoành Thánh Nước', 'Mie Kuah Pangsit', 80],
      ['排骨酥麵', 'Crispy Pork Rib Noodle Soup', 'Mì Sườn Heo Chiên', 'Mie Iga Babi Goreng', 90],
      ['大滷麵', 'Thick Gravy Egg & Pork Noodles', 'Mì Sốt Sệt Thịt Trứng', 'Mie Kuah Kental', 85],
      ['酸辣麵', 'Hot & Sour Noodle Soup', 'Mì Chua Cay', 'Mie Asam Pedas', 80],
      ['陽春湯麵', 'Classic Plain Noodle Soup', 'Mì Nước Truyền Thống', 'Mie Kuah Klasik', 50],
      ['切仔麵', 'Taiwanese Tainan-Style Noodles', 'Mì Nước Đài Loan', 'Mie Kuah Taiwan', 55],
      ['肉燥湯麵', 'Braised Pork Noodle Soup', 'Mì Nước Thịt Băm', 'Mie Kuah Babi Cincang', 55],
      ['什錦海鮮麵', 'Assorted Seafood Noodle Soup', 'Mì Hải Sản Thập Cẩm', 'Mie Kuah Seafood', 105, ['甲殼類', '魚類']],
      ['蛤蜊湯麵', 'Fresh Clam Noodle Soup', 'Mì Nghêu Tươi', 'Mie Kuah Kerang', 95, ['甲殼類']]
    ]
  },
  {
    cal: '480-660', allergens: ['小麥麩質', '大豆'], tags_zh: ['麵食', '拌麵'], tags_en: ['Dry Noodles', 'Savory'], tags_vi: ['Mì trộn', 'Đậm vị'], tags_id: ['Mie Kering', 'Gurih'], veg: false, low_carb: false, high_protein: false,
    desc_zh: '醬香濃郁、麵條彈牙的古早味乾拌麵。', desc_en: 'Chewy noodles tossed in rich house sauce.', desc_vi: 'Mì trộn sợi dai thấm sốt đậm đà.', desc_id: 'Mie kering kenyal dengan bumbu gurih.',
    items: [
      ['招牌麻醬麵', 'Signature Sesame Dry Noodles', 'Mì Trộn Sốt Mè', 'Mie Kering Saus Wijen', 60, ['芝麻']],
      ['古早味炸醬麵', 'Savory Bean Paste Dry Noodles', 'Mì Tương Đen', 'Mie Saus Kedelai', 60],
      ['雙醬拌麵', 'Sesame & Bean Paste Dry Noodles', 'Mì Trộn Hai Sốt', 'Mie Kering Dua Saus', 65, ['芝麻']],
      ['肉燥乾麵', 'Braised Pork Dry Noodles', 'Mì Khô Thịt Băm', 'Mie Kering Babi Cincang', 50],
      ['香辣乾拌麵', 'Spicy Chili Oil Dry Noodles', 'Mì Trộn Dầu Ớt Cay', 'Mie Kering Pedas', 55, ['芝麻']],
      ['牛肉乾拌麵', 'Braised Beef Dry Noodles', 'Mì Khô Thịt Bò', 'Mie Kering Daging Sapi', 145],
      ['餛飩乾拌麵', 'Wonton Dry Noodles', 'Mì Khô Hoành Thánh', 'Mie Kering Pangsit', 80],
      ['紅油抄手麵', 'Spicy Wonton Dry Noodles', 'Mì Hoành Thánh Cay', 'Mie Pangsit Pedas', 85, ['芝麻']]
    ]
  },
  {
    cal: '460-640', allergens: ['大豆'], tags_zh: ['飯食', '水餃'], tags_en: ['Rice', 'Dumplings'], tags_vi: ['Cơm', 'Há cảo'], tags_id: ['Nasi', 'Pangsit'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '人氣手工水餃與平價飽足飯類。', desc_en: 'Handmade dumplings and satisfying rice dishes.', desc_vi: 'Há cảo thủ công và các món cơm no bụng.', desc_id: 'Pangsit buatan sendiri dan menu nasi.',
    items: [
      ['手工高麗菜水餃（10顆）', 'Cabbage Dumplings (10 pcs)', 'Há Cảo Bắp Cải (10 viên)', 'Pangsit Kol (10 pcs)', 65, ['小麥麩質']],
      ['手工韭菜水餃（10顆）', 'Chive Dumplings (10 pcs)', 'Há Cảo Hẹ (10 viên)', 'Pangsit Kucai (10 pcs)', 65, ['小麥麩質']],
      ['牛肉湯餃', 'Beef Broth Dumpling Soup', 'Canh Bò Há Cảo', 'Sup Pangsit Sapi', 95, ['小麥麩質']],
      ['酸辣湯餃', 'Hot & Sour Dumpling Soup', 'Canh Chua Cay Há Cảo', 'Sup Pangsit Asam Pedas', 80, ['小麥麩質']],
      ['招牌滷肉飯', 'Braised Pork Rice', 'Cơm Thịt Kho', 'Nasi Babi Semur', 45],
      ['控肉飯', 'Braised Pork Belly Rice', 'Cơm Ba Chỉ Kho', 'Nasi Babi Belly Semur', 80]
    ]
  },
  {
    cal: '70-210', allergens: ['大豆'], tags_zh: ['湯品', '小菜'], tags_en: ['Soup', 'Sides'], tags_vi: ['Canh', 'Món phụ'], tags_id: ['Sup', 'Lauk'], veg: false, low_carb: true, high_protein: false,
    desc_zh: '銅板價熱湯與入味黑白切滷味小菜。', desc_en: 'Warm soups and classic Taiwanese braised side dishes.', desc_vi: 'Canh nóng và món phụ truyền thống.', desc_id: 'Sup hangat dan aneka lauk semur.',
    items: [
      ['餛飩湯', 'Wonton Soup', 'Canh Hoành Thánh', 'Sup Pangsit', 45, ['小麥麩質']],
      ['貢丸湯', 'Meatball Soup', 'Canh Thịt Viên', 'Sup Bakso', 35],
      ['蛋花湯', 'Egg Drop Soup', 'Canh Trứng', 'Sup Telur', 35],
      ['酸辣湯', 'Hot & Sour Soup', 'Canh Chua Cay', 'Sup Asam Pedas', 40],
      ['牛肉清湯', 'Clear Beef Soup', 'Canh Nước Bò', 'Sup Kaldu Sapi', 40],
      ['燙青菜', 'Blanched Greens', 'Rau Xanh Luộc', 'Sayur Rebus', 40],
      ['滷豆干', 'Braised Tofu', 'Đậu Hũ Kho', 'Tahu Semur', 25],
      ['滷海帶', 'Braised Kelp', 'Rong Biển Kho', 'Rumput Laut Semur', 25],
      ['滷蛋', 'Braised Egg', 'Trứng Kho', 'Telur Semur', 15],
      ['皮蛋豆腐', 'Century Egg & Tofu', 'Đậu Hũ Trứng Bắc Thảo', 'Tahu Telur Pitan', 45, ['魚類']],
      ['滷嘴邊肉', 'Braised Pork Cheek', 'Thịt Má Heo Kho', 'Pipi Babi Semur', 60]
    ]
  }
]);

// 雲南小吃（19 道）
const buildYunnanItems = () => buildCatalogItems('ChIJGc7X0tU5aTQRpW4et8799Gk', 'yn', [
  {
    cal: '460-660', allergens: ['大豆'], tags_zh: ['米線', '麵食', '雲南風味'], tags_en: ['Yunnan', 'Rice Noodles'], tags_vi: ['Vân Nam', 'Bún'], tags_id: ['Yunnan', 'Bihun'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '道地雲南酸香湯頭搭配滑順米線或巴巴絲。', desc_en: 'Authentic Yunnan aromatic broth with silky rice noodles.', desc_vi: 'Hương vị Vân Nam chính gốc với sợi bún mềm mịn.', desc_id: 'Bihun lembut dengan kuah rempah khas Yunnan.',
    items: [
      ['招牌過橋米線', 'Signature Crossing-the-Bridge Rice Noodles', 'Bún Qua Cầu Vân Nam', 'Bihun Kuah Khas Yunnan', 95],
      ['雲南紹子米線', 'Yunnan Minced Pork Rice Noodles', 'Bún Thịt Băm Vân Nam', 'Bihun Babi Cincang Yunnan', 85],
      ['雲南紹子巴巴絲', 'Yunnan Minced Pork Flat Rice Noodles', 'Phở Sợi Vân Nam Thịt Băm', 'Kwetiau Babi Yunnan', 85],
      ['酸辣海鮮米線', 'Hot & Sour Seafood Rice Noodles', 'Bún Hải Sản Chua Cay', 'Bihun Seafood Asam Pedas', 105, ['甲殼類', '魚類']],
      ['酸辣豬肉米線', 'Hot & Sour Pork Rice Noodles', 'Bún Thịt Heo Chua Cay', 'Bihun Babi Asam Pedas', 90],
      ['紅燒牛肉米線', 'Braised Beef Rice Noodles', 'Bún Bò Kho Vân Nam', 'Bihun Sapi Semur', 120],
      ['紅燒牛肉巴巴絲', 'Braised Beef Flat Rice Noodles', 'Phở Bò Kho Vân Nam', 'Kwetiau Sapi Semur', 120],
      ['清燉豬肉米線', 'Clear Broth Pork Rice Noodles', 'Bún Thịt Heo Nước Thanh', 'Bihun Babi Kuah Bening', 85],
      ['雲南涼米線', 'Yunnan Cold Tossed Rice Noodles', 'Bún Trộn Lạnh Vân Nam', 'Bihun Dingin Yunnan', 80, ['花生', '芝麻']],
      ['椒麻雞米線', 'Spicy Numbing Chicken Rice Noodles', 'Bún Gà Cay Tứ Xuyên', 'Bihun Ayam Pedas', 110, ['芝麻']]
    ]
  },
  {
    cal: '520-720', allergens: ['大豆'], tags_zh: ['飯食', '雲南風味', '辣'], tags_en: ['Rice', 'Yunnan'], tags_vi: ['Cơm', 'Vân Nam'], tags_id: ['Nasi', 'Yunnan'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '酸辣下飯的雲南泰式特色飯食。', desc_en: 'Zesty, flavorful Yunnan-style rice dish.', desc_vi: 'Cơm hương vị Vân Nam chua cay đưa cơm.', desc_id: 'Menu nasi bumbu rempah pedas segar khas Yunnan.',
    items: [
      ['雲南椒麻雞飯', 'Yunnan Crispy Spicy Chicken Rice', 'Cơm Gà Chiên Sốt Cay', 'Nasi Ayam Goreng Saus Pedas', 115, ['芝麻']],
      ['泰式打拋豬飯', 'Thai Basil Minced Pork Rice', 'Cơm Thịt Heo Lá Quế', 'Nasi Babi Kemangi', 95, ['魚類']],
      ['雲南紹子飯', 'Yunnan Braised Minced Pork Rice', 'Cơm Thịt Băm Vân Nam', 'Nasi Babi Cincang Yunnan', 80],
      ['綠咖哩雞肉飯', 'Green Curry Chicken Rice', 'Cơm Cà Ri Xanh Gà', 'Nasi Kari Hijau Ayam', 110, ['魚類']]
    ]
  },
  {
    cal: '120-260', allergens: ['大豆'], tags_zh: ['小菜', '涼拌', '雲南風味'], tags_en: ['Side', 'Salad'], tags_vi: ['Món phụ', 'Gỏi'], tags_id: ['Lauk', 'Salad'], veg: false, low_carb: true, high_protein: false,
    desc_zh: '酸辣開胃的雲南涼拌與單點特色菜。', desc_en: 'Tangy, appetizing Yunnan-style cold dish and side.', desc_vi: 'Món gỏi và món phụ chua cay kích thích vị giác.', desc_id: 'Lauk dan salad asam pedas penyegar selera.',
    items: [
      ['雲南大薄片', 'Yunnan Sliced Pork Ear Salad', 'Gỏi Tai Heo Vân Nam', 'Salad Irisan Babi Yunnan', 70, ['花生', '芝麻']],
      ['涼拌青木瓜絲', 'Spicy Green Papaya Salad', 'Gỏi Đu Đủ Xanh', 'Salad Pepaya Muda', 65, ['花生', '魚類']],
      ['單點：雲南椒麻雞', 'Side: Yunnan Crispy Spicy Chicken', 'Gọi thêm: Gà Chiên Sốt Cay', 'Tambahan: Ayam Pedas Yunnan', 100, ['小麥麩質', '芝麻']],
      ['涼拌豌豆粉', 'Yunnan Chickpea Jelly Salad', 'Nộm Thạch Đậu Hà Lan', 'Salad Jeli Kacang Polong', 60, ['花生', '芝麻']],
      ['雲南酸辣湯', 'Yunnan Hot & Sour Soup', 'Canh Chua Cay Vân Nam', 'Sup Asam Pedas Yunnan', 45]
    ]
  }
]);

// 左岸小吃（46 道）
const buildZuoAnItems = () => buildCatalogItems('ChIJ_7qlNdg5aTQR-O5Duu0QjDs', 'za', [
  {
    cal: '440-640', allergens: ['小麥麩質', '大豆'], tags_zh: ['麵食', '乾麵', '銅板價'], tags_en: ['Dry Noodles', 'Budget'], tags_vi: ['Mì khô', 'Giá rẻ'], tags_id: ['Mie Kering', 'Hemat'], veg: false, low_carb: false, high_protein: false,
    desc_zh: '彰師大旁平價人氣乾麵，銅板價吃飽飽。', desc_en: 'Popular budget-friendly dry noodles near NCUE.', desc_vi: 'Mì khô giá bình dân cực kỳ được sinh viên ưa chuộng.', desc_id: 'Mie kering hemat favorit mahasiswa dekat kampus.',
    items: [
      ['招牌古早味乾麵', 'Signature Traditional Dry Noodles', 'Mì Khô Truyền Thống', 'Mie Kering Klasik', 45],
      ['麻醬乾麵', 'Sesame Sauce Dry Noodles', 'Mì Khô Sốt Mè', 'Mie Kering Saus Wijen', 50, ['芝麻']],
      ['炸醬乾麵', 'Bean Paste Dry Noodles', 'Mì Khô Tương Đen', 'Mie Kering Saus Kedelai', 50],
      ['沙茶乾麵', 'Shacha Sauce Dry Noodles', 'Mì Khô Sa Tế', 'Mie Kering Saus Sacha', 50, ['甲殼類', '魚類']],
      ['香辣乾拌麵', 'Spicy Dry Noodles', 'Mì Khô Cay Thơm', 'Mie Kering Pedas', 50, ['芝麻']],
      ['肉燥意麵（乾）', 'Braised Pork Yi Dry Noodles', 'Mì Ý Khô Thịt Băm', 'Mie Yi Kering Babi', 50],
      ['肉燥米粉（乾）', 'Braised Pork Dry Rice Vermicelli', 'Bún Gạo Khô Thịt Băm', 'Bihun Kering Babi', 50],
      ['肉燥粄條（乾）', 'Braised Pork Dry Flat Noodles', 'Hủ Tiếu Khô Thịt Băm', 'Kwetiau Kering Babi', 50],
      ['肉燥冬粉（乾）', 'Braised Pork Dry Vermicelli', 'Miến Khô Thịt Băm', 'Soun Kering Babi', 50],
      ['餛飩乾麵', 'Wonton Dry Noodles', 'Mì Khô Hoành Thánh', 'Mie Kering Pangsit', 65],
      ['榨菜肉絲乾麵', 'Pickled Mustard Pork Dry Noodles', 'Mì Khô Dưa Cải Thịt', 'Mie Kering Sawi Asin', 60],
      ['素食乾拌麵', 'Vegetarian Dry Noodles', 'Mì Trộn Chay', 'Mie Kering Vegetarian', 45]
    ]
  },
  {
    cal: '460-660', allergens: ['小麥麩質', '大豆'], tags_zh: ['麵食', '湯麵', '銅板價'], tags_en: ['Soup Noodles', 'Budget'], tags_vi: ['Mì nước', 'Giá rẻ'], tags_id: ['Mie Kuah', 'Hemat'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '清甜大骨湯頭搭配多樣麵體與配料。', desc_en: 'Comforting clear broth noodle soup.', desc_vi: 'Mì nước dùng xương thanh ngọt nóng hổi.', desc_id: 'Mie kuah kaldu gurih hangat.',
    items: [
      ['陽春湯麵', 'Plain Noodle Soup', 'Mì Nước Truyền Thống', 'Mie Kuah Klasik', 45],
      ['肉燥意麵（湯）', 'Braised Pork Yi Noodle Soup', 'Mì Ý Nước Thịt Băm', 'Mie Yi Kuah Babi', 50],
      ['肉燥米粉（湯）', 'Braised Pork Rice Vermicelli Soup', 'Bún Gạo Nước Thịt Băm', 'Bihun Kuah Babi', 50],
      ['肉燥粄條（湯）', 'Braised Pork Flat Noodle Soup', 'Hủ Tiếu Nước Thịt Băm', 'Kwetiau Kuah Babi', 50],
      ['肉燥冬粉（湯）', 'Braised Pork Vermicelli Soup', 'Miến Nước Thịt Băm', 'Soun Kuah Babi', 50],
      ['餛飩湯麵', 'Wonton Noodle Soup', 'Mì Hoành Thánh Nước', 'Mie Kuah Pangsit', 65],
      ['貢丸湯麵', 'Meatball Noodle Soup', 'Mì Thịt Viên', 'Mie Kuah Bakso', 60],
      ['榨菜肉絲湯麵', 'Pickled Mustard Pork Noodle Soup', 'Mì Nước Dưa Cải Thịt', 'Mie Kuah Sawi Asin', 60],
      ['豬肝湯麵', 'Pork Liver Noodle Soup', 'Mì Gan Heo', 'Mie Kuah Hati Babi', 70],
      ['瘦肉湯麵', 'Lean Pork Noodle Soup', 'Mì Thịt Nạc', 'Mie Kuah Daging Babi', 65],
      ['肉羹麵', 'Thick Pork Soup Noodles', 'Mì Súp Thịt Heo', 'Mie Kuah Kental Babi', 65],
      ['肉羹米粉', 'Thick Pork Soup Rice Vermicelli', 'Bún Súp Thịt Heo', 'Bihun Kuah Kental Babi', 65],
      ['魷魚羹麵', 'Thick Squid Soup Noodles', 'Mì Súp Mực', 'Mie Kuah Kental Cumi', 70, ['甲殼類']],
      ['土魠魚羹麵', 'Fried Fish Thick Soup Noodles', 'Mì Súp Cá Chiên', 'Mie Kuah Kental Ikan', 75, ['魚類']]
    ]
  },
  {
    cal: '480-720', allergens: ['大豆'], tags_zh: ['飯食', '銅板價'], tags_en: ['Rice', 'Budget'], tags_vi: ['Cơm', 'Giá rẻ'], tags_id: ['Nasi', 'Hemat'], veg: false, low_carb: false, high_protein: true,
    desc_zh: '學生最愛的高CP值傳統飯食。', desc_en: 'Satisfying everyday Taiwanese rice meals.', desc_vi: 'Các món cơm truyền thống giá bình dân.', desc_id: 'Menu nasi rumahan hemat dan mengenyangkan.',
    items: [
      ['招牌滷肉飯（小）', 'Braised Pork Rice (S)', 'Cơm Thịt Kho (Nhỏ)', 'Nasi Babi Semur (Kecil)', 35],
      ['招牌滷肉飯（大）', 'Braised Pork Rice (L)', 'Cơm Thịt Kho (Lớn)', 'Nasi Babi Semur (Besar)', 45],
      ['雞肉絲飯', 'Shredded Chicken Rice', 'Cơm Gà Xé', 'Nasi Ayam Suwir', 45],
      ['雞魯飯', 'Chicken & Braised Pork Rice', 'Cơm Gà Thịt Kho', 'Nasi Ayam & Babi Semur', 55],
      ['控肉飯', 'Braised Pork Belly Rice', 'Cơm Ba Chỉ Kho', 'Nasi Babi Belly Semur', 70],
      ['肉羹飯', 'Thick Pork Soup Rice', 'Cơm Súp Thịt', 'Nasi Kuah Kental Babi', 65],
      ['魷魚羹飯', 'Thick Squid Soup Rice', 'Cơm Súp Mực', 'Nasi Kuah Kental Cumi', 70, ['甲殼類']],
      ['白飯', 'Steamed White Rice', 'Cơm Trắng', 'Nasi Putih', 15]
    ]
  },
  {
    cal: '70-210', allergens: ['大豆'], tags_zh: ['湯品', '小菜', '銅板價'], tags_en: ['Soup', 'Sides'], tags_vi: ['Canh', 'Món phụ'], tags_id: ['Sup', 'Lauk'], veg: false, low_carb: true, high_protein: false,
    desc_zh: '平價清爽熱湯與家常滷味小菜。', desc_en: 'Comforting soups and budget-friendly side dishes.', desc_vi: 'Canh nóng và món phụ giá rẻ.', desc_id: 'Sup hangat dan lauk pendamping hemat.',
    items: [
      ['貢丸湯', 'Meatball Soup', 'Canh Thịt Viên', 'Sup Bakso', 30],
      ['魚丸湯', 'Fish Ball Soup', 'Canh Chả Cá Viên', 'Sup Bakso Ikan', 30, ['魚類']],
      ['餛飩湯', 'Wonton Soup', 'Canh Hoành Thánh', 'Sup Pangsit', 35, ['小麥麩質']],
      ['蛋花湯', 'Egg Drop Soup', 'Canh Trứng', 'Sup Telur', 30],
      ['隔間肉湯', 'Pork Skirt Meat Soup', 'Canh Thịt Nạc', 'Sup Daging Babi', 45],
      ['豬血湯', 'Pig Blood Curd Soup', 'Canh Huyết Heo', 'Sup Darah Babi', 30],
      ['肉羹湯', 'Thick Pork Soup', 'Súp Thịt Heo', 'Sup Kental Babi', 50],
      ['燙青菜', 'Blanched Seasonal Greens', 'Rau Xanh Luộc', 'Sayur Rebus', 35],
      ['滷豆干', 'Braised Firm Tofu', 'Đậu Hũ Kho', 'Tahu Semur', 20],
      ['滷海帶', 'Braised Kelp', 'Rong Biển Kho', 'Rumput Laut Semur', 20],
      ['滷蛋', 'Braised Egg', 'Trứng Kho', 'Telur Semur', 15],
      ['油豆腐', 'Braised Fried Tofu', 'Đậu Hũ Chiên Kho', 'Tahu Goreng Semur', 20]
    ]
  }
]);

// 如意樂活蔬食早午餐（32 道）
const buildRuyiVegItems = () => mapCompactMenuRows('r_ruyi_veg', [
  // 吐司系列 (9)
  ['ry1', '厚蛋歐姆吐司', 'Thick Omelet Toast', 'Bánh Mì Trứng Cuộn Dày', 'Roti Panggang Omelet Tebal', 65, '380-480', ['小麥麩質', '牛奶', '大豆'], ['早午餐', '吐司', '蛋奶素'], ['Brunch', 'Toast'], ['Bữa sáng', 'Chay'], ['Sarapan', 'Vegetarian'], true, false, true, '蓬鬆厚蛋與新鮮生菜的蔬食早午餐。', 'Fluffy omelet and crisp greens on toast.', 'Trứng dày mềm và rau tươi kẹp bánh mì.', 'Roti panggang isi omelet tebal dan sayur segar.'],
  ['ry2', '鮮蔬起司吐司', 'Fresh Veggie Cheese Toast', 'Bánh Mì Rau Tươi Phô Mai', 'Roti Panggang Sayur Keju', 45, '300-390', ['小麥麩質', '牛奶'], ['早午餐', '吐司', '蛋奶素'], ['Brunch', 'Toast'], ['Bữa sáng', 'Phô mai'], ['Sarapan', 'Keju'], true, false, false, '爽脆生菜、蕃茄片與香濃起司。', 'Crisp lettuce, tomato, and melted cheese on toast.', 'Rau xanh tươi, cà chua và phô mai béo.', 'Roti panggang selada segar, tomat, dan keju.'],
  ['ry3', '蔬菜水果吐司', 'Veggie & Fresh Fruit Toast', 'Bánh Mì Rau & Trái Cây', 'Roti Panggang Sayur & Buah', 55, '310-400', ['小麥麩質', '牛奶'], ['早午餐', '吐司', '蛋奶素'], ['Brunch', 'Fruit'], ['Bữa sáng', 'Trái cây'], ['Sarapan', 'Buah'], true, false, false, '當季鮮果搭配生菜，清爽微甜。', 'Seasonal fresh fruit and crisp greens on toast.', 'Trái cây theo mùa cùng rau xanh thanh mát.', 'Buah musiman segar dan sayuran renyah.'],
  ['ry4', '薯餅起司吐司', 'Hash Brown Cheese Toast', 'Bánh Mì Khoai Tây Chiên Phô Mai', 'Roti Hash Brown Keju', 55, '440-540', ['小麥麩質', '牛奶', '大豆'], ['早午餐', '吐司', '蛋奶素'], ['Brunch', 'Hash Brown'], ['Bữa sáng', 'Khoai tây'], ['Sarapan', 'Kentang'], true, false, false, '金黃酥脆薯餅夾濃郁起司片。', 'Crispy golden hash brown with melted cheese.', 'Khoai tây chiên giòn kẹp phô mai tan chảy.', 'Hash brown renyah dengan keju leleh.'],
  ['ry5', '素肉排鮮蔬吐司', 'Veggie Patty & Greens Toast', 'Bánh Mì Chả Chay Rau Tươi', 'Roti Patty Vegetarian', 60, '410-510', ['小麥麩質', '大豆'], ['早午餐', '吐司', '素食可'], ['Brunch', 'Veggie Patty'], ['Bữa sáng', 'Chả chay'], ['Sarapan', 'Vegetarian'], true, false, true, '香煎植物肉排搭配生菜與小黃瓜。', 'Savory plant-based patty with crisp veggies.', 'Chả chay áp chảo cùng rau củ tươi giòn.', 'Patty nabati panggang dengan sayuran segar.'],
  ['ry6', '花生醬烤吐司', 'Peanut Butter Toast', 'Bánh Mì Nướng Bơ Đậu Phộng', 'Roti Panggang Selai Kacang', 25, '260-340', ['小麥麩質', '花生'], ['早午餐', '吐司', '素食可'], ['Brunch', 'Peanut'], ['Bữa sáng', 'Đậu phộng'], ['Sarapan', 'Kacang'], true, false, false, '香濃顆粒花生醬烤至微酥。', 'Toasted bread with rich peanut butter.', 'Bánh mì nướng phết bơ đậu phộng thơm béo.', 'Roti panggang selai kacang gurih.'],
  ['ry7', '巧克力烤吐司', 'Chocolate Spread Toast', 'Bánh Mì Nướng Sô Cô La', 'Roti Panggang Cokelat', 25, '260-340', ['小麥麩質', '大豆'], ['早午餐', '吐司', '素食可'], ['Brunch', 'Sweet'], ['Bữa sáng', 'Sô cô la'], ['Sarapan', 'Cokelat'], true, false, false, '經典香甜巧克力烤吐司。', 'Classic sweet chocolate spread on warm toast.', 'Bánh mì nướng sô cô la ngọt ngào quen thuộc.', 'Roti panggang cokelat manis klasik.'],
  ['ry8', '草莓醬烤吐司', 'Strawberry Jam Toast', 'Bánh Mì Nướng Mứt Dâu', 'Roti Panggang Selai Stroberi', 25, '230-300', ['小麥麩質'], ['早午餐', '吐司', '素食可'], ['Brunch', 'Jam'], ['Bữa sáng', 'Mứt dâu'], ['Sarapan', 'Stroberi'], true, false, false, '酸甜果香草莓醬烤吐司。', 'Sweet strawberry jam on crispy toast.', 'Bánh mì nướng mứt dâu chua ngọt.', 'Roti panggang selai stroberi manis segar.'],
  ['ry9', '奶酥烤吐司', 'Milk Custard Crumble Toast', 'Bánh Mì Nướng Bơ Sữa', 'Roti Panggang Krim Susu', 30, '290-370', ['小麥麩質', '牛奶'], ['早午餐', '吐司', '蛋奶素'], ['Brunch', 'Sweet'], ['Bữa sáng', 'Bơ sữa'], ['Sarapan', 'Krim Susu'], true, false, false, '烤到金黃香酥的濃郁奶酥。', 'Golden baked buttery milk crumble toast.', 'Bánh mì nướng bơ sữa vàng thơm béo ngậy.', 'Roti panggang krim susu keemasan.'],
  // 蛋餅系列 (7)
  ['ry10', '原味蛋餅', 'Original Egg Crepe', 'Bánh Trứng Cuộn Nguyên Bản', 'Egg Crepe Original', 30, '260-340', ['小麥麩質', '大豆'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Egg Crepe'], ['Bữa sáng', 'Bánh trứng'], ['Sarapan', 'Egg Crepe'], true, false, true, '外皮微酥的古早味粉漿／薄皮蛋餅。', 'Classic Taiwanese savory egg crepe.', 'Bánh trứng cuộn truyền thống giòn nhẹ.', 'Egg crepe gurih klasik khas Taiwan.'],
  ['ry11', '蔬食起司蛋餅', 'Veggie Cheese Egg Crepe', 'Bánh Trứng Phô Mai Rau', 'Egg Crepe Keju & Sayur', 55, '340-430', ['小麥麩質', '牛奶', '大豆'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Egg Crepe'], ['Bữa sáng', 'Chay'], ['Sarapan', 'Vegetarian'], true, false, true, '酥香蛋餅夾入起司與爽脆生菜。', 'Crispy egg crepe with melted cheese and greens.', 'Bánh trứng giòn kẹp phô mai và rau.', 'Egg crepe renyah dengan keju dan sayur.'],
  ['ry12', '玉米起司蛋餅', 'Corn & Cheese Egg Crepe', 'Bánh Trứng Bắp Phô Mai', 'Egg Crepe Jagung Keju', 50, '350-440', ['小麥麩質', '牛奶', '大豆'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Corn'], ['Bữa sáng', 'Bắp phô mai'], ['Sarapan', 'Jagung'], true, false, true, '香甜玉米粒與濃郁牽絲起司。', 'Sweet corn kernels and melted cheese egg crepe.', 'Bắp ngọt và phô mai kéo sợi thơm béo.', 'Egg crepe isi jagung manis dan keju.'],
  ['ry13', '杏鮑菇蛋餅', 'King Oyster Mushroom Egg Crepe', 'Bánh Trứng Nấm Đùi Gà', 'Egg Crepe Jamur Tiram Raja', 55, '320-410', ['小麥麩質', '大豆'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Mushroom'], ['Bữa sáng', 'Nấm'], ['Sarapan', 'Jamur'], true, false, true, '多汁Q彈杏鮑菇丁包進熱騰騰蛋餅。', 'Juicy diced king oyster mushrooms in egg crepe.', 'Nấm đùi gà xào thơm cuộn trong bánh trứng.', 'Egg crepe dengan jamur tiram raja juicy.'],
  ['ry14', '薯餅蛋餅', 'Hash Brown Egg Crepe', 'Bánh Trứng Khoai Tây Chiên', 'Egg Crepe Hash Brown', 50, '420-520', ['小麥麩質', '大豆'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Hash Brown'], ['Bữa sáng', 'Khoai tây'], ['Sarapan', 'Kentang'], true, false, false, '人氣必點！酥脆薯餅配滑嫩蛋餅。', 'Popular crispy hash brown wrapped in egg crepe.', 'Khoai tây chiên giòn cuộn bánh trứng cực ngon.', 'Hash brown renyah dibalut egg crepe lembut.'],
  ['ry15', '九層塔蛋餅', 'Taiwanese Basil Egg Crepe', 'Bánh Trứng Lá Quế', 'Egg Crepe Kemangi', 40, '280-360', ['小麥麩質', '大豆'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Basil'], ['Bữa sáng', 'Lá quế'], ['Sarapan', 'Kemangi'], true, false, true, '滿滿九層塔香氣撲鼻，清爽不膩。', 'Fragrant Taiwanese basil folded into savory egg crepe.', 'Hương húng quế thơm nồng trong bánh trứng.', 'Egg crepe dengan aroma daun kemangi harum.'],
  ['ry16', '素肉鬆蛋餅', 'Veggie Floss Egg Crepe', 'Bánh Trứng Chà Bông Chay', 'Egg Crepe Abon Nabati', 45, '330-420', ['小麥麩質', '大豆', '芝麻'], ['早午餐', '蛋餅', '蛋奶素'], ['Brunch', 'Veggie Floss'], ['Bữa sáng', 'Chà bông chay'], ['Sarapan', 'Abon Nabati'], true, false, true, '鹹甜香酥素肉鬆與海苔芝麻。', 'Savory soy floss wrapped inside crispy egg crepe.', 'Chà bông đậu nành mặn ngọt cuộn bánh trứng.', 'Egg crepe isi abon kedelai gurih renyah.'],
  // 漢堡與厚片系列 (7)
  ['ry17', '菇菇蔬食漢堡', 'Mushroom Veggie Burger', 'Burger Nấm & Rau Chay', 'Burger Jamur Vegetarian', 75, '420-530', ['小麥麩質', '大豆', '芝麻'], ['早午餐', '漢堡', '素食可'], ['Brunch', 'Burger'], ['Bữa sáng', 'Chay'], ['Sarapan', 'Vegetarian'], true, false, true, '多汁香菇搭配生菜與番茄的蔬食漢堡。', 'Savory mushroom patty with fresh lettuce and tomato.', 'Burger nhân nấm thơm ngon kèm rau củ.', 'Burger jamur gurih dengan selada dan tomat.'],
  ['ry18', '素雞排生菜堡', 'Crispy Veggie Chicken Burger', 'Burger Gà Chay Giòn', 'Burger Ayam Nabati Renyah', 70, '460-570', ['小麥麩質', '大豆', '芝麻'], ['早午餐', '漢堡', '素食可'], ['Brunch', 'Burger'], ['Bữa sáng', 'Gà chay'], ['Sarapan', 'Burger'], true, false, true, '酥脆植物雞排夾清爽生菜沙拉。', 'Crispy plant-based cutlet burger with fresh lettuce.', 'Gà chay chiên giòn kẹp rau sống tươi mát.', 'Burger ayam nabati renyah dengan selada segar.'],
  ['ry19', '薯餅鮮蔬堡', 'Hash Brown Veggie Burger', 'Burger Khoai Tây Rau Tươi', 'Burger Hash Brown Sayur', 65, '450-560', ['小麥麩質', '大豆', '芝麻'], ['早午餐', '漢堡', '素食可'], ['Brunch', 'Burger'], ['Bữa sáng', 'Khoai tây'], ['Sarapan', 'Burger'], true, false, false, '香酥薯餅搭配蕃茄、小黃瓜與生菜。', 'Golden hash brown burger loaded with crisp veggies.', 'Burger khoai tây chiên cùng cà chua và rau xanh.', 'Burger hash brown renyah dan sayuran segar.'],
  ['ry20', '花生厚片', 'Peanut Butter Thick Toast', 'Bánh Mì Dày Bơ Đậu Phộng', 'Roti Tebal Selai Kacang', 35, '360-450', ['小麥麩質', '花生'], ['早午餐', '厚片', '素食可'], ['Brunch', 'Thick Toast'], ['Bữa sáng', 'Đậu phộng'], ['Sarapan', 'Roti Tebal'], true, false, false, '鬆軟厚片抹上厚厚香濃花生醬。', 'Fluffy thick-cut toast slathered with peanut butter.', 'Bánh mì lát dày phết đầy bơ đậu phộng.', 'Roti panggang tebal dengan selai kacang.'],
  ['ry21', '奶酥厚片', 'Milk Crumble Thick Toast', 'Bánh Mì Dày Bơ Sữa', 'Roti Tebal Krim Susu', 40, '390-490', ['小麥麩質', '牛奶'], ['早午餐', '厚片', '蛋奶素'], ['Brunch', 'Thick Toast'], ['Bữa sáng', 'Bơ sữa'], ['Sarapan', 'Roti Tebal'], true, false, false, '現烤香濃奶酥厚片，外酥內軟。', 'Warm thick toast baked with sweet buttery milk crumble.', 'Bánh mì dày nướng bơ sữa giòn ngoài mềm trong.', 'Roti tebal panggang krim susu harum.'],
  ['ry22', '巧克力厚片', 'Chocolate Thick Toast', 'Bánh Mì Dày Sô Cô La', 'Roti Tebal Cokelat', 35, '350-440', ['小麥麩質', '大豆'], ['早午餐', '厚片', '素食可'], ['Brunch', 'Thick Toast'], ['Bữa sáng', 'Sô cô la'], ['Sarapan', 'Roti Tebal'], true, false, false, '香甜濃郁巧克力醬烤厚片。', 'Thick toasted bread topped with rich chocolate spread.', 'Bánh mì dày nướng sô cô la đậm vị.', 'Roti tebal panggang selai cokelat manis.'],
  ['ry23', '綜合果醬厚片', 'Mixed Jam Thick Toast', 'Bánh Mì Dày Mứt Trái Cây', 'Roti Tebal Selai Campur', 35, '320-400', ['小麥麩質'], ['早午餐', '厚片', '素食可'], ['Brunch', 'Thick Toast'], ['Bữa sáng', 'Mứt'], ['Sarapan', 'Roti Tebal'], true, false, false, '草莓／藍莓果醬酸甜不膩。', 'Thick toast with sweet berry jam.', 'Bánh mì dày phết mứt trái cây chua ngọt.', 'Roti tebal dengan selai buah segar.'],
  // 麵食與沙拉輕食系列 (4)
  ['ry24', '田園蔬食沙拉', 'Garden Veggie Salad', 'Salad Rau Củ Đồng Quê', 'Salad Sayur Kebun', 70, '220-300', ['堅果', '大豆'], ['早午餐', '沙拉', '素食可'], ['Brunch', 'Salad'], ['Bữa sáng', 'Salad'], ['Sarapan', 'Salad'], true, true, false, '多種新鮮時蔬、水果與堅果，清爽無負擔。', 'Crisp garden greens, fruit, and nuts with light dressing.', 'Rau tươi, trái cây và hạt giòn thanh mát.', 'Sayuran segar, buah, dan kacang dengan saus ringan.'],
  ['ry25', '蘑菇鐵板麵', 'Mushroom Teppan Noodles', 'Mì Chảo Sốt Nấm Chay', 'Mie Teppan Saus Jamur', 65, '500-620', ['小麥麩質', '大豆'], ['早午餐', '麵食', '素食可'], ['Brunch', 'Noodles'], ['Bữa sáng', 'Mì chảo'], ['Sarapan', 'Mie'], true, false, false, '香甜蕃茄蘑菇醬汁拌勻Q彈鐵板麵。', 'Savory vegetarian mushroom sauce teppan noodles.', 'Mì chảo sốt nấm cà chua chay đậm đà.', 'Mie teppan saus jamur gurih vegetarian.'],
  ['ry26', '黑胡椒鐵板麵', 'Black Pepper Teppan Noodles', 'Mì Chảo Tiêu Đen Chay', 'Mie Teppan Lada Hitam', 65, '500-620', ['小麥麩質', '大豆'], ['早午餐', '麵食', '微辣', '素食可'], ['Brunch', 'Noodles'], ['Bữa sáng', 'Tiêu đen'], ['Sarapan', 'Mie'], true, false, false, '微辣噴香的黑胡椒醬素食鐵板麵。', 'Aromatic spicy black pepper vegetarian teppan noodles.', 'Mì chảo sốt tiêu đen cay thơm hấp dẫn.', 'Mie teppan saus lada hitam harum pedas.'],
  ['ry27', '素燥乾拌麵', 'Veggie Braised Dry Noodles', 'Mì Trộn Sốt Chay', 'Mie Kering Saus Nabati', 55, '440-550', ['小麥麩質', '大豆'], ['早午餐', '麵食', '素食可'], ['Brunch', 'Dry Noodles'], ['Bữa sáng', 'Mì trộn'], ['Sarapan', 'Mie Kering'], true, false, true, '香菇素肉燥淋在熱騰騰麵條上。', 'Fragrant mushroom soy-mince braised dry noodles.', 'Mì trộn sốt nấm đậu nành kho đậm vị.', 'Mie kering saus jamur kedelai gurih.'],
  // 飲品系列 (5)
  ['ry28', '原味濃豆漿', 'Original Rich Soy Milk', 'Sữa Đậu Nành Nguyên Chất', 'Susu Kedelai Original', 30, '110-150', ['大豆'], ['飲品', '豆漿', '素食可'], ['Drink', 'Soy Milk'], ['Đồ uống', 'Sữa đậu'], ['Minuman', 'Kedelai'], true, true, true, '豆香醇厚、低糖高蛋白的現磨豆漿。', 'Rich freshly ground soy milk—low-carb & high-protein.', 'Sữa đậu nành xay tươi đậm vị ít tinh bột.', 'Susu kedelai murni tinggi protein rendah karbo.'],
  ['ry29', '黑芝麻豆漿', 'Black Sesame Soy Milk', 'Sữa Đậu Nành Mè Đen', 'Susu Kedelai Wijen Hitam', 35, '140-190', ['大豆', '芝麻'], ['飲品', '豆漿', '素食可'], ['Drink', 'Soy Milk'], ['Đồ uống', 'Sữa đậu'], ['Minuman', 'Kedelai'], true, true, true, '香濃順口的黑芝麻現磨豆漿。', 'Nutty roasted black sesame soy milk.', 'Sữa đậu nành mè đen béo thơm.', 'Susu kedelai wijen hitam gurih.'],
  ['ry30', '古早味紅茶', 'Traditional Black Tea', 'Trà Đen Truyền Thống', 'Teh Hitam Klasik', 25, '70-120', [], ['茶飲', '飲品', '素食可'], ['Drink', 'Tea'], ['Đồ uống', 'Trà'], ['Minuman', 'Teh'], true, true, false, '清香順口的早餐店經典紅茶。', 'Classic fragrant Taiwanese breakfast black tea.', 'Trà đen bữa sáng truyền thống thơm dịu.', 'Teh hitam sarapan klasik yang segar.'],
  ['ry31', '鮮奶茶', 'Fresh Milk Tea', 'Trà Sữa Tươi', 'Teh Susu Segar', 45, '180-250', ['牛奶'], ['茶飲', '鮮奶', '蛋奶素'], ['Drink', 'Milk Tea'], ['Đồ uống', 'Trà sữa'], ['Minuman', 'Susu Teh'], true, false, false, '紅茶融合香醇鮮奶，溫順好喝。', 'Black tea blended with fresh milk.', 'Trà đen kết hợp sữa tươi mịn màng.', 'Teh hitam dipadu susu segar creamy.'],
  ['ry32', '豆漿紅茶', 'Soy Milk Black Tea', 'Trà Đen Sữa Đậu Nành', 'Teh Hitam Susu Kedelai', 35, '120-170', ['大豆'], ['茶飲', '豆漿', '素食可'], ['Drink', 'Soy Tea'], ['Đồ uống', 'Trà đậu nành'], ['Minuman', 'Teh Kedelai'], true, true, true, '無乳糖首選！豆香與茶香完美比例。', 'Dairy-free blend of soy milk and black tea.', 'Sự kết hợp hài hòa giữa sữa đậu nành và trà đen.', 'Perpaduan susu kedelai dan teh hitam tanpa susu sapi.']
]);

// 50嵐（40 道完整品項）
const build50LanItems = () => mapCompactMenuRows('r_50lan', [
  // 找好茶 (10)
  ['fl1', '1號（四季春＋珍波椰）', 'No.1 Four Seasons Tea w/ Pearls & Coconut', 'Trà Xuân Số 1 Full Topping', 'Teh Four Seasons No.1', 45, '240-360', [], ['茶飲', '飲料', '招牌'], ['Tea', 'Signature'], ['Trà', 'Đặc trưng'], ['Teh', 'Andalan'], true, false, false, '中$35 / 大$45。清爽四季春茶搭配珍珠、波霸與椰果。', 'M $35 / L $45. Crisp oolong tea with pearls, boba, and coconut jelly.', 'M $35 / L $45. Trà thanh mát kèm trân châu và thạch dừa.', 'M $35 / L $45. Teh segar dengan boba dan nata de coco.'],
  ['fl2', '茉莉綠茶', 'Jasmine Green Tea', 'Trà Xanh Hoa Lài', 'Teh Hijau Melati', 35, '0-60', [], ['茶飲', '素食可'], ['Green Tea', 'Drink'], ['Trà xanh', 'Đồ uống'], ['Teh Hijau', 'Minuman'], true, true, false, '中$30 / 大$35。清香回甘的經典茉莉綠茶。', 'M $30 / L $35. Fragrant jasmine green tea.', 'M $30 / L $35. Trà xanh hoa lài thanh mát.', 'M $30 / L $35. Teh hijau melati harum segar.'],
  ['fl3', '阿薩姆紅茶', 'Assam Black Tea', 'Trà Đen Assam', 'Teh Hitam Assam', 35, '0-60', [], ['茶飲', '素食可'], ['Black Tea', 'Drink'], ['Trà đen', 'Đồ uống'], ['Teh Hitam', 'Minuman'], true, true, false, '中$30 / 大$35。茶香厚實順口的阿薩姆紅茶。', 'M $30 / L $35. Rich, smooth Assam black tea.', 'M $30 / L $35. Trà đen Assam đậm đà êm dịu.', 'M $30 / L $35. Teh hitam Assam kaya aroma.'],
  ['fl4', '四季春青茶', 'Four Seasons Oolong Tea', 'Trà Ô Long Bốn Mùa', 'Teh Oolong Four Seasons', 35, '0-60', [], ['茶飲', '素食可'], ['Oolong Tea', 'Drink'], ['Trà Ô long', 'Đồ uống'], ['Teh Oolong', 'Minuman'], true, true, false, '中$30 / 大$35。帶有淡雅花香的經典四季春。', 'M $30 / L $35. Fragrant light oolong tea—great unsweetened.', 'M $30 / L $35. Trà thanh hương nhẹ nhàng.', 'M $30 / L $35. Teh oolong harum ringan, segar tanpa gula.'],
  ['fl5', '黃金烏龍', 'Golden Oolong Tea', 'Trà Ô Long Vàng', 'Teh Oolong Emas', 35, '0-60', [], ['茶飲', '素食可'], ['Oolong Tea', 'Drink'], ['Trà Ô long', 'Đồ uống'], ['Teh Oolong', 'Minuman'], true, true, false, '中$30 / 大$35。中度烘焙茶韻溫潤不苦澀。', 'M $30 / L $35. Smooth roasted golden oolong tea.', 'M $30 / L $35. Trà ô long rang dịu ngọt.', 'M $30 / L $35. Teh oolong panggang lembut.'],
  ['fl6', '檸檬綠', 'Lemon Green Tea', 'Trà Xanh Chanh Tươi', 'Teh Hijau Lemon Segar', 50, '120-210', [], ['茶飲', '果汁'], ['Lemon Tea', 'Drink'], ['Trà chanh', 'Đồ uống'], ['Teh Lemon', 'Minuman'], true, false, false, '中$40 / 大$50。新鮮檸檬酸香結合綠茶。', 'M $40 / L $50. Refreshing green tea with fresh lemon.', 'M $40 / L $50. Trà xanh chanh tươi chua ngọt.', 'M $40 / L $50. Teh hijau segar dengan perasan lemon.'],
  ['fl7', '梅の綠', 'Plum Green Tea', 'Trà Xanh Xí Muội', 'Teh Hijau Plum', 50, '130-210', [], ['茶飲', '特飲'], ['Plum Tea', 'Drink'], ['Trà xí muội', 'Đồ uống'], ['Teh Plum', 'Minuman'], true, false, false, '中$40 / 大$50。甘甜梅汁融合茉莉綠茶，酸甜解渴。', 'M $40 / L $50. Sweet-tart plum infused green tea.', 'M $40 / L $50. Trà xanh kết hợp xí muội chua ngọt.', 'M $40 / L $50. Teh hijau dengan rasa plum asam manis.'],
  ['fl8', '桔子綠', 'Kumquat Green Tea', 'Trà Xanh Tắc Tươi', 'Teh Hijau Jeruk Kalamansi', 50, '120-200', [], ['茶飲', '果汁'], ['Citrus Tea', 'Drink'], ['Trà tắc', 'Đồ uống'], ['Teh Jeruk', 'Minuman'], true, false, false, '中$40 / 大$50。新鮮金桔果香搭清爽綠茶。', 'M $40 / L $50. Zesty fresh kumquat green tea.', 'M $40 / L $50. Trà xanh hương tắc tươi mát.', 'M $40 / L $50. Teh hijau dengan jeruk kalamansi segar.'],
  ['fl9', '養樂多綠', 'Yakult Green Tea', 'Trà Xanh Yakult', 'Teh Hijau Yakult', 55, '190-270', ['牛奶'], ['茶飲', '多多'], ['Yakult Tea', 'Drink'], ['Trà Yakult', 'Đồ uống'], ['Teh Yakult', 'Minuman'], true, false, false, '中$45 / 大$55。酸甜養樂多搭配清香綠茶，人氣長青。', 'M $45 / L $55. Iconic sweet-tangy Yakult green tea.', 'M $45 / L $55. Trà xanh Yakult chua ngọt rất được ưa chuộng.', 'M $45 / L $55. Teh hijau Yakult asam manis favorit.'],
  ['fl10', '8冰綠', '8-Ice Green Tea', 'Trà Xanh Chanh Muối & Mận', 'Teh Hijau 8-Ice', 55, '150-240', [], ['茶飲', '特飲'], ['Special Tea', 'Tangy'], ['Trà đặc biệt', 'Chua ngọt'], ['Teh Spesial', 'Segar'], true, false, false, '中$45 / 大$55。金桔、梅汁與綠茶的招牌消暑特調。', 'M $45 / L $55. Tangy kumquat-plum signature green tea blend.', 'M $45 / L $55. Trà xanh đặc trưng chua ngọt giải nhiệt.', 'M $45 / L $55. Teh hijau khas rasa asam manis segar.'],
  // 找奶茶 (12)
  ['fl11', '奶茶', 'Classic Milk Tea', 'Trà Sữa Truyền Thống', 'Milk Tea Klasik', 50, '300-420', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Drink'], ['Trà sữa', 'Đồ uống'], ['Milk Tea', 'Minuman'], true, false, false, '中$40 / 大$50。經典香醇台式奶精奶茶。', 'M $40 / L $50. Classic creamy Taiwanese milk tea.', 'M $40 / L $50. Trà sữa truyền thống béo thơm.', 'M $40 / L $50. Milk tea klasik Taiwan yang creamy.'],
  ['fl12', '奶綠', 'Jasmine Milk Green Tea', 'Trà Sữa Xanh Hoa Lài', 'Milk Green Tea Melati', 50, '300-420', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Green Tea'], ['Trà sữa xanh', 'Đồ uống'], ['Milk Tea', 'Teh Hijau'], true, false, false, '中$40 / 大$50。茉莉花香與滑順奶香完美結合。', 'M $40 / L $50. Fragrant jasmine green milk tea.', 'M $40 / L $50. Trà sữa xanh hoa lài dịu nhẹ.', 'M $40 / L $50. Milk tea teh hijau melati harum.'],
  ['fl13', '烏龍奶', 'Oolong Milk Tea', 'Trà Sữa Ô Long', 'Oolong Milk Tea', 50, '300-420', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Oolong'], ['Trà sữa Ô long', 'Đồ uống'], ['Milk Tea', 'Oolong'], true, false, false, '中$40 / 大$50。焙火烏龍茶底搭配濃郁奶香。', 'M $40 / L $50. Roasted oolong milk tea.', 'M $40 / L $50. Trà sữa Ô long đậm vị trà.', 'M $40 / L $50. Milk tea oolong panggang gurih.'],
  ['fl14', '四季奶青', 'Four Seasons Milk Tea', 'Trà Sữa Bốn Mùa', 'Four Seasons Milk Tea', 50, '300-420', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Oolong'], ['Trà sữa', 'Đồ uống'], ['Milk Tea', 'Minuman'], true, false, false, '中$40 / 大$50。清雅青茶調出爽口不膩的奶青。', 'M $40 / L $50. Light, floral Four Seasons oolong milk tea.', 'M $40 / L $50. Trà sữa thanh nhẹ không ngấy.', 'M $40 / L $50. Milk tea oolong ringan tidak enek.'],
  ['fl15', '波霸奶茶', 'Boba Milk Tea', 'Trà Sữa Trân Châu Đen', 'Milk Tea Boba', 55, '380-520', ['牛奶'], ['茶飲', '奶茶', '招牌'], ['Milk Tea', 'Boba'], ['Trà sữa', 'Trân châu'], ['Milk Tea', 'Boba'], true, false, false, '中$45 / 大$55。經典大顆Q彈波霸與香濃奶茶。', 'M $45 / L $55. Iconic milk tea with chewy large boba.', 'M $45 / L $55. Trà sữa truyền thống với trân châu to dai.', 'M $45 / L $55. Milk tea klasik dengan boba besar kenyal.'],
  ['fl16', '珍珠奶茶', 'Small Pearl Milk Tea', 'Trà Sữa Trân Châu Nhỏ', 'Pearl Milk Tea', 55, '380-520', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Pearls'], ['Trà sữa', 'Trân châu'], ['Milk Tea', 'Boba'], true, false, false, '中$45 / 大$55。細緻滑順小珍珠，每口都喝得到。', 'M $45 / L $55. Creamy milk tea with mini tapioca pearls.', 'M $45 / L $55. Trà sữa kèm trân châu nhỏ mềm dẻo.', 'M $45 / L $55. Milk tea dengan mutiara tapioka kecil.'],
  ['fl17', '混珠奶茶', 'Mixed Boba & Pearl Milk Tea', 'Trà Sữa Trân Châu Đôi', 'Milk Tea Mix Boba', 55, '390-530', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Boba'], ['Trà sữa', 'Trân châu'], ['Milk Tea', 'Boba'], true, false, false, '中$45 / 大$55。大波霸加小珍珠雙重嚼感。', 'M $45 / L $55. Milk tea with both large boba and small pearls.', 'M $45 / L $55. Trà sữa kết hợp hai loại trân châu lớn nhỏ.', 'M $45 / L $55. Milk tea dengan campuran boba besar dan kecil.'],
  ['fl18', '椰果奶茶', 'Coconut Jelly Milk Tea', 'Trà Sữa Thạch Dừa', 'Milk Tea Nata de Coco', 55, '350-470', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Jelly'], ['Trà sữa', 'Thạch dừa'], ['Milk Tea', 'Nata de Coco'], true, false, false, '中$45 / 大$55。微甜脆口椰果增添清爽咬感。', 'M $45 / L $55. Milk tea paired with chewy coconut jelly.', 'M $45 / L $55. Trà sữa kèm thạch dừa giòn ngọt.', 'M $45 / L $55. Milk tea dengan nata de coco kenyal.'],
  ['fl19', '仙草凍奶茶', 'Grass Jelly Milk Tea', 'Trà Sữa Sương Sáo', 'Milk Tea Cincau', 55, '340-460', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Grass Jelly'], ['Trà sữa', 'Sương sáo'], ['Milk Tea', 'Cincau'], true, false, false, '中$45 / 大$55。滑嫩退火仙草凍配香濃奶茶。', 'M $45 / L $55. Silky herbal grass jelly in milk tea.', 'M $45 / L $55. Trà sữa sương sáo mềm mịn thanh mát.', 'M $45 / L $55. Milk tea dengan cincau hitam lembut.'],
  ['fl20', '布丁奶茶', 'Pudding Milk Tea', 'Trà Sữa Bánh Pudding', 'Milk Tea Puding', 60, '400-540', ['牛奶'], ['茶飲', '奶茶'], ['Milk Tea', 'Pudding'], ['Trà sữa', 'Pudding'], ['Milk Tea', 'Puding'], true, false, false, '中$50 / 大$60。整顆滑嫩統一布丁融入奶茶。', 'M $50 / L $60. Rich milk tea topped with whole egg pudding.', 'M $50 / L $60. Trà sữa kèm nguyên bánh pudding mềm béo.', 'M $50 / L $60. Milk tea dengan puding lembut utuh.'],
  ['fl21', '冰淇淋奶茶', 'Ice Cream Milk Tea', 'Trà Sữa Kem Vani', 'Milk Tea Es Krim', 60, '410-550', ['牛奶'], ['茶飲', '奶茶', '冰品'], ['Milk Tea', 'Ice Cream'], ['Trà sữa', 'Kem'], ['Milk Tea', 'Es Krim'], true, false, false, '中$50 / 大$60。香草冰淇淋融化進奶茶更香濃。', 'M $50 / L $60. Milk tea crowned with creamy vanilla ice cream.', 'M $50 / L $60. Trà sữa phủ kem vani tan chảy béo ngậy.', 'M $50 / L $60. Milk tea dengan es krim vanila lembut.'],
  ['fl22', '燕麥奶茶', 'Oat Milk Tea', 'Trà Sữa Yến Mạch', 'Milk Tea Oat', 55, '360-490', ['牛奶', '小麥麩質'], ['茶飲', '奶茶'], ['Milk Tea', 'Oat'], ['Trà sữa', 'Yến mạch'], ['Milk Tea', 'Oat'], true, false, false, '中$45 / 大$55。Q軟穀香燕麥粒，喝起來更有飽足感。', 'M $45 / L $55. Milk tea with chewy wholesome oat grains.', 'M $45 / L $55. Trà sữa hạt yến mạch dẻo thơm no bụng.', 'M $45 / L $55. Milk tea dengan bulir oat kenyal.'],
  // 找拿鐵 (10)
  ['fl23', '紅茶拿鐵', 'Black Tea Latte', 'Trà Đen Sữa Tươi', 'Teh Hitam Susu Segar', 60, '220-320', ['牛奶'], ['茶飲', '鮮奶'], ['Tea Latte', 'Fresh Milk'], ['Trà sữa tươi', 'Đồ uống'], ['Susu Teh', 'Minuman'], true, false, false, '中$50 / 大$60。阿薩姆紅茶搭配純鮮奶。', 'M $50 / L $60. Assam black tea with fresh milk.', 'M $50 / L $60. Trà đen Assam hòa quyện sữa tươi.', 'M $50 / L $60. Teh hitam Assam dengan susu segar.'],
  ['fl24', '綠茶拿鐵', 'Green Tea Latte', 'Trà Xanh Sữa Tươi', 'Teh Hijau Susu Segar', 60, '220-320', ['牛奶'], ['茶飲', '鮮奶'], ['Tea Latte', 'Fresh Milk'], ['Trà xanh sữa tươi', 'Đồ uống'], ['Susu Teh', 'Minuman'], true, false, false, '中$50 / 大$60。清爽茉莉綠茶與香醇鮮奶。', 'M $50 / L $60. Jasmine green tea with fresh milk.', 'M $50 / L $60. Trà xanh hoa lài sữa tươi thanh nhẹ.', 'M $50 / L $60. Teh hijau melati dengan susu segar.'],
  ['fl25', '烏龍拿鐵', 'Oolong Tea Latte', 'Trà Ô Long Sữa Tươi', 'Oolong Susu Segar', 60, '220-320', ['牛奶'], ['茶飲', '鮮奶'], ['Tea Latte', 'Oolong'], ['Ô long sữa tươi', 'Đồ uống'], ['Susu Oolong', 'Minuman'], true, false, false, '中$50 / 大$60。甘醇烏龍茶香融合鮮奶。', 'M $50 / L $60. Roasted oolong tea blended with fresh milk.', 'M $50 / L $60. Trà Ô long sữa tươi đậm vị.', 'M $50 / L $60. Teh oolong panggang dengan susu segar.'],
  ['fl26', '波霸紅茶拿鐵', 'Boba Black Tea Latte', 'Trà Đen Sữa Tươi Trân Châu Đen', 'Teh Hitam Susu Boba', 65, '330-460', ['牛奶'], ['茶飲', '鮮奶', '招牌'], ['Tea Latte', 'Boba'], ['Trà sữa tươi', 'Trân châu'], ['Susu Teh', 'Boba'], true, false, false, '中$55 / 大$65。鮮奶茶加上Q彈波霸，最受歡迎。', 'M $55 / L $65. Fresh milk black tea with chewy boba.', 'M $55 / L $65. Trà đen sữa tươi trân châu đen cực hot.', 'M $55 / L $65. Teh hitam susu segar dengan boba kenyal.'],
  ['fl27', '珍珠紅茶拿鐵', 'Pearl Black Tea Latte', 'Trà Đen Sữa Tươi Trân Châu Nhỏ', 'Teh Hitam Susu Pearl', 65, '330-460', ['牛奶'], ['茶飲', '鮮奶'], ['Tea Latte', 'Pearls'], ['Trà sữa tươi', 'Trân châu'], ['Susu Teh', 'Boba'], true, false, false, '中$55 / 大$65。紅茶拿鐵搭配滑順小珍珠。', 'M $55 / L $65. Black tea latte with small tapioca pearls.', 'M $55 / L $65. Trà đen sữa tươi kèm trân châu nhỏ.', 'M $55 / L $65. Teh hitam susu segar dengan mutiara kecil.'],
  ['fl28', '燕麥紅茶拿鐵', 'Oat Black Tea Latte', 'Trà Đen Sữa Tươi Yến Mạch', 'Teh Hitam Susu Oat', 65, '340-460', ['牛奶', '小麥麩質'], ['茶飲', '鮮奶'], ['Oat Latte', 'Drink'], ['Trà sữa yến mạch', 'Đồ uống'], ['Susu Oat', 'Minuman'], true, false, false, '中$55 / 大$65。Q軟燕麥粒與鮮奶茶，口感豐富。', 'M $55 / L $65. Fresh milk tea with chewy oat grains.', 'M $55 / L $65. Trà sữa tươi kèm hạt yến mạch dẻo ngon.', 'M $55 / L $65. Teh susu segar dengan bulir oat kenyal.'],
  ['fl29', '布丁紅茶拿鐵', 'Pudding Black Tea Latte', 'Trà Đen Sữa Tươi Pudding', 'Teh Hitam Susu Puding', 70, '350-480', ['牛奶'], ['茶飲', '鮮奶'], ['Tea Latte', 'Pudding'], ['Trà sữa tươi', 'Pudding'], ['Susu Teh', 'Puding'], true, false, false, '中$60 / 大$70。鮮奶茶加上整顆香甜布丁。', 'M $60 / L $70. Black tea latte with whole egg pudding.', 'M $60 / L $70. Trà đen sữa tươi kèm bánh pudding mềm.', 'M $60 / L $70. Teh hitam susu segar dengan puding.'],
  ['fl30', '冰淇淋紅茶拿鐵', 'Ice Cream Black Tea Latte', 'Trà Đen Sữa Tươi Kem Vani', 'Teh Hitam Susu Es Krim', 70, '360-490', ['牛奶'], ['茶飲', '鮮奶', '冰品'], ['Tea Latte', 'Ice Cream'], ['Trà sữa tươi', 'Kem'], ['Susu Teh', 'Es Krim'], true, false, false, '中$60 / 大$70。香濃鮮奶茶再加香草冰淇淋。', 'M $60 / L $70. Black tea latte topped with vanilla ice cream.', 'M $60 / L $70. Trà sữa tươi phủ kem vani mát lạnh.', 'M $60 / L $70. Teh susu segar dengan es krim vanila.'],
  ['fl31', '可可芭蕾拿鐵', 'Cocoa Ballet Latte', 'Ca Cao Sữa Tươi', 'Kakao Susu Segar', 65, '340-460', ['牛奶', '大豆'], ['飲品', '鮮奶'], ['Cocoa Latte', 'Drink'], ['Ca cao sữa', 'Đồ uống'], ['Kakao Susu', 'Minuman'], true, false, false, '中$55 / 大$65。濃郁可可搭配純鮮奶，冷熱皆宜。', 'M $55 / L $65. Rich velvety cocoa with fresh milk.', 'M $55 / L $65. Ca cao đậm đà hòa quyện sữa tươi.', 'M $55 / L $65. Kakao kental dengan susu segar.'],
  ['fl32', '阿華田拿鐵', 'Ovaltine Latte', 'Ovaltine Sữa Tươi', 'Ovaltine Susu Segar', 65, '340-460', ['牛奶', '小麥麩質'], ['飲品', '鮮奶'], ['Ovaltine', 'Fresh Milk'], ['Ovaltine sữa', 'Đồ uống'], ['Ovaltine Susu', 'Minuman'], true, false, false, '中$55 / 大$65。經典麥芽可可阿華田加鮮奶。', 'M $55 / L $65. Nostalgic malted Ovaltine with fresh milk.', 'M $55 / L $65. Ovaltine mạch nha kết hợp sữa tươi.', 'M $55 / L $65. Ovaltine malt cokelat dengan susu segar.'],
  // 找新鮮／口感 (8)
  ['fl33', '冰淇淋紅茶', 'Ice Cream Black Tea', 'Trà Đen Kem Lạnh', 'Teh Hitam Es Krim', 50, '260-380', ['牛奶'], ['茶飲', '冰品', '招牌'], ['Ice Cream Tea', 'Drink'], ['Trà kem lạnh', 'Đồ uống'], ['Teh Es Krim', 'Minuman'], true, false, false, '中$40 / 大$50。紅茶搭配香草冰淇淋，甜香療癒。', 'M $40 / L $50. Black tea topped with vanilla ice cream.', 'M $40 / L $50. Trà đen kết hợp kem vani mát lạnh.', 'M $40 / L $50. Teh hitam dengan es krim vanila lembut.'],
  ['fl34', '檸檬汁', 'Fresh Lemon Juice', 'Nước Chanh Tươi', 'Jus Lemon Segar', 55, '120-200', [], ['飲料', '果汁'], ['Lemon', 'Juice'], ['Nước chanh', 'Đồ uống'], ['Jus Lemon', 'Minuman'], true, false, false, '中$45 / 大$55。現榨檸檬酸爽開胃。', 'M $45 / L $55. Freshly squeezed tangy lemon juice.', 'M $45 / L $55. Nước chanh tươi vắt chua mát.', 'M $45 / L $55. Perasan lemon segar asam manis.'],
  ['fl35', '金桔檸檬', 'Kumquat Lemon Juice', 'Nước Tắc Chanh', 'Jeruk Kalamansi Lemon', 55, '130-210', [], ['飲料', '果汁'], ['Citrus', 'Juice'], ['Tắc chanh', 'Đồ uống'], ['Jeruk Lemon', 'Minuman'], true, false, false, '中$45 / 大$55。金桔清香與檸檬酸甜完美調和。', 'M $45 / L $55. Zesty kumquat and fresh lemon blend.', 'M $45 / L $55. Nước tắc và chanh tươi thanh mát.', 'M $45 / L $55. Perpaduan jeruk kalamansi dan lemon.'],
  ['fl36', '檸檬養樂多', 'Lemon Yakult', 'Chanh Tươi Yakult', 'Lemon Yakult', 65, '210-300', ['牛奶'], ['飲料', '多多', '果汁'], ['Lemon', 'Yakult'], ['Chanh Yakult', 'Đồ uống'], ['Lemon Yakult', 'Minuman'], true, false, false, '中$55 / 大$65。雙倍酸甜、超解膩的檸檬多多。', 'M $55 / L $65. Refreshing blend of fresh lemon and Yakult.', 'M $55 / L $65. Chanh tươi kết hợp Yakult chua ngọt.', 'M $55 / L $65. Campuran segar lemon dan Yakult.'],
  ['fl37', '葡萄柚綠', 'Grapefruit Green Tea', 'Trà Xanh Bưởi Hồng', 'Teh Hijau Grapefruit', 55, '130-220', [], ['茶飲', '果汁'], ['Grapefruit', 'Green Tea'], ['Trà bưởi', 'Đồ uống'], ['Teh Grapefruit', 'Minuman'], true, false, false, '中$45 / 大$55。酸甜葡萄柚果香融合茉莉綠茶。', 'M $45 / L $55. Refreshing pink grapefruit green tea.', 'M $45 / L $55. Trà xanh bưởi hồng chua ngọt giải nhiệt.', 'M $45 / L $55. Teh hijau grapefruit segar.'],
  ['fl38', '柚子茶', 'Honey Citron Tea', 'Trà Thanh Yên Mật Ong', 'Teh Yuzu Madu', 55, '160-240', [], ['茶飲', '特飲'], ['Yuzu Tea', 'Drink'], ['Trà thanh yên', 'Đồ uống'], ['Teh Yuzu', 'Minuman'], true, false, false, '中$45 / 大$55。香甜柚子果醬沖泡，冷熱皆宜。', 'M $45 / L $55. Sweet aromatic honey citron tea.', 'M $45 / L $55. Trà thanh yên mật ong thơm dịu.', 'M $45 / L $55. Teh madu yuzu harum, enak panas atau dingin.'],
  ['fl39', '阿華田', 'Classic Ovaltine', 'Ovaltine Truyền Thống', 'Ovaltine Klasik', 55, '300-420', ['牛奶', '小麥麩質'], ['飲品', '特飲'], ['Ovaltine', 'Drink'], ['Ovaltine', 'Đồ uống'], ['Ovaltine', 'Minuman'], true, false, false, '中$45 / 大$55。香濃麥芽巧克力風味。', 'M $45 / L $55. Rich malted chocolate Ovaltine drink.', 'M $45 / L $55. Thức uống sô cô la mạch nha đậm đà.', 'M $45 / L $55. Minuman malt cokelat Ovaltine klasik.'],
  ['fl40', '可可芭蕾', 'Classic Cocoa Ballet', 'Ca Cao Đậm Đặc', 'Kakao Klasik', 55, '310-430', ['牛奶', '大豆'], ['飲品', '特飲'], ['Cocoa', 'Drink'], ['Ca cao', 'Đồ uống'], ['Kakao', 'Minuman'], true, false, false, '中$45 / 大$55。香醇絲滑經典可可飲。', 'M $45 / L $55. Smooth, rich signature cocoa drink.', 'M $45 / L $55. Ca cao mịn màng thơm ngon.', 'M $45 / L $55. Minuman kakao lembut dan kaya rasa.']
]);

// 牛媽媽專業飲料茶坊（140 道完整品項）
const buildCowMamaItems = () => {
  const buildGroup = (prefix, list, defaults) =>
    list.map(([name_zh, name_en, name_vi, name_id, price, extraAllergens = []], idx) => [
      `${prefix}${idx + 1}`,
      name_zh, name_en, name_vi, name_id,
      price, defaults.cal,
      Array.from(new Set([...defaults.allergens, ...extraAllergens])),
      defaults.tags_zh, defaults.tags_en, defaults.tags_vi, defaults.tags_id,
      true, defaults.low_carb, defaults.high_protein,
      `${name_zh}，${defaults.desc_zh}`,
      `${name_en}. ${defaults.desc_en}`,
      `${name_vi}. ${defaults.desc_vi}`,
      `${name_id}. ${defaults.desc_id}`
    ]);

  const fruitMilks = buildGroup('cm_fm', [
    ['木瓜牛奶', 'Papaya Milk', 'Sữa Đu Đủ Tươi', 'Susu Pepaya Segar', 65],
    ['香蕉牛奶', 'Banana Milk', 'Sữa Chuối Tươi', 'Susu Pisang Segar', 60],
    ['蘋果牛奶', 'Apple Milk', 'Sữa Táo Tươi', 'Susu Apel Segar', 60],
    ['紅豆牛奶', 'Red Bean Milk', 'Sữa Đậu Đỏ', 'Susu Kacang Merah', 60],
    ['綠豆牛奶', 'Mung Bean Milk', 'Sữa Đậu Xanh', 'Susu Kacang Hijau', 60],
    ['芋頭牛奶', 'Taro Milk', 'Sữa Khoai Môn', 'Susu Talas', 65],
    ['地瓜牛奶', 'Sweet Potato Milk', 'Sữa Khoai Lang', 'Susu Ubi Manis', 60],
    ['酪梨牛奶', 'Avocado Milk', 'Sữa Bơ Tươi', 'Susu Alpukat Segar', 75],
    ['酪梨布丁牛奶', 'Avocado Pudding Milk', 'Sữa Bơ Pudding', 'Susu Alpukat Puding', 85],
    ['草莓牛奶', 'Strawberry Milk', 'Sữa Dâu Tây', 'Susu Stroberi', 70],
    ['芒果牛奶', 'Mango Milk', 'Sữa Xoài Tươi', 'Susu Mangga Segar', 70],
    ['奇異果牛奶', 'Kiwi Milk', 'Sữa Kiwi', 'Susu Kiwi', 70],
    ['火龍果牛奶', 'Dragon Fruit Milk', 'Sữa Thanh Long', 'Susu Buah Naga', 65],
    ['芭樂牛奶', 'Guava Milk', 'Sữa Ổi Tươi', 'Susu Jambu Biji', 60],
    ['西瓜牛奶', 'Watermelon Milk', 'Sữa Dưa Hấu', 'Susu Semangka', 55],
    ['哈密瓜牛奶', 'Cantaloupe Milk', 'Sữa Dưa Lưới', 'Susu Melon', 65],
    ['鳳梨牛奶', 'Pineapple Milk', 'Sữa Dứa Tươi', 'Susu Nanas', 60],
    ['葡萄牛奶', 'Grape Milk', 'Sữa Nho Tươi', 'Susu Anggur', 65],
    ['黑芝麻牛奶', 'Black Sesame Milk', 'Sữa Mè Đen', 'Susu Wijen Hitam', 60, ['芝麻']],
    ['杏仁牛奶', 'Almond Milk Drink', 'Sữa Hạnh Nhân', 'Susu Almond', 60, ['堅果']]
  ], {
    cal: '260-380', allergens: ['牛奶'],
    tags_zh: ['飲料', '牛奶'], tags_en: ['Fruit Milk', 'Drink'], tags_vi: ['Sữa trái cây', 'Đồ uống'], tags_id: ['Susu Buah', 'Minuman'],
    low_carb: false, high_protein: false,
    desc_zh: '牛媽媽招牌現打香濃鮮果牛奶。', desc_en: 'Freshly blended Cow Mama signature milk drink.',
    desc_vi: 'Thức uống sữa xay tươi đặc trưng của Cow Mama.', desc_id: 'Minuman susu buah segar diblender khas Cow Mama.'
  });

  const freshMilkLattes = buildGroup('cm_lt', [
    ['鮮奶紅茶', 'Fresh Milk Black Tea', 'Trà Đen Sữa Tươi', 'Teh Hitam Susu Segar', 55],
    ['鮮奶綠茶', 'Fresh Milk Green Tea', 'Trà Xanh Sữa Tươi', 'Teh Hijau Susu Segar', 55],
    ['鮮奶青茶', 'Fresh Milk Four Seasons Tea', 'Trà Xuân Sữa Tươi', 'Teh Oolong Susu Segar', 55],
    ['鮮奶烏龍', 'Fresh Milk Oolong Tea', 'Trà Ô Long Sữa Tươi', 'Oolong Susu Segar', 55],
    ['鮮奶冬瓜', 'Winter Melon Fresh Milk', 'Bí Đao Sữa Tươi', 'Kundur Susu Segar', 55],
    ['波霸鮮奶紅茶', 'Boba Fresh Milk Black Tea', 'Trà Đen Sữa Tươi Trân Châu Đen', 'Teh Susu Boba', 60],
    ['珍珠鮮奶紅茶', 'Pearl Fresh Milk Black Tea', 'Trà Đen Sữa Tươi Trân Châu Nhỏ', 'Teh Susu Pearl', 60],
    ['布丁鮮奶紅茶', 'Pudding Fresh Milk Black Tea', 'Trà Đen Sữa Tươi Pudding', 'Teh Susu Puding', 65],
    ['仙草鮮奶紅茶', 'Grass Jelly Fresh Milk Tea', 'Trà Sữa Tươi Sương Sáo', 'Teh Susu Cincau', 60],
    ['紅豆鮮奶紅茶', 'Red Bean Fresh Milk Tea', 'Trà Sữa Tươi Đậu Đỏ', 'Teh Susu Kacang Merah', 65],
    ['芋頭鮮奶', 'Taro Fresh Milk', 'Sữa Tươi Khoai Môn', 'Susu Segar Talas', 65],
    ['黑糖珍珠鮮奶', 'Brown Sugar Pearl Fresh Milk', 'Sữa Tươi Trân Châu Đường Đen', 'Susu Segar Gula Aren Pearl', 65],
    ['黑糖波霸鮮奶', 'Brown Sugar Boba Fresh Milk', 'Sữa Tươi Trân Châu Đen Đường Đen', 'Susu Segar Gula Aren Boba', 65],
    ['抹茶拿鐵', 'Matcha Latte', 'Matcha Sữa Tươi', 'Matcha Latte', 65],
    ['抹茶紅豆拿鐵', 'Matcha Red Bean Latte', 'Matcha Đậu Đỏ Sữa Tươi', 'Matcha Kacang Merah Latte', 70],
    ['巧克力鮮奶', 'Chocolate Fresh Milk', 'Sô Cô La Sữa Tươi', 'Cokelat Susu Segar', 60, ['大豆']],
    ['阿華田鮮奶', 'Ovaltine Fresh Milk', 'Ovaltine Sữa Tươi', 'Ovaltine Susu Segar', 60, ['小麥麩質']],
    ['可可鮮奶', 'Rich Cocoa Fresh Milk', 'Ca Cao Sữa Tươi', 'Kakao Susu Segar', 60, ['大豆']],
    ['咖啡鮮奶', 'Coffee Fresh Milk', 'Cà Phê Sữa Tươi', 'Kopi Susu Segar', 60],
    ['焦糖鮮奶紅茶', 'Caramel Fresh Milk Tea', 'Trà Đen Sữa Tươi Caramel', 'Teh Susu Karamel', 60]
  ], {
    cal: '220-360', allergens: ['牛奶'],
    tags_zh: ['茶飲', '鮮奶'], tags_en: ['Fresh Milk', 'Latte'], tags_vi: ['Sữa tươi', 'Đồ uống'], tags_id: ['Susu Segar', 'Minuman'],
    low_carb: false, high_protein: false,
    desc_zh: '嚴選鮮奶調和，香醇順口不甜膩。', desc_en: 'Smoothly crafted with pure fresh milk.',
    desc_vi: 'Pha chế cùng sữa tươi nguyên chất thơm mịn.', desc_id: 'Diracik dengan susu segar murni yang lembut.'
  });

  const pureTeas = buildGroup('cm_pt', [
    ['招牌紅茶', 'Signature Black Tea', 'Trà Đen Đặc Trưng', 'Teh Hitam Andalan', 30],
    ['茉莉綠茶', 'Jasmine Green Tea', 'Trà Xanh Hoa Lài', 'Teh Hijau Melati', 30],
    ['四季青茶', 'Four Seasons Tea', 'Trà Xuân Bốn Mùa', 'Teh Four Seasons', 30],
    ['高山烏龍', 'High Mountain Oolong', 'Trà Ô Long Núi Cao', 'Teh Oolong Pegunungan', 30],
    ['麥香紅茶', 'Barley Black Tea', 'Trà Đen Lúa Mạch', 'Teh Hitam Jelai', 30, ['小麥麩質']],
    ['決明子麥茶', 'Cassia Barley Tea', 'Trà Lúa Mạch Thảo Quyết Minh', 'Teh Jelai Tradisional', 30, ['小麥麩質']],
    ['普洱菊花茶', 'Pu-erh Chrysanthemum Tea', 'Trà Phổ Nhĩ Hoa Cúc', 'Teh Puerh Krisan', 35],
    ['蜜香紅茶', 'Honey-Scented Black Tea', 'Trà Đen Hương Mật', 'Teh Hitam Aroma Madu', 35],
    ['蜂蜜綠茶', 'Honey Green Tea', 'Trà Xanh Mật Ong', 'Teh Hijau Madu', 45],
    ['蜂蜜青茶', 'Honey Oolong Tea', 'Trà Xuân Mật Ong', 'Teh Oolong Madu', 45],
    ['蜂蜜烏龍', 'Honey Roasted Oolong', 'Trà Ô Long Mật Ong', 'Oolong Madu', 45],
    ['梅子綠茶', 'Plum Green Tea', 'Trà Xanh Xí Muội', 'Teh Hijau Plum', 40],
    ['梅子紅茶', 'Plum Black Tea', 'Trà Đen Xí Muội', 'Teh Hitam Plum', 40],
    ['梅子青茶', 'Plum Four Seasons Tea', 'Trà Xuân Xí Muội', 'Teh Oolong Plum', 40],
    ['薄荷綠茶', 'Mint Green Tea', 'Trà Xanh Bạc Hà', 'Teh Hijau Mint', 40],
    ['桂花烏龍', 'Osmanthus Oolong Tea', 'Trà Ô Long Hoa Quế', 'Teh Oolong Osmanthus', 40]
  ], {
    cal: '0-90', allergens: [],
    tags_zh: ['茶飲', '原茶'], tags_en: ['Pure Tea', 'Drink'], tags_vi: ['Trà nguyên chất', 'Đồ uống'], tags_id: ['Teh Murni', 'Minuman'],
    low_carb: true, high_protein: false,
    desc_zh: '清爽解膩原葉現泡好茶，甜度冰塊可調。', desc_en: 'Refreshing freshly brewed tea with customizable ice and sugar.',
    desc_vi: 'Trà pha tươi thanh mát, tùy chỉnh độ đường và đá.', desc_id: 'Teh seduh segar dengan pilihan gula dan es.'
  });

  const milkTeas = buildGroup('cm_mt', [
    ['招牌奶茶', 'Signature Milk Tea', 'Trà Sữa Đặc Trưng', 'Milk Tea Andalan', 45],
    ['茉莉奶綠', 'Jasmine Milk Green Tea', 'Trà Sữa Xanh Hoa Lài', 'Milk Green Tea', 45],
    ['四季奶青', 'Four Seasons Milk Tea', 'Trà Sữa Bốn Mùa', 'Four Seasons Milk Tea', 45],
    ['烏龍奶茶', 'Oolong Milk Tea', 'Trà Sữa Ô Long', 'Oolong Milk Tea', 45],
    ['珍珠奶茶', 'Pearl Milk Tea', 'Trà Sữa Trân Châu Nhỏ', 'Pearl Milk Tea', 50],
    ['波霸奶茶', 'Boba Milk Tea', 'Trà Sữa Trân Châu Đen', 'Boba Milk Tea', 50],
    ['雙Q奶茶', 'Double Chewy Milk Tea', 'Trà Sữa Hai Loại Topping', 'Milk Tea Double Q', 55],
    ['椰果奶茶', 'Coconut Jelly Milk Tea', 'Trà Sữa Thạch Dừa', 'Milk Tea Nata de Coco', 50],
    ['布丁奶茶', 'Pudding Milk Tea', 'Trà Sữa Pudding', 'Milk Tea Puding', 55],
    ['仙草凍奶茶', 'Grass Jelly Milk Tea', 'Trà Sữa Sương Sáo', 'Milk Tea Cincau', 50],
    ['愛玉奶茶', 'Aiyu Jelly Milk Tea', 'Trà Sữa Thạch Aiyu', 'Milk Tea Jeli Aiyu', 50],
    ['寒天奶茶', 'Agar Jelly Milk Tea', 'Trà Sữa Thạch Agar', 'Milk Tea Agar', 55],
    ['蘆薈奶茶', 'Aloe Vera Milk Tea', 'Trà Sữa Nha Đam', 'Milk Tea Lidah Buaya', 55],
    ['紅豆奶茶', 'Red Bean Milk Tea', 'Trà Sữa Đậu Đỏ', 'Milk Tea Kacang Merah', 55],
    ['綠豆奶茶', 'Mung Bean Milk Tea', 'Trà Sữa Đậu Xanh', 'Milk Tea Kacang Hijau', 55],
    ['芋頭奶茶', 'Taro Milk Tea', 'Trà Sữa Khoai Môn', 'Taro Milk Tea', 55],
    ['三寶奶茶', 'Tri-Topping Milk Tea', 'Trà Sữa Tam Bảo', 'Milk Tea Tiga Topping', 60],
    ['焦糖奶茶', 'Caramel Milk Tea', 'Trà Sữa Caramel', 'Caramel Milk Tea', 50],
    ['黑糖奶茶', 'Brown Sugar Milk Tea', 'Trà Sữa Đường Đen', 'Brown Sugar Milk Tea', 50],
    ['蜂蜜奶茶', 'Honey Milk Tea', 'Trà Sữa Mật Ong', 'Honey Milk Tea', 55],
    ['榛果奶茶', 'Hazelnut Milk Tea', 'Trà Sữa Hạt Phỉ', 'Hazelnut Milk Tea', 55, ['堅果']],
    ['咖啡奶茶', 'Coffee Milk Tea', 'Trà Sữa Cà Phê', 'Coffee Milk Tea', 55],
    ['阿華田奶茶', 'Ovaltine Milk Tea', 'Trà Sữa Ovaltine', 'Ovaltine Milk Tea', 55, ['小麥麩質']],
    ['胚芽奶茶', 'Wheat Germ Milk Tea', 'Trà Sữa Mầm Lúa Mì', 'Milk Tea Gandum', 55, ['小麥麩質']]
  ], {
    cal: '320-480', allergens: ['牛奶'],
    tags_zh: ['茶飲', '奶茶'], tags_en: ['Milk Tea', 'Drink'], tags_vi: ['Trà sữa', 'Đồ uống'], tags_id: ['Milk Tea', 'Minuman'],
    low_carb: false, high_protein: false,
    desc_zh: '茶香與奶香比例恰到好處的經典奶茶。', desc_en: 'Balanced creamy Taiwanese milk tea.',
    desc_vi: 'Trà sữa Đài Loan béo thơm cân bằng.', desc_id: 'Milk tea Taiwan creamy dengan takaran pas.'
  });

  const fruitTeas = buildGroup('cm_ft', [
    ['金桔檸檬', 'Kumquat Lemon Drink', 'Nước Tắc Chanh', 'Jeruk Kalamansi Lemon', 50],
    ['檸檬紅茶', 'Lemon Black Tea', 'Trà Đen Chanh Tươi', 'Teh Hitam Lemon', 45],
    ['檸檬綠茶', 'Lemon Green Tea', 'Trà Xanh Chanh Tươi', 'Teh Hijau Lemon', 45],
    ['檸檬青茶', 'Lemon Four Seasons Tea', 'Trà Xuân Chanh Tươi', 'Teh Oolong Lemon', 45],
    ['檸檬愛玉', 'Lemon Aiyu Jelly', 'Chanh Thạch Aiyu', 'Lemon Jeli Aiyu', 50],
    ['檸檬山粉圓', 'Lemon Basil Seed Drink', 'Chanh Hạt É', 'Lemon Selasih', 50],
    ['蜂蜜檸檬', 'Honey Lemon Juice', 'Chanh Mật Ong', 'Lemon Madu', 55],
    ['鮮柚綠茶', 'Fresh Grapefruit Green Tea', 'Trà Xanh Bưởi Hồng', 'Teh Hijau Grapefruit', 55],
    ['葡萄柚紅茶', 'Grapefruit Black Tea', 'Trà Đen Bưởi Hồng', 'Teh Hitam Grapefruit', 55],
    ['葡萄柚青茶', 'Grapefruit Oolong Tea', 'Trà Xuân Bưởi Hồng', 'Teh Oolong Grapefruit', 55],
    ['鮮橙綠茶', 'Fresh Orange Green Tea', 'Trà Xanh Cam Tươi', 'Teh Hijau Jeruk Segar', 55],
    ['柳橙百香綠', 'Orange Passionfruit Green Tea', 'Trà Xanh Cam Chanh Dây', 'Teh Jeruk Markisa', 55],
    ['百香綠茶', 'Passionfruit Green Tea', 'Trà Xanh Chanh Dây', 'Teh Hijau Markisa', 45],
    ['百香雙響炮', 'Passionfruit Boba & Coconut Tea', 'Trà Chanh Dây Trân Châu Thạch Dừa', 'Teh Markisa Boba Nata', 55],
    ['芭樂檸檬', 'Guava Lemon Juice', 'Nước Ổi Chanh Tươi', 'Jus Jambu Lemon', 55],
    ['芭樂梅子綠', 'Guava Plum Green Tea', 'Trà Xanh Ổi Xí Muội', 'Teh Hijau Jambu Plum', 55],
    ['鳳梨冰茶', 'Pineapple Iced Tea', 'Trà Dứa Lạnh', 'Es Teh Nanas', 50],
    ['鳳梨青茶', 'Pineapple Four Seasons Tea', 'Trà Xuân Dứa Tươi', 'Teh Oolong Nanas', 50],
    ['芒果綠茶', 'Mango Green Tea', 'Trà Xanh Xoài', 'Teh Hijau Mangga', 55],
    ['芒果青茶', 'Mango Oolong Tea', 'Trà Xuân Xoài', 'Teh Oolong Mangga', 55],
    ['綜合水果茶', 'Assorted Fresh Fruit Tea', 'Trà Trái Cây Tổng Hợp', 'Teh Buah Segar Komplit', 60],
    ['蘋果醋冰茶', 'Apple Cider Vinegar Iced Tea', 'Trà Giấm Táo Lạnh', 'Es Teh Cuka Apel', 50]
  ], {
    cal: '120-230', allergens: [],
    tags_zh: ['飲料', '果汁', '茶飲'], tags_en: ['Fruit Tea', 'Refreshing'], tags_vi: ['Trà trái cây', 'Giải nhiệt'], tags_id: ['Teh Buah', 'Segar'],
    low_carb: false, high_protein: false,
    desc_zh: '酸甜清爽的現調鮮果茶飲，消暑解膩。', desc_en: 'Zesty, refreshing fruit-infused drink.',
    desc_vi: 'Thức uống trái cây chua ngọt giải khát.', desc_id: 'Minuman buah asam manis yang menyegarkan.'
  });

  const traditionalDrinks = buildGroup('cm_tr', [
    ['古早味冬瓜茶', 'Traditional Winter Melon Tea', 'Trà Bí Đao Truyền Thống', 'Teh Kundur Klasik', 35],
    ['冬瓜檸檬', 'Winter Melon Lemon Tea', 'Trà Bí Đao Chanh', 'Teh Kundur Lemon', 45],
    ['冬瓜青茶', 'Winter Melon Four Seasons Tea', 'Trà Bí Đao Ô Long', 'Teh Kundur Oolong', 40],
    ['冬瓜紅茶', 'Winter Melon Black Tea', 'Trà Đen Bí Đao', 'Teh Hitam Kundur', 40],
    ['冬瓜綠茶', 'Winter Melon Green Tea', 'Trà Xanh Bí Đao', 'Teh Hijau Kundur', 40],
    ['冬瓜鮮奶', 'Winter Melon Fresh Milk', 'Bí Đao Sữa Tươi', 'Kundur Susu Segar', 55, ['牛奶']],
    ['冬瓜愛玉', 'Winter Melon Aiyu Jelly', 'Bí Đao Thạch Aiyu', 'Kundur Jeli Aiyu', 45],
    ['冬瓜山粉圓', 'Winter Melon Basil Seed', 'Bí Đao Hạt É', 'Kundur Selasih', 45],
    ['冬瓜仙草', 'Winter Melon Grass Jelly', 'Bí Đao Sương Sáo', 'Kundur Cincau', 45],
    ['仙草甘茶', 'Herbal Grass Jelly Tea', 'Trà Sương Sáo Thảo Mộc', 'Teh Cincau Herbal', 35],
    ['仙草蜜', 'Honey Grass Jelly Drink', 'Sương Sáo Mật Ong', 'Cincau Madu', 45],
    ['蜂蜜愛玉', 'Honey Aiyu Jelly', 'Thạch Aiyu Mật Ong', 'Jeli Aiyu Madu', 50],
    ['山粉圓愛玉', 'Basil Seed & Aiyu Jelly', 'Thạch Aiyu Hạt É', 'Selasih & Jeli Aiyu', 50],
    ['蘆薈蜂蜜', 'Honey Aloe Vera Drink', 'Nha Đam Mật Ong', 'Lidah Buaya Madu', 50]
  ], {
    cal: '110-210', allergens: [],
    tags_zh: ['茶飲', '冬瓜', '愛玉'], tags_en: ['Traditional', 'Drink'], tags_vi: ['Truyền thống', 'Đồ uống'], tags_id: ['Tradisional', 'Minuman'],
    low_carb: false, high_protein: false,
    desc_zh: '古早味手工熬煮，清涼退火。', desc_en: 'Classic cooling Taiwanese traditional beverage.',
    desc_vi: 'Thức uống truyền thống Đài Loan thanh nhiệt.', desc_id: 'Minuman tradisional Taiwan penyegar dahaga.'
  });

  const yakultAndSmoothies = buildGroup('cm_sm', [
    ['養樂多綠茶', 'Yakult Green Tea', 'Trà Xanh Yakult', 'Teh Hijau Yakult', 50, ['牛奶']],
    ['養樂多紅茶', 'Yakult Black Tea', 'Trà Đen Yakult', 'Teh Hitam Yakult', 50, ['牛奶']],
    ['檸檬養樂多', 'Lemon Yakult', 'Chanh Tươi Yakult', 'Lemon Yakult', 55, ['牛奶']],
    ['百香養樂多', 'Passionfruit Yakult', 'Chanh Dây Yakult', 'Markisa Yakult', 55, ['牛奶']],
    ['葡萄柚養樂多', 'Grapefruit Yakult', 'Bưởi Hồng Yakult', 'Grapefruit Yakult', 60, ['牛奶']],
    ['綠豆沙', 'Mung Bean Smoothie', 'Đậu Xanh Đá Xay', 'Smoothie Kacang Hijau', 50],
    ['綠豆沙牛奶', 'Mung Bean Smoothie Milk', 'Sữa Đậu Xanh Đá Xay', 'Smoothie Kacang Hijau Susu', 65, ['牛奶']],
    ['紅豆沙牛奶', 'Red Bean Smoothie Milk', 'Sữa Đậu Đỏ Đá Xay', 'Smoothie Kacang Merah Susu', 65, ['牛奶']],
    ['芋頭冰沙', 'Taro Smoothie', 'Khoai Môn Đá Xay', 'Smoothie Talas', 65, ['牛奶']],
    ['芒果冰沙', 'Mango Smoothie', 'Xoài Đá Xay', 'Smoothie Mangga', 65],
    ['檸檬冰沙', 'Lemon Slush Smoothie', 'Chanh Đá Xay', 'Smoothie Lemon', 55],
    ['鳳梨冰沙', 'Pineapple Smoothie', 'Dứa Đá Xay', 'Smoothie Nanas', 55],
    ['情人果冰沙', 'Green Mango Smoothie', 'Xoài Non Đá Xay', 'Smoothie Mangga Muda', 60],
    ['巧克力冰沙', 'Chocolate Smoothie', 'Sô Cô La Đá Xay', 'Smoothie Cokelat', 65, ['牛奶', '大豆']]
  ], {
    cal: '220-420', allergens: [],
    tags_zh: ['飲料', '冰沙', '多多'], tags_en: ['Smoothie', 'Yakult'], tags_vi: ['Đá xay', 'Yakult'], tags_id: ['Smoothie', 'Yakult'],
    low_carb: false, high_protein: false,
    desc_zh: '綿密沁涼冰沙或酸甜養樂多特調。', desc_en: 'Icy smooth slush or tangy Yakult specialty.',
    desc_vi: 'Đá xay mịn mát lạnh hoặc Yakult chua ngọt.', desc_id: 'Smoothie lembut dingin atau minuman Yakult segar.'
  });

  const warmWinterDrinks = buildGroup('cm_ht', [
    ['黑糖薑母茶', 'Brown Sugar Ginger Tea', 'Trà Gừng Đường Đen', 'Teh Jahe Gula Aren', 50],
    ['桂圓紅棗茶', 'Longan Red Date Tea', 'Trà Long Nhãn Táo Đỏ', 'Teh Lengkeng Kurma Merah', 55],
    ['桂圓紅棗鮮奶', 'Longan Red Date Fresh Milk', 'Long Nhãn Táo Đỏ Sữa Tươi', 'Lengkeng Kurma Susu Segar', 65, ['牛奶']],
    ['熱可可牛奶', 'Hot Cocoa Milk', 'Ca Cao Sữa Nóng', 'Kakao Susu Panas', 60, ['牛奶', '大豆']],
    ['熱阿華田', 'Hot Ovaltine', 'Ovaltine Nóng', 'Ovaltine Panas', 55, ['牛奶', '小麥麩質']],
    ['熱抹茶拿鐵', 'Hot Matcha Latte', 'Matcha Sữa Nóng', 'Matcha Latte Panas', 65, ['牛奶']],
    ['熱燒仙草', 'Hot Grass Jelly Dessert', 'Sương Sáo Nóng', 'Cincau Panas', 55, ['花生']],
    ['熱黑糖珍珠鮮奶', 'Hot Brown Sugar Pearl Milk', 'Sữa Tươi Trân Châu Đường Đen Nóng', 'Susu Gula Aren Boba Panas', 65, ['牛奶']],
    ['熱紅豆紫米鮮奶', 'Hot Red Bean Purple Rice Milk', 'Sữa Đậu Đỏ Nếp Cẩm Nóng', 'Susu Kacang Merah Ketan Hitam', 70, ['牛奶']],
    ['熱柚子茶', 'Hot Honey Citron Tea', 'Trà Thanh Yên Nóng', 'Teh Yuzu Madu Panas', 55]
  ], {
    cal: '180-360', allergens: [],
    tags_zh: ['茶飲', '熱飲', '冬季'], tags_en: ['Hot Drink', 'Winter'], tags_vi: ['Đồ uống nóng', 'Mùa đông'], tags_id: ['Minuman Hangat', 'Musim Dingin'],
    low_carb: false, high_protein: false,
    desc_zh: '天冷必喝！暖胃溫潤的熱飲系列。', desc_en: 'Comforting warm drink for chilly days.',
    desc_vi: 'Thức uống ấm áp tuyệt vời cho ngày se lạnh.', desc_id: 'Minuman hangat yang menenangkan saat cuaca dingin.'
  });

  return mapCompactMenuRows('r_cow_mama', [
    ...fruitMilks,
    ...freshMilkLattes,
    ...pureTeas,
    ...milkTeas,
    ...fruitTeas,
    ...traditionalDrinks,
    ...yakultAndSmoothies,
    ...warmWinterDrinks
  ]);
};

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
