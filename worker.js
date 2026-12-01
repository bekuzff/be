// ================= ASOSIY SOZLAMALAR =================
// Faqat Cloudflare'dagi shaxsiy Edit code oynasida quyidagi matnni token bilan almashtiring.
// GitHub'da haqiqiy tokenni saqlamang.
const BOT_TOKEN = "BOT_TOKENNI_SHU_YERGA_QOYING";

function masterToken(env) {
  const token = (env.MASTER_TOKEN || BOT_TOKEN).trim();
  return /^\d+:[A-Za-z0-9_-]+$/.test(token) ? token : "";
}
const ADMIN_ID = 8372285180;
// =====================================================

const LANGS = {
  uz: {
    name: "🇺🇿 O'zbekcha",
    choose_lang: "🌐 <b>Tilni tanlang / Выберите язык / Choose language:</b>",
    welcome:
      "👑 <b>BEKUZ PRIME ULTIMATE — Professional Bot Konstruktor & Cloud Hosting</b>\n\n" +
      "Dasturlash bilimisiz, 1 daqiqada o'z biznesingiz uchun mukammal Telegram bot yarating va 24/7 bulutli hostingda ishlating!\n\n" +
      "✨ <b>PRIME Imkoniyatlar:</b>\n" +
      "• <b>101 ta</b> mukammallashtirilgan professional biznes shablonlar\n" +
      "• <b>1 kunlik</b> va <b>30 kunlik</b> tariflar (PLUS • PRO • ULTRA PROMAX)\n" +
      "• Tezkor SQL ma'lumotlar bazasi va 24/7 uzluksiz hosting\n" +
      "• Har bir bot ichida to'liq <code>/admin</code> CRM boshqaruv paneli\n\n" +
      "👇 Boshlash uchun <b>«➕ Yangi bot ulash»</b> tugmasini bosing!",
    btn_add: "➕ Yangi bot ulash",
    btn_my: "🤖 Mening botlarim",
    btn_tpl: "🧩 Shablonlar (101 xil)",
    btn_tariffs: "💎 Tariflar (1 / 30 kun)",
    btn_prof: "👤 Profil & Hamkorlik",
    btn_stat: "📊 Statistika",
    btn_guide: "📖 Qo'llanma",
    btn_help: "📞 Yordam",
    btn_lang: "🌐 Tilni o'zgartirish",
    btn_admin: "👑 PRIME Super Admin",
    maint_msg: "🛠 <b>Platformada texnik yangilanish ishlari olib borilmoqda.</b>\nTez orada yana ishga tushamiz!",
    send_token: "🤖 @BotFather dan olgan bot <b>Token</b>ingizni yuboring — 3 soniyada bulutli hostingga ulaymiz:",
    invalid_token: "❌ <b>Token yaroqsiz!</b> @BotFather bergan tokenni to'liq nusxalab qayta yuboring:",
    bot_connected:
      "🎉 <b>Tabriklaymiz! @{username} bulutli hostingga muvaffaqiyatli ulandi!</b>\n\n" +
      "Endi <b>«🤖 Mening botlarim»</b> bo'limiga kirib 101 ta shablondan birini tanlang va o'z botingizda <code>/admin</code> buyrug'ini bosing!",
    need_slot_pay:
      "🔌 <b>Yangi bot ulash uchun bir martalik faollashtirish to'lovi</b>\n\n" +
      "🤖 Botingizni 24/7 bulutli hostingga ulash va SQL bazaga biriktirish uchun bir martalik to'lov talab etiladi:\n" +
      "💰 <b>To'lov summasi:</b> {fee}\n" +
      "💳 <b>To'lov kartasi:</b> <code>{card}</code>\n\n" +
      "📸 To'lovni amalga oshirib, <b>chek rasmini</b> shu yerga yuboring — admin tasdiqlashi bilan bot ulash ochiladi!",
    slot_approved:
      "🎉 <b>Tabriklaymiz! Bot ulash to'lovingiz tasdiqlandi!</b>\n\n" +
      "✅ Sizga <b>+1 ta yangi bot ulash huquqi</b> berildi. Endi «➕ Yangi bot ulash» tugmasini bosib tokeningizni yuboring!",
    limit_hit:
      "🚀 <b>Siz joriy tarif limitiga yetdingiz ({count}/{limit} ta bot)!</b>\n\n" +
      "Ko'proq botlarni ishga tushirish uchun 1 kunlik yoki 30 kunlik yuqori tarifga o'ting:",
    see_tariffs: "💎 Tariflarni ko'rish",
    no_bots: "📭 Sizda hali ulangan botlar yo'q. «➕ Yangi bot ulash» tugmasini bosing!",
    your_bots: "📋 <b>Sizning botlaringiz:</b>\nSozlash va shablon tanlash uchun botni tanlang:",
    send_receipt:
      "✨ <b>Ajoyib tanlov! {label} ({days} kunlik)</b>\n\n" +
      "🚀 <b>Imkoniyatlar:</b> {perk}\n" +
      "🤖 <b>Botlar limiti:</b> {limit} tagacha mustaqil bot\n" +
      "💰 <b>To'lov summasi:</b> {price}\n" +
      "💳 <b>To'lov kartasi:</b> <code>{card}</code>\n\n" +
      "📸 To'lovni amalga oshirib, <b>chek rasmini</b> shu yerga yuboring — admin tasdiqlashi bilan darhol faollashadi!",
    receipt_sent:
      "✅ <b>Chekingiz qabul qilindi va adminga yuborildi!</b>\nTasdiqlanishi bilan sizga xabar keladi va yangi imkoniyatlar avtomatik ochiladi.",
    plan_approved:
      "🎉 <b>Tabriklaymiz! To'lovingiz tasdiqlandi!</b>\n\n" +
      "Sizga <b>{days} kunlik {label}</b> tarifi faollashtirildi.\n" +
      "✨ Endi botlaringizdagi barcha cheklovlar kengaytirildi — darhol sinab ko'ring!",
    plan_rejected: "❌ <b>To'lov chekingiz tasdiqlanmadi.</b> Iltimos, chekni tekshirib qayta yuboring yoki admin bilan bog'laning.",
    locked_tpl:
      "🔒 <b>#{no} {name}</b> — bu professional shablon <b>{req}</b> tarifida ochiladi!\n\n" +
      "✨ 1 kunlik yoki 30 kunlik tarifni yoqing va barcha imkoniyatlarni qo'lga kiriting:",
    tpl_applied:
      "✅ <b>@{username}</b> uchun <b>#{no} {name}</b> shabloni muvaffaqiyatli o'rnatildi!\n\n" +
      "📊 <b>Sizning tarif darajangiz ({label}):</b>\n{perk}\n\n" +
      "👉 Endi <b>@{username}</b> ga o'tib <code>/start</code> va <code>/admin</code> yozing!",
    guide_text:
      "📖 <b>3 oddiy qadamda o'z botingizni ishga tushiring:</b>\n\n" +
      "1️⃣ Telegram'da <b>@BotFather</b> ga kiring, <code>/newbot</code> yozing va API Token oling.\n" +
      "2️⃣ Shu yerda <b>«➕ Yangi bot ulash»</b> tugmasini bosib tokenni yuboring.\n" +
      "3️⃣ <b>«🤖 Mening botlarim»</b> bo'limidan o'zingizga mos shablonni tanlang va o'z botingiz ichida <code>/admin</code> yozib boshqaring!",
    help_prompt: "📞 Savol yoki taklifingizni yozib qoldiring — jamoamiz tez orada javob beradi!",
    help_sent: "✅ Murojaatingiz adminga yetkazildi! Tez orada javob olasiz."
  },
  ru: {
    name: "🇷🇺 Русский",
    choose_lang: "🌐 <b>Выберите язык / Tilni tanlang / Choose language:</b>",
    welcome:
      "👑 <b>BEKUZ PRIME ULTIMATE — Профессиональный Конструктор Ботов & Cloud Hosting</b>\n\n" +
      "Создайте идеального Telegram-бота для бизнеса всего за 1 минуту без навыков программирования и запустите на облачном хостинге 24/7!\n\n" +
      "✨ <b>Возможности PRIME:</b>\n" +
      "• <b>101</b> усовершенствованный бизнес-шаблон\n" +
      "• Гибкие тарифы на <b>1 день</b> и <b>30 дней</b> (PLUS • PRO • ULTRA PROMAX)\n" +
      "• Быстрая SQL база данных и бесперебойный хостинг 24/7\n" +
      "• Полная CRM админ-панель <code>/admin</code> внутри каждого бота\n\n" +
      "👇 Нажмите <b>«➕ Подключить бота»</b>, чтобы начать!",
    btn_add: "➕ Подключить бота",
    btn_my: "🤖 Мои боты",
    btn_tpl: "🧩 Шаблоны (101 вид)",
    btn_tariffs: "💎 Тарифы (1 / 30 дн.)",
    btn_prof: "👤 Профиль & Партнерка",
    btn_stat: "📊 Статистика",
    btn_guide: "📖 Инструкция",
    btn_help: "📞 Поддержка",
    btn_lang: "🌐 Сменить язык",
    btn_admin: "👑 PRIME Super Admin",
    maint_msg: "🛠 <b>На платформе ведутся технические работы.</b>\nСкоро вернемся в строй!",
    send_token: "🤖 Отправьте <b>Token</b> вашего бота от @BotFather — подключим к облаку за 3 секунды:",
    invalid_token: "❌ <b>Неверный токен!</b> Скопируйте токен от @BotFather полностью и отправьте снова:",
    bot_connected:
      "🎉 <b>Поздравляем! @{username} успешно подключен к облачному хостингу!</b>\n\n" +
      "Перейдите в раздел <b>«🤖 Мои боты»</b>, выберите один из 101 шаблона и введите <code>/admin</code> внутри вашего бота!",
    need_slot_pay:
      "🔌 <b>Разовая оплата за подключение нового бота</b>\n\n" +
      "🤖 Для размещения бота на облачном хостинге 24/7 и выделения SQL-базы требуется разовая активация:\n" +
      "💰 <b>Сумма оплаты:</b> {fee}\n" +
      "💳 <b>Карта для оплаты:</b> <code>{card}</code>\n\n" +
      "📸 Оплатите и отправьте <b>фото чека</b> сюда — подключение откроется сразу после проверки!",
    slot_approved:
      "🎉 <b>Поздравляем! Оплата за подключение бота подтверждена!</b>\n\n" +
      "✅ Вам начислен <b>+1 слот для подключения бота</b>. Нажмите «➕ Подключить бота» и отправьте токен!",
    limit_hit:
      "🚀 <b>Вы достигли лимита текущего тарифа ({count}/{limit} ботов)!</b>\n\n" +
      "Чтобы создавать больше ботов, выберите тариф на 1 день или 30 дней:",
    see_tariffs: "💎 Посмотреть тарифы",
    no_bots: "📭 У вас пока нет подключенных ботов. Нажмите «➕ Подключить бота»!",
    your_bots: "📋 <b>Ваши боты:</b>\nВыберите бота для настройки и выбора шаблона:",
    send_receipt:
      "✨ <b>Отличный выбор! {label} (на {days} дн.)</b>\n\n" +
      "🚀 <b>Возможности:</b> {perk}\n" +
      "🤖 <b>Лимит ботов:</b> до {limit} ботов\n" +
      "💰 <b>Сумма оплаты:</b> {price}\n" +
      "💳 <b>Карта для оплаты:</b> <code>{card}</code>\n\n" +
      "📸 Оплатите и отправьте <b>фото чека</b> сюда — тариф активируется сразу после проверки!",
    receipt_sent:
      "✅ <b>Ваш чек принят и отправлен администратору!</b>\nСразу после подтверждения вы получите уведомление.",
    plan_approved:
      "🎉 <b>Поздравляем! Ваша оплата подтверждена!</b>\n\n" +
      "Активирован тариф <b>{label} на {days} дн.</b>\n" +
      "✨ Все лимиты в ваших ботах расширены — попробуйте прямо сейчас!",
    plan_rejected: "❌ <b>Чек не подтвержден.</b> Проверьте чек и отправьте повторно или свяжитесь с поддержкой.",
    locked_tpl:
      "🔒 <b>#{no} {name}</b> — этот профессиональный шаблон доступен с тарифа <b>{req}</b>!\n\n" +
      "✨ Подключите тариф на 1 или 30 дней и откройте все возможности:",
    tpl_applied:
      "✅ Шаблон <b>#{no} {name}</b> успешно установлен для <b>@{username}</b>!\n\n" +
      "📊 <b>Ваш уровень тарифа ({label}):</b>\n{perk}\n\n" +
      "👉 Перейдите в <b>@{username}</b> и нажмите <code>/start</code> или <code>/admin</code>!",
    guide_text:
      "📖 <b>Запустите своего бота за 3 простых шага:</b>\n\n" +
      "1️⃣ Откройте <b>@BotFather</b> в Telegram, отправьте <code>/newbot</code> и получите API Token.\n" +
      "2️⃣ Нажмите здесь <b>«➕ Подключить бота»</b> и отправьте токен.\n" +
      "3️⃣ В разделе <b>«🤖 Мои боты»</b> выберите шаблон и управляйте ботом через <code>/admin</code>!",
    help_prompt: "📞 Напишите ваш вопрос или предложение — наша команда скоро ответит!",
    help_sent: "✅ Ваше обращение передано администратору! Скоро ответим."
  },
  en: {
    name: "🇬🇧 English",
    choose_lang: "🌐 <b>Choose language / Tilni tanlang / Выберите язык:</b>",
    welcome:
      "👑 <b>BEKUZ PRIME ULTIMATE — Professional Cloud Bot Builder & Hosting</b>\n\n" +
      "Build a powerful Telegram bot for your business in 1 minute without any coding skills and run it 24/7 on cloud hosting!\n\n" +
      "✨ <b>PRIME Highlights:</b>\n" +
      "• <b>101</b> enhanced business templates\n" +
      "• Flexible <b>1-Day</b> and <b>30-Day</b> plans (PLUS • PRO • ULTRA PROMAX)\n" +
      "• High-speed SQL database & 24/7 uptime hosting\n" +
      "• Full CRM <code>/admin</code> control panel inside every bot\n\n" +
      "👇 Tap <b>«➕ Connect New Bot»</b> to get started!",
    btn_add: "➕ Connect New Bot",
    btn_my: "🤖 My Bots",
    btn_tpl: "🧩 Templates (101)",
    btn_tariffs: "💎 Plans (1 / 30 Days)",
    btn_prof: "👤 Profile & Affiliate",
    btn_stat: "📊 Statistics",
    btn_guide: "📖 User Guide",
    btn_help: "📞 Support",
    btn_lang: "🌐 Change Language",
    btn_admin: "👑 PRIME Super Admin",
    maint_msg: "🛠 <b>Platform maintenance is currently in progress.</b>\nWe will be back online shortly!",
    send_token: "🤖 Send your bot <b>Token</b> from @BotFather — we will deploy it to the cloud in 3 seconds:",
    invalid_token: "❌ <b>Invalid token!</b> Please copy the full token from @BotFather and try again:",
    bot_connected:
      "🎉 <b>Congratulations! @{username} is now deployed on 24/7 cloud hosting!</b>\n\n" +
      "Go to <b>«🤖 My Bots»</b>, pick one of 101 templates, and send <code>/admin</code> inside your bot!",
    need_slot_pay:
      "🔌 <b>One-Time Bot Activation & Cloud Hosting Fee</b>\n\n" +
      "🤖 A one-time activation fee is required to allocate 24/7 cloud hosting and SQL storage for your new bot:\n" +
      "💰 <b>Fee:</b> {fee}\n" +
      "💳 <b>Payment card:</b> <code>{card}</code>\n\n" +
      "📸 Complete the payment and send the <b>receipt screenshot</b> here — bot connection unlocks immediately after approval!",
    slot_approved:
      "🎉 <b>Congratulations! Your bot activation payment has been approved!</b>\n\n" +
      "✅ You received <b>+1 bot connection slot</b>. Tap «➕ Connect New Bot» and send your token!",
    limit_hit:
      "🚀 <b>You have reached your current plan limit ({count}/{limit} bots)!</b>\n\n" +
      "Upgrade to a 1-Day or 30-Day plan to launch more bots:",
    see_tariffs: "💎 View Plans",
    no_bots: "📭 You don't have any connected bots yet. Tap «➕ Connect New Bot»!",
    your_bots: "📋 <b>Your Bots:</b>\nSelect a bot to configure and choose a template:",
    send_receipt:
      "✨ <b>Great choice! {label} ({days} Day(s))</b>\n\n" +
      "🚀 <b>Features:</b> {perk}\n" +
      "🤖 <b>Bot limit:</b> up to {limit} bots\n" +
      "💰 <b>Amount:</b> {price}\n" +
      "💳 <b>Payment card:</b> <code>{card}</code>\n\n" +
      "📸 Complete the payment and send the <b>receipt screenshot</b> here — it activates right after verification!",
    receipt_sent:
      "✅ <b>Your receipt has been received and sent to the admin!</b>\nYou will be notified immediately once approved.",
    plan_approved:
      "🎉 <b>Congratulations! Your payment has been approved!</b>\n\n" +
      "Your <b>{label}</b> plan is active for <b>{days} day(s)</b>.\n" +
      "✨ All limits in your bots have been upgraded — try it now!",
    plan_rejected: "❌ <b>Your payment receipt was declined.</b> Please check and resend or contact support.",
    locked_tpl:
      "🔒 <b>#{no} {name}</b> — this pro template requires the <b>{req}</b> plan!\n\n" +
      "✨ Activate a 1-Day or 30-Day plan to unlock it:",
    tpl_applied:
      "✅ Template <b>#{no} {name}</b> has been activated for <b>@{username}</b>!\n\n" +
      "📊 <b>Your Plan Tier ({label}):</b>\n{perk}\n\n" +
      "👉 Open <b>@{username}</b> and send <code>/start</code> or <code>/admin</code>!",
    guide_text:
      "📖 <b>Launch your bot in 3 simple steps:</b>\n\n" +
      "1️⃣ Open <b>@BotFather</b> on Telegram, send <code>/newbot</code>, and copy your API Token.\n" +
      "2️⃣ Tap <b>«➕ Connect New Bot»</b> here and paste your token.\n" +
      "3️⃣ Go to <b>«🤖 My Bots»</b>, choose a template, and manage everything with <code>/admin</code>!",
    help_prompt: "📞 Write your question or feedback — our team will reply shortly!",
    help_sent: "✅ Your message has been sent to the admin! We will reply soon."
  }
};

function t(lang, key, vars = {}) {
  const pack = LANGS[lang] || LANGS.uz;
  let str = pack[key] || LANGS.uz[key] || key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

function esc(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

const CATEGORIES = [
  { key: "shop", title: "🛒 Savdo & Market (20)" },
  { key: "game", title: "🎮 O'yin & Donat (15)" },
  { key: "edu", title: "🎓 Ta'lim & Test (15)" },
  { key: "biz", title: "📅 Bron & Xizmat (15)" },
  { key: "promo", title: "🎁 Referal & Konkurs (15)" },
  { key: "mod", title: "🛡 Guruh, Kanal & CRM (21)" }
];

const TIER_META = {
  free: {
    label: "🆓 FREE",
    rank: 0,
    defaultPrice30: "0 so'm",
    defaultPrice1: "0 so'm",
    defaultLimit: 2,
    itemCap: 3,
    userCap: 50,
    canForceSub: false,
    noAds: false,
    perk: "3 items/questions • 50 subscribers"
  },
  plus: {
    label: "💎 PLUS",
    rank: 1,
    defaultPrice30: "15 000 so'm",
    defaultPrice1: "2 000 so'm",
    defaultLimit: 5,
    itemCap: 15,
    userCap: 500,
    canForceSub: true,
    noAds: false,
    perk: "15 items/questions • 500 subscribers • Force Sub"
  },
  pro: {
    label: "🚀 PRO",
    rank: 2,
    defaultPrice30: "25 000 so'm",
    defaultPrice1: "4 000 so'm",
    defaultLimit: 15,
    itemCap: 50,
    userCap: 10000,
    canForceSub: true,
    noAds: true,
    perk: "50 items/questions • 10,000 subscribers • No Ads"
  },
  ultra: {
    label: "👑 ULTRA PROMAX",
    rank: 3,
    defaultPrice30: "45 000 so'm",
    defaultPrice1: "7 000 so'm",
    defaultLimit: 50,
    itemCap: 9999,
    userCap: 999999,
    canForceSub: true,
    noAds: true,
    perk: "Unlimited items & users • All 101 VIP templates"
  }
};

const TEMPLATES = buildPrimeTemplates();

function buildPrimeTemplates() {
  const defs = [
    ["shop", "mini_market", "Mini Market Boti", "free", "market", "🛍 Katalog", "🛒 Savatcha", "Tovar", "Yetkazish manzili", "24/7 avtomatik savdo, savatcha va buyurtmalar tarixi", "Ro‘yxat yuborish", "Qaysi mahsulotlardan qancha kerak? Miqdor va o‘lchov birligini yozing."],
    ["shop", "clothing_store", "Kiyim-kechak Do'koni", "plus", "market", "👕 Kiyimlar", "🛒 Savatcha", "Kiyim", "Razmer, rang va manzil", "Razmer, rang tanlash va tezkor kuryer yetkazishi", "O‘lcham so‘rash", "Kiyim nomi, razmer va rangni yozing."],
    ["shop", "electronics_shop", "Texnika & Gadjet Do'koni", "plus", "market", "📱 Gadjetlar", "🛒 Savatcha", "Gadjet", "Yetkazish manzili", "Kafolatli texnika, rasmli katalog va onlayn to'lov", "Mosligini tekshirish", "Gadjet va u bilan ishlatmoqchi bo‘lgan qurilma modelini yozing."],
    ["shop", "food_delivery", "Fast-Food & Yetkazish", "pro", "market", "🍔 Menyu", "🛒 Savatcha", "Taom", "Aniq manzil / Mo'ljal", "Issiq taomlar menyusi va tezkor yetkazib berish", "Taomga izoh", "Qaysi taom va qanday o‘zgartirish kerak?"],
    ["shop", "bakery_order", "Qandolat & Tort Buyurtma", "plus", "market", "🎂 Tortlar", "🛒 Savatcha", "Tort", "Tort ustidagi yozuv va manzil", "Maxsus bayram tortlari va shirinliklar buyurtmasi", "Tort eskizi", "Tort vazni, bayram sanasi va ustiga yoziladigan matnni yozing."],
    ["shop", "flowers_shop", "Gullar & Sovg'alar", "plus", "market", "💐 Guldastalar", "🛒 Savatcha", "Guldasta", "Oluvchi manzili va tabrik matni", "Yaqinlaringiz uchun guldasta va sovg'a yetkazish", "Guldasta tuzish", "Gullar, ranglar va tabrik matnini yozing."],
    ["shop", "perfume_store", "Parfyumeriya Do'koni", "pro", "market", "🧴 Atrlar", "🛒 Savatcha", "Atr", "Yetkazish manzili", "Original parfyumeriya va testerlar katalogi", "Iforga buyurtma", "Qanday hidlar yoqadi va qancha ml kerak?"],
    ["shop", "cosmetics_shop", "Kosmetika & Parvarish", "pro", "market", "💄 Kosmetika", "🛒 Savatcha", "Vosita", "Yetkazish manzili", "Go'zallik va parvarish vositalari do'koni", "Vosita so‘rash", "Qaysi vosita, brend yoki rangni izlayapsiz?"],
    ["shop", "auto_parts", "Avto Ehtiyot Qismlar", "pro", "market", "⚙️ Zapchastlar", "🛒 Savatcha", "Detal", "Avto modeli va manzil", "Avtomobil ehtiyot qismlari katalogi va buyurtma", "Detalni topish", "Avtomobil modeli, ishlab chiqarilgan yili va kerakli detalni yozing."],
    ["shop", "furniture_cat", "Mebel Katalog Boti", "ultra", "market", "🛋 Mebellar", "🛒 Savatcha", "Mebel", "O'lcham, rang va manzil", "Zamonaviy mebellar va individual buyurtma", "O‘lcham yuborish", "Mebel turi, eni, bo‘yi va chuqurligini santimetrda yozing."],
    ["shop", "wholesale_b2b", "Ulgurji Savdo (B2B)", "ultra", "market", "📦 Optom Katalog", "🛒 Savatcha", "Partiya", "Do'kon nomi va manzili", "Katta partiyadagi ulgurji (optom) savdo tizimi", "Ulgurji so‘rov", "Mahsulot, partiya hajmi va yetkazish shahrini yozing."],
    ["shop", "digital_goods", "Raqamli Mahsulotlar", "pro", "market", "💾 Raqamli Tovar", "🛒 Savatcha", "Mahsulot", "Telegram @username yoki Email", "Elektron mahsulotlar va raqamli tovarlar sotuvi", "Fayl formatini so‘rash", "Mahsulot nomi va kerakli fayl formatini yozing."],
    ["shop", "books_store", "Kitoblar Do'koni", "plus", "market", "📚 Kitoblar", "🛒 Savatcha", "Kitob", "Viloyat/Shahar va manzil", "Bestseller kitoblar va pochta orqali yetkazish", "Kitob izlash", "Kitob nomi, muallif yoki ISBN raqamini yozing."],
    ["shop", "pharmacy_req", "Dorixona Buyurtma", "pro", "market", "💊 Vositalar", "🛒 Savatcha", "Preparat", "Yetkazish manzili", "Dori-darmon va tibbiy vositalar buyurtmasi", "Mavjudlikni so‘rash", "Qadoqdagi mahsulot nomini yozing."],
    ["shop", "grocery_express", "Oziq-ovqat Express", "pro", "market", "🥦 Mahsulotlar", "🛒 Savatcha", "Mahsulot", "Uy manzili va podyezd", "Uygacha 30 daqiqada oziq-ovqat yetkazish", "Xarid ro‘yxati", "Oziq-ovqat nomlari va kerakli miqdorlarini yozing."],
    ["shop", "jewelry_cat", "Zargarlik Katalogi", "ultra", "market", "💍 Taqinchoqlar", "🛒 Savatcha", "Taqinchoq", "Yetkazish manzili", "Eksklyuziv tilla va kumush taqinchoqlar", "Buyum o‘lchami", "Taqinchoq turi, o‘lchami va materialini yozing."],
    ["shop", "shoes_store", "Poyabzal Do'koni", "plus", "market", "👟 Poyabzal", "🛒 Savatcha", "Poyabzal", "Oyoq o'lchami (razmer) va manzil", "Barcha o'lchamdagi erkaklar va ayollar poyabzali", "Juftlikni topish", "Model, rang va poyabzal razmerini yozing."],
    ["shop", "kids_toys", "Bolalar O'yinchoqlari", "plus", "market", "🧸 O'yinchoqlar", "🛒 Savatcha", "O'yinchoq", "Yetkazish manzili", "Bolalar uchun rivojlantiruvchi o'yinchoqlar", "Sovg‘a tanlash", "O‘yinchoq turi, yosh toifasi va budjetni yozing."],
    ["shop", "sport_goods", "Sport Tovarlari", "pro", "market", "🏋️ Sport Anjom", "🛒 Savatcha", "Anjom", "Yetkazish manzili", "Professional sport anjomlari va kiyimlari", "Anjom tanlash", "Sport turi, anjom va o‘lchamini yozing."],
    ["shop", "promo_catalog", "Chegirma & Aksiya Boti", "pro", "market", "🔥 Aksiya Tovar", "🛒 Savatcha", "Aksiya", "Yetkazish manzili", "Qaynoq chegirmalar va promokodli savdo markazi", "Aksiya tafsiloti", "Qaysi aksiya va qaysi mahsulot haqida savolingiz bor?"],

    ["game", "ff_topup", "Free Fire Olmos Top-Up", "plus", "donat", "💎 Olmos Paketlar", "👤 Profil & Balans", "Olmos", "Free Fire Player ID (UID)", "Free Fire UID orqali 1 daqiqada tezkor olmos tushirish", "Paket so‘rash", "Olmos paketi va o‘yin hududingizni yozing."],
    ["game", "pubg_uc", "PUBG Mobile UC Do'kon", "plus", "donat", "🔫 UC Paketlar", "👤 Profil & Balans", "UC", "PUBG Character ID", "PUBG ID orqali avtomatik va tezkor UC xizmati", "UC paketini tanlash", "UC miqdori va PUBG versiyasini yozing."],
    ["game", "mlbb_dm", "Mobile Legends Diamonds", "pro", "donat", "⚔️ Diamonds", "👤 Profil & Balans", "Diamonds", "MLBB User ID va (Server ID)", "MLBB ID va Server bo'yicha tezkor donat", "Hududni tekshirish", "Diamonds paketi va server hududini yozing."],
    ["game", "steam_keys", "Steam Kalitlar Sotuv", "pro", "autokey", "🔑 Steam Kalitlar", "👤 Profil & Balans", "Kalit", "Steam login", "To'lov tasdiqlanishi bilan avtomatik Steam kalit", "Kalit mosligi", "O‘yin nomi hamda Steam hududingizni yozing."],
    ["game", "clan_rec", "Klan & Jamoa Qabul", "free", "form", "🛡 Klanga Ariza", "📋 Arizam Holati", "Ariza", "O'yin Nickname, UID va K/D", "Kuchli o'yinchilarni klanga saralab qabul qilish", "Sinov o‘yiniga ariza", "O‘yindagi rolingiz va sinovga qulay vaqtni yozing."],
    ["game", "acc_market", "O'yin Akkaunt Savdo", "pro", "donat", "🎮 Akkauntlar", "👤 Profil & Balans", "Akkaunt", "Bog'lanish uchun @username", "Kafolatlangan o'yin akkauntlari savdosi", "E’lon bo‘yicha savol", "E’lon raqami va savolingizni yozing."],
    ["game", "tournament", "Turnir & Musobaqa Ro'yxat", "pro", "form", "🏆 Turnirga Ariza", "📋 Arizam Holati", "Jamoa", "Jamoa nomi va 4 ta o'yinchi UID", "Kibersport turnirlariga jamoaviy ro'yxatdan o'tish", "Tarkib yuborish", "Jamoa nomi va ishtirokchilarning o‘yin taxalluslarini yozing."],
    ["game", "booster_svc", "Rank & Level Boost", "ultra", "donat", "🚀 Boost Xizmat", "👤 Profil & Balans", "Boost", "Joriy rank va @username", "Professional o'yinchilar bilan rank ko'tarish", "Mashg‘ulot so‘rovi", "O‘yin, hozirgi daraja va mashq qilmoqchi bo‘lgan ko‘nikmani yozing."],
    ["game", "gift_cards", "Promokod & Sovg'a Karta", "pro", "autokey", "🎁 Sovg'a Kartalar", "👤 Profil & Balans", "Karta", "Karta turi", "Avtomatik sovg'a kartalari va promokodlar", "Kartani tekshirish", "Sovg‘a kartasi platformasi, valyutasi va nominalini yozing."],
    ["game", "game_vip", "VIP Klub & Imtiyoz", "ultra", "donat", "👑 VIP Paketlar", "👤 Profil & Balans", "VIP", "O'yin ID (UID)", "VIP obuna va maxsus o'yin imtiyozlari", "VIP muddatini so‘rash", "Paket nomi va qiziqtirgan muddatni yozing."],
    ["game", "skin_shop", "Skin & Item Katalog", "pro", "donat", "🎭 Skinlar", "👤 Profil & Balans", "Skin", "O'yin ID yoki Trade Link", "Eng noyob skinlar va o'yin buyumlari", "Skin mavjudligi", "Skin nomi, o‘yin va variantni yozing."],
    ["game", "guild_guard", "Klan Guruh Nazorati", "free", "guard", "🛡 Guruhga Qo'shish", "ℹ️ Qoidalar", "Nazorat", "Guruh", "Klan chatini reklama, ssilka va spamdan 24/7 himoyalash", "Moderatorga xabar", "Qaysi gildiya qoidasi buzilganini va holatni tushuntiring."],
    ["game", "scrim_bot", "Scrim & Match Jadval", "pro", "form", "📋 Scrim Ro'yxat", "📋 Arizam Holati", "Scrim", "Jamoa nomi va kapitan @username", "Kunlik scrim o'yinlariga tezkor ro'yxat", "Raqib topish", "Jamoa, xarita va mashq vaqtingizni yozing."],
    ["game", "donat_check", "Chek Tasdiqlash Markazi", "pro", "donat", "🧾 To'lov Paketlar", "👤 Profil & Balans", "To'lov", "Buyurtma ID / Nickname", "To'lov cheklarini tezkor qabul qilish va balans", "To‘lov holati", "Buyurtma raqami va taxminiy to‘lov vaqtini yozing."],
    ["game", "game_support", "O'yin Texnik Yordam", "free", "support", "🎧 Yordam & FAQ", "ℹ️ Ma'lumot", "Murojaat", "Savol", "O'yinchilar bilan tezkor aloqa va FAQ markazi", "O‘yin muammosi", "Platforma, o‘yin versiyasi va muammo tavsifini yozing."],

    ["edu", "quiz_pro", "Onlayn Test & Viktorina", "plus", "quiz", "🎯 Testni Boshlash", "🏆 Top Reyting", "Test", "Javob", "Avtomatik ball hisoblovchi test va jonli reyting", "Test mavzusi", "Qaysi fan va mavzuda test ishlamoqchisiz?"],
    ["edu", "ielts_vocab", "IELTS & Ingliz Tili Lug'at", "pro", "quiz", "🎯 Lug'at Testi", "🏆 Top Reyting", "IELTS", "Javob", "IELTS so'z boyligini oshirish va reyting tizimi", "Lug‘at mavzusi", "IELTS mavzusi va mashq qilmoqchi bo‘lgan so‘zni yozing."],
    ["edu", "math_trainer", "Matematika Mashq Boti", "pro", "quiz", "🎯 Misollar Testi", "🏆 Top Reyting", "Matematika", "Javob", "Mantiqiy va matematik testlar treneri", "Masala yuborish", "Masala sharti va qaysi qadamda qiynalganingizni yozing."],
    ["edu", "course_sales", "Onlayn Kurs Sotuv", "pro", "market", "🎓 Kurslar", "🛒 Savatcha", "Kurs", "Telegram @username yoki Email", "Video kurslar va yopiq treninglar sotuvi", "Kursni tanlash", "Yo‘nalish, hozirgi bilim va maqsadingizni yozing."],
    ["edu", "exam_prep", "DTM / Milliy Sertifikat Test", "ultra", "quiz", "🎯 Imtihon Testi", "🏆 Top Reyting", "Sertifikat", "Javob", "Imtihon standartidagi murakkab testlar", "Imtihon rejasi", "Imtihon nomi, sana va qiyin bo‘limlarni yozing."],
    ["edu", "homework_help", "Uy Vazifa & Yordam", "plus", "form", "📝 Vazifa Yuborish", "📋 Arizam Holati", "Vazifa", "Fan nomi va vazifa rasmi/matni", "O'quvchilar uy vazifalarini qabul qilish va tekshirish", "Vazifani izohlash", "Fan, topshiriq sharti va o‘zingiz sinagan usulni yozing."],
    ["edu", "flashcards", "Flashcard Yodlash Boti", "pro", "quiz", "🎯 Yodlash Testi", "🏆 Top Reyting", "Kartochka", "Javob", "Tezkor savol-javob kartochkalari", "Kartochka taklifi", "Kartochkaning old tomoni va javobini yozing."],
    ["edu", "olympiad", "Olimpiada Ro'yxat & Natija", "ultra", "form", "🏅 Olimpiadaga Ariza", "📋 Arizam Holati", "Olimpiada", "Maktab/Litsey, sinf va fan nomi", "Fan olimpiadalariga rasmiy qabul tizimi", "Bosqichni aniqlash", "Olimpiada fani, sinf va qatnashmoqchi bo‘lgan bosqichni yozing."],
    ["edu", "teacher_ai", "Dars Reja & Material", "pro", "media", "📚 Material Kodi", "ℹ️ Qo'llanma", "Material", "Material kodi", "Maxsus kod orqali o'quv qo'llanmalar va konspektlar", "Dars materiali", "Dars mavzusi va kerakli material turini yozing."],
    ["edu", "it_coding", "Dasturlash Savol-Javob", "pro", "quiz", "🎯 IT Test", "🏆 Top Reyting", "Dasturlash", "Javob", "Python, JS va IT bo'yicha bilim sinovi", "Kod savoli", "Dasturlash tili, kutilgan natija va xato matnini yozing."],
    ["edu", "cert_check", "Sertifikat Tekshiruv", "ultra", "media", "📜 Sertifikat Kodi", "ℹ️ Qo'llanma", "Sertifikat", "Sertifikat ID kodi", "Sertifikatni maxsus ID kod orqali yuklab olish", "Sertifikat so‘rovi", "Sertifikat seriyasi yoki tekshirish kodini yozing."],
    ["edu", "library_bot", "Elektron Kutubxona", "plus", "media", "📖 Kitob Kodi", "ℹ️ Qo'llanma", "Kutubxona", "Kitob kodi", "PDF va audio kitoblarni kod bilan ulashish", "Kitob band qilish", "Asar nomi va muallifini yozing."],
    ["edu", "speaking_club", "Speaking & Muhokama", "pro", "form", "🗣 Klubga Yozilish", "📋 Arizam Holati", "Speaking", "Ingliz tili darajangiz (A2-C1)", "Ingliz tili Speaking klubiga a'zo bo'lish", "Suhbat mavzusi", "Til darajangiz, mavzu va qulay vaqtni yozing."],
    ["edu", "mentor_apply", "Mentorlikka Ariza", "plus", "form", "👨‍🏫 Mentorlik Ariza", "📋 Arizam Holati", "Mentor", "Mutaxassislik va tajribangiz", "O'qituvchi va mentorlar qabuli", "Mentor topish", "Yo‘nalish, tajribangiz va yordam kerak bo‘lgan maqsadni yozing."],
    ["edu", "student_faq", "Talaba / O'quvchi FAQ", "free", "support", "❓ Savol & FAQ", "ℹ️ Ma'lumot", "Savol", "Savol", "O'quv markazi savol-javob markazi", "Talaba savoli", "Kurs nomi va dars jarayoni bo‘yicha savolingizni yozing."],

    ["biz", "barber_book", "Sartaroshxona Navbat", "plus", "booking", "✂️ Xizmatlar & Bron", "📅 Mening Bronlarim", "Xizmat", "Usta ismi va vaqt", "Navbatsiz onlayn vaqt band qilish tizimi", "Usta tanlash", "Usta nomi, soch turmagi va qulay vaqtni yozing."],
    ["biz", "beauty_salon", "Go'zallik Saloni Bron", "plus", "booking", "💅 Salon Xizmatlari", "📅 Mening Bronlarim", "Xizmat", "Mutaxassis va vaqt", "Go'zallik saloni ustalariga onlayn yozilish", "Salon konsultatsiyasi", "Xizmat turi, istalgan natija va qulay kunni yozing."],
    ["biz", "clinic_queue", "Klinika / Shifokor Navbat", "pro", "booking", "🏥 Shifokor Qabuli", "📅 Mening Bronlarim", "Qabul", "Shifokor bo'limi va vaqt", "Shifokor ko'rigiga navbatsiz onlayn qabul", "Qabul vaqti", "Bo‘lim va qabul uchun qulay kunni yozing."],
    ["biz", "dentist_book", "Stomatologiya Qabul", "pro", "booking", "🦷 Stomatolog Bron", "📅 Mening Bronlarim", "Qabul", "Shikoyat va qulay vaqt", "Stomatolog qabuliga qulay vaqt tanlash", "Stomatolog qabuli", "Qabul turi va sizga qulay vaqtni yozing."],
    ["biz", "auto_service", "Avtoservis & Moyka Bron", "plus", "booking", "🚗 Avtoservis Xizmat", "📅 Mening Bronlarim", "Xizmat", "Avto rusumi va vaqt", "Avtoservis va moykaga navbat olish", "Servis bahosi", "Avtomobil modeli va kerakli xizmatni yozing."],
    ["biz", "car_rental", "Avto Ijara Buyurtma", "ultra", "booking", "🚙 Ijara Avtolar", "📅 Mening Bronlarim", "Avto", "Ijara kunlari soni va sana", "Avtomobillarni kunlik ijaraga bron qilish", "Ijara shartlari", "Avto toifasi, olish va qaytarish sanalarini yozing."],
    ["biz", "hotel_room", "Mehmonxona Bron Boti", "pro", "booking", "🏨 Xonalar", "📅 Mening Bronlarim", "Xona", "Kirish-chiqish sanasi va mehmonlar", "Mehmonxona xonalarini oldindan band qilish", "Xona so‘rovi", "Kirish va chiqish sanasi hamda mehmonlar sonini yozing."],
    ["biz", "coworking", "Coworking Joy Band Qilish", "ultra", "booking", "💼 Ish Joylari", "📅 Mening Bronlarim", "Joy", "Sana va soat", "Ofis va coworking o'rinlarini bron qilish", "Joy band qilish", "Ish joyi turi, odamlar soni va vaqtni yozing."],
    ["biz", "fitness_pass", "Fitness Zal Abonement", "pro", "booking", "💪 Abonementlar", "📅 Mening Bronlarim", "Abonement", "Mashg'ulot vaqti", "Sport zali mashg'ulotlariga yozilish", "Mashg‘ulot tanlash", "Yo‘nalish, haftalik mashg‘ulot soni va vaqtni yozing."],
    ["biz", "photo_studio", "Foto/Video Studiya Bron", "pro", "booking", "📸 Studiya Vaqtlari", "📅 Mening Bronlarim", "Studiya", "Lokatsiya va vaqt", "Fotosessiya va studiya vaqtini band qilish", "Studiya uskunalari", "Suratga olish turi va kerakli uskuna ro‘yxatini yozing."],
    ["biz", "repair_master", "Usta Chaqirish Boti", "plus", "booking", "🔧 Usta Xizmatlari", "📅 Mening Bronlarim", "Xizmat", "Manzil va muammo tavsifi", "Santexnik, elektrik va ustalarni uyga chaqirish", "Ta’mir so‘rovi", "Qurilma modeli va nosozlik belgilarini yozing."],
    ["biz", "cleaning_svc", "Tozalash Xizmati", "pro", "booking", "🧹 Tozalash Paket", "📅 Mening Bronlarim", "Xizmat", "Xonalar soni va manzil", "Uy va ofislarni tozalash buyurtmasi", "Tozalash hisob-kitobi", "Xonalar soni, maydon va tozalash turini yozing."],
    ["biz", "consult_book", "Konsultatsiya Yozilish", "pro", "booking", "📌 Konsultatsiya", "📅 Mening Bronlarim", "Sessiya", "Mavzu va qulay vaqt", "Mutaxassis bilan shaxsiy uchrashuv", "Sessiya mavzusi", "Maslahat mavzusi va uchrashuvdan kutayotgan natijani yozing."],
    ["biz", "event_ticket", "Tadbir & Chipta Bron", "ultra", "booking", "🎟 Tadbir & Joylar", "📅 Mening Bronlarim", "Chipta", "Chiptalar soni", "Konsert va treninglarga joy band qilish", "Joylar bo‘yicha savol", "Tadbir nomi, sektor va chiptalar sonini yozing."],
    ["biz", "work_hours", "Ish Vaqti & Manzil Boti", "free", "support", "🕒 Aloqa & FAQ", "📞 Manzil", "Ma'lumot", "Savol", "Kompaniya manzili, lokatsiya va aloqa markazi", "Filial jadvali", "Filial nomi va tashrif kunini yozing."],

    ["promo", "ref_earn", "Referal & Balans Boti", "plus", "referal", "🔗 Taklif Havolasi", "💰 Balans & Reyting", "Referal", "Karta", "Har bir taklif uchun avtomatik pul yig'ish va yechish", "Referal tekshiruvi", "Hisoblanmagan taklif qachon yuborilganini yozing."],
    ["promo", "giveaway_bot", "Giveaway & Sovg'a O'yini", "pro", "poll", "🎁 Ishtirok Etish", "📊 Jonli Natijalar", "Sovg'a", "Ovoz", "Shaffof va jonli giveaway ovoz tizimi", "Tanlov shartlari", "Tanlov nomi va qaysi shart haqida savolingiz bor?"],
    ["promo", "vote_contest", "Ovoz Berish Konkursi", "pro", "poll", "📊 Ovoz Berish", "📊 Jonli Natijalar", "Ishtirokchi", "Ovoz", "1 kishi — 1 ovoz himoyalangan konkurs", "Nomzod taklifi", "Nomzod taxallusi va tanlov toifasini yozing."],
    ["promo", "channel_sub", "Majburiy Obuna Tekshiruv", "free", "support", "📢 Bog'lanish & FAQ", "ℹ️ Ma'lumot", "Obuna", "Savol", "Kanal auditoriyasini o'stirish tizimi", "Kanalga ulanish", "Kanal nomi va obunadagi muammoni yozing."],
    ["promo", "cashback_bot", "Cashback & Ball Yig'ish", "pro", "referal", "🔗 Cashback Havola", "💰 Balans & Reyting", "Cashback", "Karta", "Mijozlarga cashback bonus berish tizimi", "Keshbek tekshiruvi", "Buyurtma raqami va xarid sanasini yozing."],
    ["promo", "invite_top", "Top Taklif qiluvchilar", "ultra", "referal", "🔗 Reyting Havolasi", "💰 Balans & Reyting", "Reyting", "Karta", "Eng faol referal hamkorlar musobaqasi", "Reyting savoli", "Reyting davri va kutilgan takliflar sonini yozing."],
    ["promo", "promo_code", "Promokod Faollashtirish", "pro", "autokey", "🎟 Promokodlar", "👤 Profil & Balans", "Promokod", "Kod", "Maxsus chegirma promokodlari tarqatish", "Chegirma so‘rovi", "Aksiya nomi va qaysi mahsulotga chegirma kerakligini yozing."],
    ["promo", "lottery_draw", "Lotereya & Raqam Olish", "ultra", "poll", "🎰 Raqam Tanlash", "📊 Jonli Natijalar", "Bilet", "Raqam", "Omadli raqamlar va jonli natijalar", "Tiraj savoli", "Tiraj nomi va natija bo‘yicha savolingizni yozing."],
    ["promo", "fan_club", "Fan-Klub & Aksiya", "plus", "poll", "❤️ Ovoz / Aksiya", "📊 Jonli Natijalar", "Aksiya", "Ovoz", "Obunachilar bilan interaktiv so'rovnoma", "Klub g‘oyasi", "Keyingi muxlislar tadbiri uchun g‘oyangizni yozing."],
    ["promo", "blogger_hub", "Bloger Auditoriya Boti", "pro", "referal", "🔗 Ulashish Linki", "💰 Balans & Reyting", "Link", "Karta", "Blogerlar uchun monetizatsiya va trafik", "Kontent taklifi", "Blog mavzusi va kutayotgan formatni yozing."],
    ["promo", "partner_prog", "Hamkorlik Dasturi", "ultra", "referal", "🔗 Hamkor Linki", "💰 Balans & Reyting", "Hamkor", "Karta", "Ko'p darajali hamkorlik dasturi", "Hamkor rejasi", "Auditoriyangiz va rejalashtirilgan hamkorlik turini yozing."],
    ["promo", "daily_bonus", "Kunlik Bonus Boti", "plus", "referal", "🔗 Bonus Havolasi", "💰 Balans & Reyting", "Bonus", "Karta", "Do'stlar orqali balans to'plash", "Bonusni tekshirish", "Bonus sanasi va ko‘rsatilgan holatni yozing."],
    ["promo", "task_earn", "Vazifa & Topshiriq Boti", "ultra", "form", "📋 Vazifa Yuborish", "📋 Arizam Holati", "Topshiriq", "Bajarilgan vazifa skrinshoti/linki", "Bajarilgan vazifalar hisobotini tekshirish", "Topshiriq izohi", "Topshiriq raqami va bajarilgan ishni yozing."],
    ["promo", "event_join", "Konkurs Ishtirokchisi", "plus", "form", "🏆 Qatnashish", "📋 Arizam Holati", "Ishtirok", "Ijodiy ish / Rasm / Ma'lumot", "Tanlov ishtirokchilarini ro'yxatga olish", "Tadbir savoli", "Tadbir nomi va qatnashish bo‘yicha savolingizni yozing."],
    ["promo", "news_alert", "Yangilik & Xabarnoma", "free", "support", "📰 Xabar Yuborish", "ℹ️ Ma'lumot", "Xabar", "Xabar", "Obunachilarga tezkor xabar yetkazish", "Yangilik mavzusi", "Kuzatmoqchi bo‘lgan mavzu va hududni yozing."],

    ["mod", "group_guard", "Pro Guruh Qorovuli", "free", "guard", "🛡 Guruhga Qo'shish", "ℹ️ Qoidalar", "Guruh", "Guruh", "24/7 reklama, ssilka, so'kinishni o'chiradi va /warn /mute /ban", "Guruh qoidasi", "Qaysi qoida va qanday o‘zgarish taklif qilasiz?"],
    ["mod", "anti_spam", "Anti-Spam & Anti-Link", "free", "guard", "🚫 Guruhga Qo'shish", "ℹ️ Qoidalar", "Spam", "Guruh", "Guruhni begona havolalar va forwardlardan himoya qiladi", "Spam haqida xabar", "Guruh va keraksiz xabar turini yozing."],
    ["mod", "support_desk", "Mijozlar Aloqa Markazi", "free", "support", "💬 Adminga Yozish", "ℹ️ Ma'lumot", "Aloqa", "Murojaat", "Mijozlar xabarini adminga yetkazish va javob berish", "Yordam so‘rovi", "Muammoni va qanday natija kutayotganingizni yozing."],
    ["mod", "job_form", "Ishga Qabul Anketasi", "plus", "form", "📝 Ishga Ariza", "📋 Arizam Holati", "Vakansiya", "Lavozim, yosh va tajribangiz", "Nomzodlardan tartibli ish anketasi yig'ish", "Ish shartlari", "Vakansiya nomi va ish jadvali bo‘yicha savolingizni yozing."],
    ["mod", "resume_bot", "Rezyume & Vakansiya", "pro", "form", "📄 Rezyume Yuborish", "📋 Arizam Holati", "Rezyume", "Rezyume fayli (PDF) yoki ma'lumot", "HR bo'limi uchun rezyume va hujjat qabuli", "Rezyume izohi", "Maqsadli lavozim va asosiy ko‘nikmalaringizni yozing."],
    ["mod", "media_code", "Kino / Fayl Kod Boti", "plus", "media", "🎬 Kod Yuborish", "ℹ️ Qo'llanma", "Kino/Fayl", "Kino yoki fayl kodi", "Maxsus kod orqali kino, musiqa va fayl berish", "Media izlash", "Asar nomi yoki media kodini yozing."],
    ["mod", "course_vault", "Darslik & Fayl Bazasi", "pro", "media", "📂 Darslik Kodi", "ℹ️ Qo'llanma", "Darslik", "Darslik kodi", "Yopiq darsliklarni kod bilan tarqatish", "Darsni topish", "Kurs nomi, modul va dars mavzusini yozing."],
    ["mod", "autopost_ch", "Kanalga Avto-Post", "plus", "support", "📢 Admin & FAQ", "ℹ️ Ma'lumot", "Post", "Xabar", "Kanalga tugmali chiroyli post joylash", "Post taklifi", "Kanal uchun sarlavha va post matnini yozing."],
    ["mod", "auto_key", "Avto-Kalit / Login Sotuv", "pro", "autokey", "🔑 Kalitlar", "👤 Profil & Balans", "Kalit", "Login", "To'lov tasdiqlanganda avtomatik login/kalit", "Kalit bo‘yicha yordam", "Mahsulot nomi va buyurtma raqamini yozing."],
    ["mod", "lead_crm", "Lid & Mijozlar CRM", "ultra", "form", "📌 Lid Qoldirish", "📋 Arizam Holati", "Lid", "Kompaniya va ehtiyojingiz", "Sotuv bo'limi uchun mijoz bazasi yig'ish", "Loyihani baholash", "Vazifa, kerakli xizmat va muddatni yozing."],
    ["mod", "order_tracker", "Buyurtma Holati Tekshiruv", "pro", "form", "📦 Buyurtma Tekshiruv", "📋 Arizam Holati", "Buyurtma", "Buyurtma raqami (Track ID)", "Mijozlar buyurtmasi bo'yicha so'rov", "Yetkazish holati", "Buyurtma raqami hamda qaysi bosqichni tekshirish kerakligini yozing."],
    ["mod", "feedback_box", "Taklif & Shikoyat Qutisi", "free", "support", "✉️ Taklif Yuborish", "ℹ️ Ma'lumot", "Fikr", "Taklif", "Mijozlar fikr-mulohazalarini yig'ish", "Taklif yuborish", "Nimani yaxshilash mumkinligini misol bilan yozing."],
    ["mod", "vip_channel", "Pullik Kanal Kirish", "ultra", "autokey", "👑 VIP Kirish Kaliti", "👤 Profil & Balans", "VIP", "VIP", "Yopiq VIP kanalga avtomatik kirish havolasi", "VIP kirish so‘rovi", "Paket va kirish bilan bog‘liq savolingizni yozing."],
    ["mod", "faq_auto", "Avto-Javob & FAQ Bazasi", "plus", "support", "❓ FAQ / Savollar", "ℹ️ Ma'lumot", "FAQ", "Savol", "Mijozlar savollariga tezkor interaktiv javob", "Yangi savol taklifi", "Qo‘llanmada javobi bo‘lishi kerak bo‘lgan savolni yozing."],
    ["mod", "welcome_bot", "Kutib Olish & Yo'riqnoma", "free", "support", "👋 Yo'riqnoma & Savol", "ℹ️ Ma'lumot", "Yo'riqnoma", "Savol", "Yangi a'zolarni chiroyli kutib olish", "Yo‘nalish so‘rash", "Qaysi bo‘limga murojaat qilmoqchi ekaningizni yozing."],
    ["mod", "survey_bot", "So'rovnoma & Fikr Olish", "plus", "poll", "📊 So'rovnoma", "📊 Jonli Natijalar", "Variant", "Fikr", "Auditoriya fikrini jonli o'rganish", "So‘rovnoma izohi", "So‘rovnoma mavzusi va javobingizga izoh yozing."],
    ["mod", "partner_lead", "Hamkorlik Ariza Boti", "pro", "form", "🤝 Hamkorlik Ariza", "📋 Arizam Holati", "Hamkorlik", "Loyiha va hamkorlik taklifingiz", "Biznes hamkorlar arizasini olish", "Hamkorlik g‘oyasi", "Loyiha, hamkorlik shakli va taklifingizni yozing."],
    ["mod", "invoice_req", "Hisob-Faktura So'rov", "ultra", "form", "🧾 Faktura So'rov", "📋 Arizam Holati", "Faktura", "STIR (INN) va shartnoma raqami", "Korporativ mijozlar hujjat so'rovi", "Hisob tafsiloti", "Buyurtma raqami va hisobga kiritiladigan xizmatlarni yozing."],
    ["mod", "doc_collect", "Hujjat & Rasm Yig'ish", "pro", "form", "📎 Hujjat Topshirish", "📋 Arizam Holati", "Hujjat", "Pasport/Guvohnoma rasmi yoki PDF", "Mijozlardan hujjat qabul qilish", "Hujjat bo‘yicha savol", "Hujjat turi va topshirish bosqichini yozing."],
    ["mod", "broadcast_hub", "Rassilka & E'lon Markazi", "pro", "support", "📣 E'lon & Aloqa", "ℹ️ Ma'lumot", "E'lon", "Murojaat", "Minglab obunachilarga xabar yuborish", "E’lon loyihasi", "E’lon mavzusi, matni va mo‘ljallangan auditoriyani yozing."],
    ["mod", "custom_pro", "Maxsus Biznes Boti", "ultra", "market", "⚡ Maxsus Katalog", "🛒 Savatcha", "Xizmat", "Manzil va qo'shimcha izoh", "Ultra ProMax darajadagi biznes bot", "Maxsus loyiha", "Kerakli bot funksiyalari, auditoriya va maqsadni yozing."]
  ];

  return defs.map(([cat, id, name, tier, engine, btn1, btn2, noun, inputLabel, note, requestLabel, requestPrompt], idx) => ({
    no: idx + 1,
    cat,
    id,
    name,
    tier,
    engine,
    btn1,
    btn2,
    noun,
    inputLabel,
    requestLabel,
    requestPrompt,
    note
  }));
}

// =========================================================================
// SQL DATABASE (CLOUDFLARE D1) INITIALIZATION & HELPERS
// =========================================================================
let dbReady = false;
async function ensureDB(env) {
  if (dbReady) return;
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS sys_settings (k TEXT PRIMARY KEY, v TEXT)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS users (
      user_id INTEGER PRIMARY KEY,
      name TEXT,
      username TEXT,
      lang TEXT DEFAULT '',
      tier TEXT DEFAULT 'free',
      tier_exp INTEGER DEFAULT 0,
      paid_slots INTEGER DEFAULT 0,
      balance INTEGER DEFAULT 0,
      ref_by INTEGER DEFAULT 0,
      banned INTEGER DEFAULT 0,
      state TEXT DEFAULT '',
      joined_at INTEGER
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS bots (
      bot_id INTEGER PRIMARY KEY,
      username TEXT,
      token TEXT UNIQUE,
      owner_id INTEGER,
      cfg TEXT,
      created_at INTEGER
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS bot_users (
      bot_id INTEGER,
      user_id INTEGER,
      name TEXT DEFAULT '',
      balance INTEGER DEFAULT 0,
      best_score INTEGER DEFAULT 0,
      ref_count INTEGER DEFAULT 0,
      voted INTEGER DEFAULT 0,
      state TEXT DEFAULT '',
      draft TEXT DEFAULT '',
      joined_at INTEGER DEFAULT 0,
      PRIMARY KEY (bot_id, user_id)
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS bot_orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bot_id INTEGER,
      user_id INTEGER,
      user_name TEXT,
      kind TEXT,
      title TEXT,
      details TEXT,
      amount INTEGER DEFAULT 0,
      status TEXT DEFAULT 'pending',
      created_at INTEGER
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS promos (
      code TEXT PRIMARY KEY,
      tier TEXT,
      days INTEGER,
      uses_left INTEGER
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS promo_claims (
      code TEXT,
      user_id INTEGER,
      PRIMARY KEY (code, user_id)
    )`)
  ]);
  await env.DB.prepare(`ALTER TABLE users ADD COLUMN balance INTEGER DEFAULT 0`).run().catch(() => {});
  await env.DB.prepare(`ALTER TABLE users ADD COLUMN ref_by INTEGER DEFAULT 0`).run().catch(() => {});
  await env.DB.prepare(`ALTER TABLE bot_users ADD COLUMN name TEXT DEFAULT ''`).run().catch(() => {});
  await env.DB.prepare(`ALTER TABLE bot_users ADD COLUMN best_score INTEGER DEFAULT 0`).run().catch(() => {});
  await env.DB.prepare(`ALTER TABLE bot_users ADD COLUMN ref_count INTEGER DEFAULT 0`).run().catch(() => {});
  await env.DB.prepare(`ALTER TABLE bot_users ADD COLUMN joined_at INTEGER DEFAULT 0`).run().catch(() => {});
  const columns = (await env.DB.prepare("PRAGMA table_info(bots)").all()).results;
  for (const field of ["local_ready", "order_count"]) {
    if (!columns.some(column => column.name === field)) {
      try { await env.DB.prepare("ALTER TABLE bots ADD COLUMN " + field + " INTEGER DEFAULT 0").run(); }
      catch (error) { if (!String(error).includes("duplicate column")) throw error; }
    }
  }
  dbReady = true;
}

async function getSysCfg(env) {
  await ensureDB(env);
  const row = await env.DB.prepare(`SELECT v FROM sys_settings WHERE k = 'main'`).first();
  const cfg = row ? JSON.parse(row.v) : {};
  return {
    card: cfg.card || "8600 0000 0000 0000 (Karta kiritilmagan)",
    force_sub: cfg.force_sub || "",
    ad_footer: cfg.ad_footer || "⚡ @bekuzbotuzb — 1 daqiqada shaxsiy bot yarating!",
    bot_fee: cfg.bot_fee || "0",
    maintenance: Boolean(cfg.maintenance),
    ref_bonus: Number(cfg.ref_bonus ?? 1000),
    ref_min: Number(cfg.ref_min ?? 15000),
    prices30: {
      plus: cfg.prices30?.plus || TIER_META.plus.defaultPrice30,
      pro: cfg.prices30?.pro || TIER_META.pro.defaultPrice30,
      ultra: cfg.prices30?.ultra || TIER_META.ultra.defaultPrice30
    },
    prices1: {
      plus: cfg.prices1?.plus || TIER_META.plus.defaultPrice1,
      pro: cfg.prices1?.pro || TIER_META.pro.defaultPrice1,
      ultra: cfg.prices1?.ultra || TIER_META.ultra.defaultPrice1
    },
    limits: {
      free: cfg.limits?.free ?? TIER_META.free.defaultLimit,
      plus: cfg.limits?.plus ?? TIER_META.plus.defaultLimit,
      pro: cfg.limits?.pro ?? TIER_META.pro.defaultLimit,
      ultra: cfg.limits?.ultra ?? TIER_META.ultra.defaultLimit
    }
  };
}

async function saveSysCfg(env, sys) {
  await ensureDB(env);
  await env.DB.prepare(`INSERT OR REPLACE INTO sys_settings (k, v) VALUES ('main', ?)`).bind(JSON.stringify(sys)).run();
}

async function getOrCreateUser(env, fromObj, refId = 0) {
  await ensureDB(env);
  const uid = fromObj.id;
  const fullName = `${fromObj.first_name || ""} ${fromObj.last_name || ""}`.trim() || "User";
  const uname = fromObj.username || "";
  const existing = await env.DB.prepare(`SELECT * FROM users WHERE user_id = ?`).bind(uid).first();
  if (!existing) {
    const validRef = refId && Number(refId) !== uid ? Number(refId) : 0;
    await env.DB.prepare(
      `INSERT INTO users (user_id, name, username, ref_by, joined_at) VALUES (?, ?, ?, ?, ?)`
    ).bind(uid, fullName, uname, validRef, Date.now()).run();
    if (validRef) {
      const sys = await getSysCfg(env);
      await env.DB.prepare(`UPDATE users SET balance = COALESCE(balance, 0) + ? WHERE user_id = ?`).bind(sys.ref_bonus, validRef).run();
    }
  } else {
    await env.DB.prepare(`UPDATE users SET name = ?, username = ? WHERE user_id = ?`).bind(fullName, uname, uid).run();
  }
  return env.DB.prepare(`SELECT * FROM users WHERE user_id = ?`).bind(uid).first();
}

async function getUserRow(env, userId) {
  await ensureDB(env);
  return env.DB.prepare(`SELECT * FROM users WHERE user_id = ?`).bind(Number(userId)).first();
}

function resolveUserPlan(userRow) {
  if (Number(userRow?.user_id) === ADMIN_ID) {
    return { tier: "ultra", rank: 3, exp: Infinity, isAdmin: true, meta: TIER_META.ultra };
  }
  if (!userRow || !userRow.tier || userRow.tier === "free" || Number(userRow.tier_exp) <= Date.now()) {
    return { tier: "free", rank: 0, exp: 0, isAdmin: false, meta: TIER_META.free };
  }
  const meta = TIER_META[userRow.tier] || TIER_META.free;
  return { tier: userRow.tier, rank: meta.rank, exp: Number(userRow.tier_exp), isAdmin: false, meta };
}

function canUseTemplate(userPlan, tplObj) {
  if (userPlan.isAdmin) return true;
  const reqMeta = TIER_META[tplObj.tier] || TIER_META.free;
  return userPlan.rank >= reqMeta.rank;
}

function getTplObj(botCfg) {
  return TEMPLATES.find((t) => t.id === botCfg.tpl_id) || TEMPLATES[77];
}

// =========================================================================
// HTTP ENTRYPOINT
// =========================================================================
// Telegram faqat shu Worker manziliga ulanadi.
const TELEGRAM_WORKER_ORIGIN = "https://weathered-term-61c3.bekuzbro.workers.dev";

async function masterWebhookSecret(env) {
  return env.WEBHOOK_SECRET || clientWebhookSecret("telegram-master:" + masterToken(env));
}

async function maintainWebhook(env, force = false) {
  const token = masterToken(env);
  if (!token) throw new Error("MASTER_TOKEN yoki BOT_TOKEN qiymati xato.");
  if (!env.DB) throw new Error("DB bindingini bekuz_db bazasiga ulang.");
  const url = (env.WORKER_ORIGIN || TELEGRAM_WORKER_ORIGIN) + "/master";
  const secret = await masterWebhookSecret(env);
  const fingerprint = await clientWebhookSecret(JSON.stringify([url, secret, token]));
  await ensureDB(env);
  const stored = await env.DB.prepare("SELECT v FROM sys_settings WHERE k='master_webhook_version'").first();
  const info = await tgApi(token, "getWebhookInfo");
  if (!info.ok) throw new Error("Telegram getWebhookInfo: " + info.error_code + ". Faol bot tokenini tekshiring.");
  if (force || stored?.v !== fingerprint || info.result.url !== url) {
    const result = await tgApi(token, "setWebhook", {url, secret_token:secret});
    if (!result.ok) throw new Error("Telegram webhookni qabul qilmadi: " + result.error_code);
    await env.DB.prepare("INSERT OR REPLACE INTO sys_settings(k,v) VALUES('master_webhook_version',?)").bind(fingerprint).run();
    return "✅ Webhook ulandi.";
  }
  return "✅ Webhook ulangan. Navbatdagi xabarlar: " + info.result.pending_update_count;
}

async function reportWebhook(env, chatId, force) {
  let text;
  try { text = await maintainWebhook(env, force); }
  catch { text = "Webhook tekshirilmadi. Cloudflare sozlamalari va bot tokenini tekshiring."; }
  return tgApi(masterToken(env), "sendMessage", {chat_id:chatId, text});
}

export default {
  async scheduled(event, env) {
    await maintainWebhook(env);
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    const workerOrigin = env.WORKER_ORIGIN || TELEGRAM_WORKER_ORIGIN;
    if (url.origin !== workerOrigin) return new Response("Not found", {status:404});
    if (request.method !== "POST") return new Response(null, {status:404});

    const update = await request.json().catch(() => null);
    if (!update) return new Response("OK");

    if (url.pathname === "/master") {
      if (!masterToken(env) || request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== await masterWebhookSecret(env)) return new Response("Forbidden", { status: 403 });
      await handleMasterBot(update, env, workerOrigin);
      return new Response("OK");
    }

    const clientRoute = /^\/client-bot\/(\d+)$/.exec(url.pathname);
    if (clientRoute) {
      await ensureDB(env);
      const row = await env.DB.prepare("SELECT * FROM bots WHERE bot_id = ?").bind(Number(clientRoute[1])).first();
      if (!row || request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== await clientWebhookSecret(row.token)) return new Response("Forbidden", { status: 403 });
      return runtimeCall(env, row, "update", { update });
    }

    if (url.pathname.startsWith("/client/")) {
      await ensureDB(env);
      const clientToken = url.pathname.replace("/client/", "");
      const row = await env.DB.prepare("SELECT * FROM bots WHERE token = ?").bind(clientToken).first();
      return row ? runtimeCall(env, row, "update", { update }) : new Response("Not found", { status: 404 });
    }

    return new Response("OK");
  }
};

async function clientWebhookSecret(token) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function tgApi(token, method, body = {}) {
  if (typeof token === "object") {
    for (const row of body.reply_markup?.inline_keyboard || []) {
      for (const button of row) if (button.callback_data) button.callback_data = token.scope + button.callback_data;
    }
    token = token.value;
  }
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

// =========================================================================
// 1. ASOSIY BUILDER BOT (PRIME ULTIMATE)
// =========================================================================
async function handleMasterBot(update, env, workerOrigin) {
  const msg = update.message;
  const cb = update.callback_query;
  if (msg?.from?.id === ADMIN_ID && msg.chat.type === "private" && msg.text === "/webhook") return reportWebhook(env, msg.chat.id, false);
  if (cb?.from?.id === ADMIN_ID && cb.message?.chat.type === "private" && ["webhook_check", "webhook_reconnect"].includes(cb.data)) {
    await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id:cb.id });
    return reportWebhook(env, cb.message.chat.id, cb.data === "webhook_reconnect");
  }
  const sys = await getSysCfg(env);

  if (cb) {
    const chatId = cb.message.chat.id;
    const userId = cb.from.id;
    const data = cb.data;
    const uRow = await getOrCreateUser(env, cb.from);

    if (sys.maintenance && userId !== ADMIN_ID) {
      await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id, text: "🛠 Maintenance mode", show_alert: true });
      return;
    }

    if (data.startsWith("set_lang:")) {
      const chosen = data.split(":")[1];
      if (LANGS[chosen]) {
        await env.DB.prepare(`UPDATE users SET lang = ? WHERE user_id = ?`).bind(chosen, userId).run();
        await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id, text: LANGS[chosen].name });
        await sendMainMenu(env, chatId, userId, chosen);
        return;
      }
    }

    const lang = uRow.lang || "uz";
    const userPlan = resolveUserPlan(uRow);
    if (data === "my_bots") {
      await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id });
      return sendOwnedBots(env, chatId, userId, lang);
    }

    if (userId === ADMIN_ID) {
      if (data === "adm_panel") {
        await sendSuperAdminPanel(chatId, env, sys);
      } else if (data.startsWith("adm_users:")) {
        await sendAdminUsersList(chatId, env, Number(data.split(":")[1] || 0));
      } else if (data === "adm_search_user") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_search_user' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: "🔍 <b>SQL Bazadan qidirish:</b>\nUser <code>ID</code>, <code>@username</code> yoki <code>ism</code> yozing:",
          parse_mode: "HTML"
        });
      } else if (data.startsWith("adm_uinfo:")) {
        await sendAdminUserCard(chatId, env, data.split(":")[1]);
      } else if (data.startsWith("adm_settier:")) {
        const [, targetId, tier, daysStr] = data.split(":");
        const days = Number(daysStr || 30);
        const tUser = await getUserRow(env, targetId);
        const targetLang = tUser?.lang || "uz";
        if (tier === "free" || days <= 0) {
          await env.DB.prepare(`UPDATE users SET tier = 'free', tier_exp = 0 WHERE user_id = ?`).bind(Number(targetId)).run();
          await tgApi(masterToken(env), "sendMessage", { chat_id: Number(targetId), text: "ℹ️ Tarifingiz FREE holatga o'tkazildi." });
        } else {
          const exp = Date.now() + days * 86400000;
          await env.DB.prepare(`UPDATE users SET tier = ?, tier_exp = ? WHERE user_id = ?`).bind(tier, exp, Number(targetId)).run();
          await tgApi(masterToken(env), "sendMessage", {
            chat_id: Number(targetId),
            text: t(targetLang, "plan_approved", { days, label: TIER_META[tier].label }),
            parse_mode: "HTML"
          });
        }
        await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id, text: `✅ ${tier.toUpperCase()} (${days} kun) berildi!` });
        await sendAdminUserCard(chatId, env, targetId);
        return;
      } else if (data.startsWith("adm_addslot:")) {
        const targetId = Number(data.split(":")[1]);
        await env.DB.prepare(`UPDATE users SET paid_slots = COALESCE(paid_slots, 0) + 1 WHERE user_id = ?`).bind(targetId).run();
        await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id, text: "✅ +1 Bot ulash sloti berildi!" });
        await sendAdminUserCard(chatId, env, targetId);
        return;
      } else if (data.startsWith("adm_addbal:")) {
        const targetId = data.split(":")[1];
        await env.DB.prepare(`UPDATE users SET state = ? WHERE user_id = ?`).bind(`adm_wait_addbal:${targetId}`, userId).run();
        await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: `💰 User <code>${targetId}</code> balansiga qo'shiladigan summani yozing (ayirish uchun <code>-5000</code>):`, parse_mode: "HTML" });
      } else if (data.startsWith("adm_dm:")) {
        const targetId = data.split(":")[1];
        await env.DB.prepare(`UPDATE users SET state = ? WHERE user_id = ?`).bind(`adm_wait_dm:${targetId}`, userId).run();
        await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: `✉️ User <code>${targetId}</code> ga yuboriladigan xabarni yozing:`, parse_mode: "HTML" });
      } else if (data.startsWith("adm_toggleban:")) {
        const targetId = Number(data.split(":")[1]);
        const tUser = await getUserRow(env, targetId);
        const nextBan = tUser?.banned ? 0 : 1;
        await env.DB.prepare(`UPDATE users SET banned = ? WHERE user_id = ?`).bind(nextBan, targetId).run();
        await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id, text: nextBan ? "🚫 Bloklandi!" : "✅ Blokdan chiqarildi!" });
        await sendAdminUserCard(chatId, env, targetId);
        return;
      } else if (data === "adm_set_card") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_card' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "💳 Yangi to'lov kartasi raqami va egasini yuboring:" });
      } else if (data === "adm_set_botfee") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_botfee' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: `🔌 <b>Yangi bot ulash uchun 1 martalik to'lov narxini yuboring</b> (bepul qilish uchun <code>0</code> yozing):\nHozirgi narx: <b>${sys.bot_fee}</b>`,
          parse_mode: "HTML"
        });
      } else if (data === "adm_set_prices30") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_prices30' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: `💰 <b>30 KUNLIK tarif narxlarini yuboring</b> (<code>PLUS | PRO | ULTRA</code>):\nHozirgi: <code>${sys.prices30.plus} | ${sys.prices30.pro} | ${sys.prices30.ultra}</code>`,
          parse_mode: "HTML"
        });
      } else if (data === "adm_set_prices1") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_prices1' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: `⚡ <b>1 KUNLIK tarif narxlarini yuboring</b> (<code>PLUS | PRO | ULTRA</code>):\nHozirgi: <code>${sys.prices1.plus} | ${sys.prices1.pro} | ${sys.prices1.ultra}</code>`,
          parse_mode: "HTML"
        });
      } else if (data === "adm_set_limits") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_limits' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: `📊 <b>Bot limitlarini yuboring</b> (<code>FREE PLUS PRO ULTRA</code>):\nHozirgi: <code>${sys.limits.free} ${sys.limits.plus} ${sys.limits.pro} ${sys.limits.ultra}</code>`,
          parse_mode: "HTML"
        });
      } else if (data === "adm_set_ref") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_ref' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: `💸 <b>Referal bonus va minimal pul yechish summasini yozing</b> (<code>BONUS MIN</code>):\nHozirgi: <code>${sys.ref_bonus} ${sys.ref_min}</code>`,
          parse_mode: "HTML"
        });
      } else if (data === "adm_promos") {
        const resP = await env.DB.prepare(`SELECT * FROM promos WHERE uses_left > 0`).all();
        const pList = (resP.results || []).map((p) => `• <code>${p.code}</code> — ${p.tier.toUpperCase()} (${p.days} kun) | Qoldi: ${p.uses_left} ta`).join("\n") || "Aktiv promokodlar yo'q";
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: `🎟 <b>AKTIV PROMOKODLAR:</b>\n\n${pList}`,
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[{ text: "➕ Yangi promokod yaratish", callback_data: "adm_new_promo" }], [{ text: "🔙 Admin Panel", callback_data: "adm_panel" }]] }
        });
      } else if (data === "adm_new_promo") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_promo' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: "🎟 <b>Yangi promokod formati:</b>\n<code>KOD | TARIF(plus/pro/ultra) | KUN | SONI</code>\nMasalan: <code>PRIME2026 | pro | 7 | 50</code>",
          parse_mode: "HTML"
        });
      } else if (data === "adm_toggle_maint") {
        sys.maintenance = !sys.maintenance;
        await saveSysCfg(env, sys);
        await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id, text: sys.maintenance ? "🛠 Texnik rejim YOQILDI" : "✅ Platforma OCHILDI" });
        await sendSuperAdminPanel(chatId, env, sys);
        return;
      } else if (data === "adm_set_footer") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_footer' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "🏷 Bepul botlar tagidagi reklama matnini yuboring:" });
      } else if (data === "adm_set_sub") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_sub' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "📢 Majburiy kanal (<code>@kanal</code>) yoki o'chirish uchun <code>off</code> yuboring:", parse_mode: "HTML" });
      } else if (data === "adm_all_bots") {
        const resBots = await env.DB.prepare(`SELECT bot_id, username, owner_id FROM bots ORDER BY created_at DESC LIMIT 25`).all();
        const list = (resBots.results || []).map((b, i) => `${i + 1}. @${b.username} (ID: <code>${b.bot_id}</code> | Egasi: <code>${b.owner_id}</code>)`).join("\n") || "Hozircha botlar yo'q";
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_kill_bot' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: `🤖 <b>SQL Bazadagi aktiv botlar:</b>\n${list}\n\nO'chirish uchun Bot ID yuboring:`, parse_mode: "HTML" });
      } else if (data === "adm_broadcast") {
        await env.DB.prepare(`UPDATE users SET state = 'adm_wait_broadcast' WHERE user_id = ?`).bind(userId).run();
        await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "📨 Barcha foydalanuvchilarga yuboriladigan postni (matn, rasm yoki video) yuboring:" });
      } else if (data.startsWith("approve_plan:")) {
        const [, targetId, tier, daysStr] = data.split(":");
        const days = Number(daysStr || 30);
        const tUser = await getUserRow(env, targetId);
        const targetLang = tUser?.lang || "uz";
        const exp = Date.now() + days * 86400000;
        await env.DB.prepare(`UPDATE users SET tier = ?, tier_exp = ? WHERE user_id = ?`).bind(tier, exp, Number(targetId)).run();
        await tgApi(masterToken(env), "editMessageCaption", {
          chat_id: chatId,
          message_id: cb.message.message_id,
          caption: (cb.message.caption || "") + `\n\n✅ <b>TASDIQLANDI: ${tier.toUpperCase()} (${days} kun)</b>`,
          parse_mode: "HTML"
        });
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: Number(targetId),
          text: t(targetLang, "plan_approved", { days, label: TIER_META[tier]?.label || tier.toUpperCase() }),
          parse_mode: "HTML"
        });
      } else if (data.startsWith("approve_slot:")) {
        const targetId = Number(data.split(":")[1]);
        const tUser = await getUserRow(env, targetId);
        const targetLang = tUser?.lang || "uz";
        await env.DB.prepare(`UPDATE users SET paid_slots = COALESCE(paid_slots, 0) + 1 WHERE user_id = ?`).bind(targetId).run();
        await tgApi(masterToken(env), "editMessageCaption", {
          chat_id: chatId,
          message_id: cb.message.message_id,
          caption: (cb.message.caption || "") + `\n\n✅ <b>TASDIQLANDI: +1 BOT ULASH SLOTI</b>`,
          parse_mode: "HTML"
        });
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: targetId,
          text: t(targetLang, "slot_approved"),
          parse_mode: "HTML"
        });
      } else if (data.startsWith("reject_plan:")) {
        const targetId = Number(data.split(":")[1]);
        const tUser = await getUserRow(env, targetId);
        const targetLang = tUser?.lang || "uz";
        await tgApi(masterToken(env), "editMessageCaption", {
          chat_id: chatId,
          message_id: cb.message.message_id,
          caption: (cb.message.caption || "") + "\n\n❌ <b>RAD ETILDI</b>",
          parse_mode: "HTML"
        });
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: targetId,
          text: t(targetLang, "plan_rejected"),
          parse_mode: "HTML"
        });
      } else if (data.startsWith("wd_ok:")) {
        const [, targetIdStr, amtStr] = data.split(":");
        await tgApi(masterToken(env), "editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: "✅ TO'LAB BERILDI", callback_data: "none" }]] } });
        await tgApi(masterToken(env), "sendMessage", { chat_id: Number(targetIdStr), text: `✅ <b>${Number(amtStr).toLocaleString()} so'm</b> yechish so'rovingiz kartangizga o'tkazib berildi!`, parse_mode: "HTML" });
      } else if (data.startsWith("wd_no:")) {
        const [, targetIdStr, amtStr] = data.split(":");
        await env.DB.prepare(`UPDATE users SET balance = COALESCE(balance, 0) + ? WHERE user_id = ?`).bind(Number(amtStr), Number(targetIdStr)).run();
        await tgApi(masterToken(env), "editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: "❌ RAD ETILDI", callback_data: "none" }]] } });
        await tgApi(masterToken(env), "sendMessage", { chat_id: Number(targetIdStr), text: `❌ Pul yechish so'rovingiz rad etildi va <b>${Number(amtStr).toLocaleString()} so'm</b> balansingizga qaytarildi.`, parse_mode: "HTML" });
      }
    }

    if (data === "usr_promo") {
      await env.DB.prepare(`UPDATE users SET state = 'wait_promo_code' WHERE user_id = ?`).bind(userId).run();
      await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "🎟 <b>Promokodingizni kiriting:</b>", parse_mode: "HTML" });
    } else if (data === "usr_ref") {
      const meBot = await tgApi(masterToken(env), "getMe");
      const botUname = meBot.result?.username || "bot";
      const refCntRow = await env.DB.prepare(`SELECT COUNT(*) AS c FROM users WHERE ref_by = ?`).bind(userId).first();
      await tgApi(masterToken(env), "sendMessage", {
        chat_id: chatId,
        text:
          `🔗 <b>HAMKORLIK VA REFERAL DASTURI</b>\n\n` +
          `👥 <b>Taklif qilgan do'stlaringiz:</b> ${refCntRow?.c || 0} ta\n` +
          `💰 <b>Joriy balansingiz:</b> <b>${Number(uRow.balance || 0).toLocaleString()} so'm</b>\n` +
          `🎁 <b>Har bir taklif uchun mukofot:</b> ${sys.ref_bonus.toLocaleString()} so'm\n` +
          `💳 <b>Minimal yechish summasi:</b> ${sys.ref_min.toLocaleString()} so'm\n\n` +
          `📎 <b>Sizning shaxsiy havolangiz:</b>\n<code>https://t.me/${botUname}?start=${userId}</code>`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "💸 Kartaga pul yechish", callback_data: "withdraw_bal" }]] }
      });
    } else if (data === "withdraw_bal") {
      const curBal = Number(uRow.balance || 0);
      if (curBal < sys.ref_min) {
        await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id, text: `⚠️ Minimal yechish summasi: ${sys.ref_min.toLocaleString()} so'm`, show_alert: true });
        return;
      }
      await env.DB.prepare(`UPDATE users SET state = 'wait_withdraw_card' WHERE user_id = ?`).bind(userId).run();
      await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: `💳 <b>${curBal.toLocaleString()} so'm</b> yechish uchun karta raqamingiz va ism-familiyangizni yuboring:`, parse_mode: "HTML" });
    } else if (data.startsWith("choose_plan:")) {
      const [, tier, daysStr] = data.split(":");
      const days = Number(daysStr || 30);
      const meta = TIER_META[tier];
      if (meta && tier !== "free") {
        const price = days === 1 ? sys.prices1[tier] : sys.prices30[tier];
        await env.DB.prepare(`UPDATE users SET state = ? WHERE user_id = ?`).bind(`wait_receipt:${tier}:${days}`, userId).run();
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: t(lang, "send_receipt", {
            label: meta.label,
            days,
            perk: meta.perk,
            limit: sys.limits[tier],
            price,
            card: sys.card
          }),
          parse_mode: "HTML"
        });
      }
    } else if (data === "open_tariffs") {
      await sendTariffsMenu(env, chatId, sys, userPlan, lang);
    } else if (data.startsWith("cfg:")) {
      const botId = Number(data.split(":")[1]);
      const botRow = await env.DB.prepare(`SELECT * FROM bots WHERE bot_id = ? AND owner_id = ?`).bind(botId, userId).first();
      if (!botRow) return;
      const botCfg = JSON.parse(botRow.cfg);
      const curTpl = getTplObj(botCfg);
      await tgApi(masterToken(env), "sendMessage", {
        chat_id: chatId,
        text:
          `⚙️ <b>@${botRow.username}</b> (PRIME Cloud Hosting)\n\n` +
          `🧩 <b>Shablon:</b> #${curTpl.no} ${curTpl.name} (${TIER_META[curTpl.tier].label})\n` +
          `💎 <b>Tarif:</b> ${userPlan.meta.label} (${userPlan.meta.perk})\n\n` +
          `💡 Admin panel: @${botRow.username} -> <code>/admin</code>`,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            ...CATEGORIES.map((c) => [{ text: c.title, callback_data: `tpl_cat:${botId}:${c.key}:0` }]),
            [{ text: "🗑 Delete / O'chirish", callback_data: `del_bot:${botId}` }]
          ]
        }
      });
    } else if (data.startsWith("tpl_cat:")) {
      const [, botId, catKey, pageStr] = data.split(":");
      await sendTemplatePage(env, chatId, botId, catKey, Number(pageStr || 0), userPlan);
    } else if (data.startsWith("pick_tpl:")) {
      const [, botIdStr, tplId] = data.split(":");
      const botId = Number(botIdStr);
      const tplObj = TEMPLATES.find((x) => x.id === tplId);
      const botRow = await env.DB.prepare(`SELECT * FROM bots WHERE bot_id = ? AND owner_id = ?`).bind(botId, userId).first();
      if (!tplObj || !botRow) return;

      if (!canUseTemplate(userPlan, tplObj)) {
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          text: t(lang, "locked_tpl", { no: tplObj.no, name: tplObj.name, req: TIER_META[tplObj.tier].label }),
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[{ text: t(lang, "see_tariffs"), callback_data: "open_tariffs" }]] }
        });
      } else {
        await runtimeCall(env, botRow, "template", { patch: {tpl_id:tplObj.id} });
        await tgApi(masterToken(env), "sendMessage", {
          chat_id: chatId,
          reply_markup: { inline_keyboard: [[{ text: ({uz:"🤖 Botni ochish",ru:"🤖 Открыть бота",en:"🤖 Open bot"})[lang] || "🤖 Botni ochish", url: "https://t.me/" + botRow.username }]] },
          text: t(lang, "tpl_applied", {
            username: botRow.username,
            no: tplObj.no,
            name: tplObj.name,
            label: userPlan.meta.label,
            perk: userPlan.meta.perk
          }),
          parse_mode: "HTML"
        });
      }
    } else if (data.startsWith("del_bot:")) {
      const botId = Number(data.split(":")[1]);
      const ok = await deleteClientBot(env, botId, userId, false);
      await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: ok ? "🗑 Bot o'chirildi / Deleted." : "⚠️ Not found." });
    }

    await tgApi(masterToken(env), "answerCallbackQuery", { callback_query_id: cb.id });
    return;
  }

  if (!msg) return;
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const text = (msg.text || "").trim();

  const refParam = text.startsWith("/start ") ? Number(text.replace("/start ", "").trim()) : 0;
  const uRow = await getOrCreateUser(env, msg.from, refParam);
  if (userId !== ADMIN_ID && uRow.banned) return;

  if (!uRow.lang) {
    await sendLanguagePicker(env, chatId);
    return;
  }
  const lang = uRow.lang;

  if (sys.maintenance && userId !== ADMIN_ID) {
    return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "maint_msg"), parse_mode: "HTML" });
  }

  if (userId !== ADMIN_ID && sys.force_sub) {
    const m = await tgApi(masterToken(env), "getChatMember", { chat_id: sys.force_sub, user_id: userId });
    if (!m.ok || ["left", "kicked"].includes(m.result?.status)) {
      await tgApi(masterToken(env), "sendMessage", {
        chat_id: chatId,
        text: `📢 Subscribe to ${sys.force_sub} first and press /start:`,
        reply_markup: { inline_keyboard: [[{ text: "📢 Subscribe", url: `https://t.me/${sys.force_sub.replace("@", "")}` }]] }
      });
      return;
    }
  }

  const state = uRow.state || "";

  if (userId === ADMIN_ID && state === "adm_wait_broadcast") {
    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    const allU = await env.DB.prepare(`SELECT user_id FROM users`).all();
    let sent = 0;
    let failed = 0;
    for (const row of allU.results || []) {
      const r = await tgApi(masterToken(env), "copyMessage", { chat_id: row.user_id, from_chat_id: chatId, message_id: msg.message_id });
      if (r.ok) sent++;
      else failed++;
    }
    return tgApi(masterToken(env), "sendMessage", {
      chat_id: chatId,
      text: `📨 <b>Rassilka yakunlandi!</b>\n✅ Yetkazildi: <b>${sent} ta</b>\n❌ Bloklagan: <b>${failed} ta</b>`,
      parse_mode: "HTML"
    });
  }

  if (state.startsWith("wait_receipt:") && msg.photo) {
    const [, tier, daysStr] = state.split(":");
    const days = Number(daysStr || 30);
    const photoId = msg.photo[msg.photo.length - 1].file_id;
    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    const price = days === 1 ? sys.prices1[tier] : sys.prices30[tier];

    await tgApi(masterToken(env), "sendPhoto", {
      chat_id: ADMIN_ID,
      photo: photoId,
      caption:
        `💳 <b>YANGI TARIF TO'LOV CHEKI!</b>\n\n` +
        `👤 <b>Mijoz:</b> <a href="tg://user?id=${userId}">${esc(msg.from.first_name)}</a> (@${msg.from.username || "yo'q"})\n` +
        `🆔 <b>ID:</b> <code>${userId}</code>\n` +
        `📦 <b>Tarif:</b> ${TIER_META[tier]?.label || tier.toUpperCase()} — <b>${days} KUN</b> (${price})`,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [
            { text: `✅ ${tier.toUpperCase()} (${days} kun)`, callback_data: `approve_plan:${userId}:${tier}:${days}` },
            { text: "❌ Rad etish", callback_data: `reject_plan:${userId}` }
          ],
          [
            { text: "💎 PLUS 1k", callback_data: `approve_plan:${userId}:plus:1` },
            { text: "🚀 PRO 1k", callback_data: `approve_plan:${userId}:pro:1` },
            { text: "👑 ULTRA 1k", callback_data: `approve_plan:${userId}:ultra:1` }
          ]
        ]
      }
    });
    await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "receipt_sent"), parse_mode: "HTML" });
    return;
  }

  if (state === "wait_slot_receipt" && msg.photo) {
    const photoId = msg.photo[msg.photo.length - 1].file_id;
    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    await tgApi(masterToken(env), "sendPhoto", {
      chat_id: ADMIN_ID,
      photo: photoId,
      caption:
        `🔌 <b>YANGI BOT ULASH TO'LOV CHEKI!</b>\n\n` +
        `👤 <b>Mijoz:</b> <a href="tg://user?id=${userId}">${esc(msg.from.first_name)}</a> (@${msg.from.username || "yo'q"})\n` +
        `🆔 <b>ID:</b> <code>${userId}</code>\n` +
        `💰 <b>Bir martalik ulash narxi:</b> ${sys.bot_fee}`,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [[
          { text: "✅ +1 Bot Slotini Berish", callback_data: `approve_slot:${userId}` },
          { text: "❌ Rad etish", callback_data: `reject_plan:${userId}` }
        ]]
      }
    });
    await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "receipt_sent"), parse_mode: "HTML" });
    return;
  }

  if (state === "wait_support_msg" && text) {
    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    await tgApi(masterToken(env), "sendMessage", {
      chat_id: ADMIN_ID,
      text: `🆘 <b>Yangi murojaat</b> [UID:${userId}]\n👤 ${esc(msg.from.first_name)} (@${msg.from.username || "yo'q"}):\n\n${esc(text)}\n\n<i>Javob uchun Reply qiling.</i>`,
      parse_mode: "HTML"
    });
    await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "help_sent") });
    return;
  }

  if (state === "wait_promo_code" && text) {
    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    const code = text.toUpperCase();
    const pRow = await env.DB.prepare(`SELECT * FROM promos WHERE code = ? AND uses_left > 0`).bind(code).first();
    if (!pRow) {
      return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "❌ <b>Promokod yaroqsiz yoki tugagan!</b>", parse_mode: "HTML" });
    }
    const claimed = await env.DB.prepare(`SELECT 1 FROM promo_claims WHERE code = ? AND user_id = ?`).bind(code, userId).first();
    if (claimed) {
      return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "⚠️ Siz ushbu promokoddan avval foydalangansiz!" });
    }
    const exp = Date.now() + Number(pRow.days) * 86400000;
    await env.DB.batch([
      env.DB.prepare(`INSERT INTO promo_claims (code, user_id) VALUES (?, ?)`).bind(code, userId),
      env.DB.prepare(`UPDATE promos SET uses_left = uses_left - 1 WHERE code = ?`).bind(code),
      env.DB.prepare(`UPDATE users SET tier = ?, tier_exp = ? WHERE user_id = ?`).bind(pRow.tier, exp, userId)
    ]);
    return tgApi(masterToken(env), "sendMessage", {
      chat_id: chatId,
      text: `🎉 <b>Promokod muvaffaqiyatli faollashtirildi!</b>\nSizga <b>${pRow.days} kunlik ${TIER_META[pRow.tier]?.label || pRow.tier.toUpperCase()}</b> tarifi berildi!`,
      parse_mode: "HTML"
    });
  }

  if (state === "wait_withdraw_card" && text) {
    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    const curBal = Number(uRow.balance || 0);
    if (curBal < sys.ref_min) return;
    await env.DB.prepare(`UPDATE users SET balance = 0 WHERE user_id = ?`).bind(userId).run();
    await tgApi(masterToken(env), "sendMessage", {
      chat_id: ADMIN_ID,
      text: `💸 <b>PUL YECHISH SO'ROVI!</b>\n\n👤 ${esc(msg.from.first_name)} (ID: <code>${userId}</code>)\n💰 <b>Summa:</b> ${curBal.toLocaleString()} so'm\n💳 <b>Karta:</b> <code>${esc(text)}</code>`,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [[
          { text: "✅ To'landi", callback_data: `wd_ok:${userId}:${curBal}` },
          { text: "❌ Rad etish", callback_data: `wd_no:${userId}:${curBal}` }
        ]]
      }
    });
    return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "✅ Pul yechish so'rovingiz adminga yuborildi! Tez orada kartangizga tushiriladi." });
  }

  if (userId === ADMIN_ID && msg.reply_to_message && text) {
    const m = (msg.reply_to_message.text || "").match(/\[UID:(\d+)\]/);
    if (m) {
      const r = await tgApi(masterToken(env), "sendMessage", { chat_id: Number(m[1]), text: `💬 <b>Admin:</b>\n\n${esc(text)}`, parse_mode: "HTML" });
      await tgApi(masterToken(env), "sendMessage", {
        chat_id: chatId,
        text: r.ok ? `✅ Javob ID <code>${m[1]}</code> ga yuborildi!` : "⚠️ Foydalanuvchi botni bloklagan.",
        parse_mode: "HTML"
      });
      return;
    }
  }

  if (!text) return;

  if (userId === ADMIN_ID && state) {
    let report = "";

    if (state === "adm_wait_search_user") {
      await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
      const q = `%${text.replace("@", "")}%`;
      const res = await env.DB.prepare(
        `SELECT * FROM users WHERE CAST(user_id AS TEXT) LIKE ? OR username LIKE ? OR name LIKE ? LIMIT 15`
      ).bind(q, q, q).all();
      const matches = res.results || [];
      if (!matches.length) {
        return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: `⚠️ «<b>${esc(text)}</b>» bo'yicha SQL bazadan foydalanuvchi topilmadi.`, parse_mode: "HTML" });
      }
      if (matches.length === 1) {
        return sendAdminUserCard(chatId, env, matches[0].user_id);
      }
      return tgApi(masterToken(env), "sendMessage", {
        chat_id: chatId,
        text: `🔍 <b>Topilgan foydalanuvchilar (${matches.length} ta):</b>`,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: matches.map((u) => [{
            text: `${u.name} (${u.username ? "@" + u.username : u.user_id})`,
            callback_data: `adm_uinfo:${u.user_id}`
          }])
        }
      });
    } else if (state.startsWith("adm_wait_addbal:")) {
      const targetId = Number(state.split(":")[1]);
      const delta = Number(text.replace(/\s+/g, ""));
      await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
      if (isNaN(delta)) return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "❌ Raqam kiriting." });
      await env.DB.prepare(`UPDATE users SET balance = MAX(0, COALESCE(balance, 0) + ?) WHERE user_id = ?`).bind(delta, targetId).run();
      await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: `✅ User <code>${targetId}</code> balansiga <b>${delta.toLocaleString()} so'm</b> o'zgartirish kiritildi.`, parse_mode: "HTML" });
      return sendAdminUserCard(chatId, env, targetId);
    } else if (state.startsWith("adm_wait_dm:")) {
      const targetId = Number(state.split(":")[1]);
      await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
      const r = await tgApi(masterToken(env), "sendMessage", { chat_id: targetId, text: `📩 <b>Admin xabari:</b>\n\n${esc(text)}`, parse_mode: "HTML" });
      return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: r.ok ? "✅ Xabar yetkazildi!" : "⚠️ User botni bloklagan." });
    } else if (state === "adm_wait_promo") {
      const [codeRaw, tierRaw, daysRaw, usesRaw] = text.split("|").map((s) => s.trim());
      const tier = (tierRaw || "").toLowerCase();
      const days = Number(daysRaw);
      const uses = Number(usesRaw);
      if (!codeRaw || !["plus", "pro", "ultra"].includes(tier) || isNaN(days) || isNaN(uses)) {
        await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
        return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "❌ Format: <code>PRIME2026 | pro | 7 | 50</code>", parse_mode: "HTML" });
      }
      await env.DB.prepare(`INSERT OR REPLACE INTO promos (code, tier, days, uses_left) VALUES (?, ?, ?, ?)`).bind(codeRaw.toUpperCase(), tier, days, uses).run();
      report = `🎟 <b>Promokod yaratildi:</b> <code>${codeRaw.toUpperCase()}</code> (${tier.toUpperCase()}, ${days} kun, ${uses} ta)`;
    } else if (state === "adm_wait_ref") {
      const [rb, rm] = text.split(/\s+/).map(Number);
      if (isNaN(rb) || isNaN(rm)) {
        await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
        return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "❌ Format: <code>1000 15000</code>", parse_mode: "HTML" });
      }
      sys.ref_bonus = rb;
      sys.ref_min = rm;
      await saveSysCfg(env, sys);
      report = `💸 <b>Referal sozlamalari saqlandi:</b> Bonus ${rb.toLocaleString()} so'm | Min yechish ${rm.toLocaleString()} so'm`;
    } else if (state === "adm_wait_card") {
      sys.card = text;
      await saveSysCfg(env, sys);
      report = `💳 <b>To'lov kartasi yangilandi:</b>\n<code>${esc(sys.card)}</code>`;
    } else if (state === "adm_wait_botfee") {
      sys.bot_fee = text === "0" ? "0" : text;
      await saveSysCfg(env, sys);
      report = sys.bot_fee === "0"
        ? "🔌 <b>Bot ulash to'lovi o'chirildi (Bepul).</b>"
        : `🔌 <b>Bir martalik bot ulash narxi saqlandi:</b> <b>${esc(sys.bot_fee)}</b>`;
    } else if (state === "adm_wait_prices30") {
      const parts = text.split("|").map((s) => s.trim());
      if (parts.length < 3) {
        await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
        return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "❌ Format: <code>15 000 so'm | 25 000 so'm | 45 000 so'm</code>", parse_mode: "HTML" });
      }
      [sys.prices30.plus, sys.prices30.pro, sys.prices30.ultra] = parts;
      await saveSysCfg(env, sys);
      report = `💰 <b>30 kunlik narxlar yangilandi:</b> PLUS ${sys.prices30.plus} | PRO ${sys.prices30.pro} | ULTRA ${sys.prices30.ultra}`;
    } else if (state === "adm_wait_prices1") {
      const parts = text.split("|").map((s) => s.trim());
      if (parts.length < 3) {
        await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
        return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "❌ Format: <code>2 000 so'm | 4 000 so'm | 7 000 so'm</code>", parse_mode: "HTML" });
      }
      [sys.prices1.plus, sys.prices1.pro, sys.prices1.ultra] = parts;
      await saveSysCfg(env, sys);
      report = `⚡ <b>1 kunlik narxlar yangilandi:</b> PLUS ${sys.prices1.plus} | PRO ${sys.prices1.pro} | ULTRA ${sys.prices1.ultra}`;
    } else if (state === "adm_wait_limits") {
      const nums = text.split(/\s+/).map(Number);
      if (nums.length < 4 || nums.some((n) => isNaN(n) || n < 0)) {
        await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
        return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "❌ Format: <code>2 5 15 50</code>", parse_mode: "HTML" });
      }
      [sys.limits.free, sys.limits.plus, sys.limits.pro, sys.limits.ultra] = nums;
      await saveSysCfg(env, sys);
      report = `📊 <b>Limitlar yangilandi:</b> FREE ${nums[0]} | PLUS ${nums[1]} | PRO ${nums[2]} | ULTRA ${nums[3]}`;
    } else if (state === "adm_wait_footer") {
      sys.ad_footer = text;
      await saveSysCfg(env, sys);
      report = `🏷 <b>Reklama matni yangilandi:</b>\n<i>${esc(sys.ad_footer)}</i>`;
    } else if (state === "adm_wait_sub") {
      sys.force_sub = text.toLowerCase() === "off" ? "" : (text.startsWith("@") ? text : `@${text}`);
      await saveSysCfg(env, sys);
      report = sys.force_sub ? `📢 <b>Majburiy obuna kanali o'rnatildi:</b> ${sys.force_sub}` : `📢 <b>Majburiy obuna o'chirildi.</b>`;
    } else if (state === "adm_wait_kill_bot") {
      const ok = await deleteClientBot(env, Number(text), null, true);
      report = ok ? `🗑 <b>Bot (ID: <code>${esc(text)}</code>) SQL bazadan o'chirildi.</b>` : `⚠️ <b>ID <code>${esc(text)}</code> topilmadi.</b>`;
    }

    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    await tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: report, parse_mode: "HTML" });
    return;
  }

  if (text === "/start" || text.startsWith("/start ")) {
    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    await sendMainMenu(env, chatId, userId, lang);
    return;
  }

  if (text === "/admin" && userId === ADMIN_ID) {
    await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    await sendSuperAdminPanel(chatId, env, sys);
    return;
  }

  if ([LANGS.uz.btn_lang, LANGS.ru.btn_lang, LANGS.en.btn_lang].includes(text)) {
    return sendLanguagePicker(env, chatId);
  }

  if ([LANGS.uz.btn_add, LANGS.ru.btn_add, LANGS.en.btn_add].includes(text)) {
    const plan = resolveUserPlan(uRow);
    const cntRow = await env.DB.prepare(`SELECT COUNT(*) AS cnt FROM bots WHERE owner_id = ?`).bind(userId).first();
    const curCount = Number(cntRow?.cnt || 0);
    const limit = sys.limits[plan.tier] ?? sys.limits.free;

    if (curCount >= limit) {
      return tgApi(masterToken(env), "sendMessage", {
        chat_id: chatId,
        text: t(lang, "limit_hit", { count: curCount, limit }),
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: t(lang, "see_tariffs"), callback_data: "open_tariffs" }]] }
      });
    }

    const feeActive = sys.bot_fee && sys.bot_fee !== "0" && userId !== ADMIN_ID;
    if (feeActive && Number(uRow.paid_slots || 0) <= 0) {
      await env.DB.prepare(`UPDATE users SET state = 'wait_slot_receipt' WHERE user_id = ?`).bind(userId).run();
      return tgApi(masterToken(env), "sendMessage", {
        chat_id: chatId,
        text: t(lang, "need_slot_pay", { fee: sys.bot_fee, card: sys.card }),
        parse_mode: "HTML"
      });
    }

    await env.DB.prepare(`UPDATE users SET state = 'wait_token' WHERE user_id = ?`).bind(userId).run();
    return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "send_token"), parse_mode: "HTML" });
  }

  if ([LANGS.uz.btn_my, LANGS.ru.btn_my, LANGS.en.btn_my].includes(text)) {
    return sendOwnedBots(env, chatId, userId, lang);
  }

  if ([LANGS.uz.btn_tpl, LANGS.ru.btn_tpl, LANGS.en.btn_tpl].includes(text)) {
    const lines = CATEGORIES.map((c) => `• <b>${c.title}</b>`).join("\n");
    return tgApi(masterToken(env), "sendMessage", {
      chat_id: chatId,
      text: `🧩 <b>101 PRIME TEMPLATES:</b>\n\n${lines}`,
      parse_mode: "HTML"
    });
  }

  if ([LANGS.uz.btn_tariffs, LANGS.ru.btn_tariffs, LANGS.en.btn_tariffs].includes(text)) {
    return sendTariffsMenu(env, chatId, sys, resolveUserPlan(uRow), lang);
  }

  if ([LANGS.uz.btn_prof, LANGS.ru.btn_prof, LANGS.en.btn_prof].includes(text)) {
    const plan = resolveUserPlan(uRow);
    const cntRow = await env.DB.prepare(`SELECT COUNT(*) AS cnt FROM bots WHERE owner_id = ?`).bind(userId).first();
    const curCount = Number(cntRow?.cnt || 0);
    const limit = sys.limits[plan.tier] ?? sys.limits.free;
    const expStr = plan.isAdmin ? "∞" : (plan.exp > 0 ? new Date(plan.exp).toLocaleString("uz-UZ") : "∞");
    return tgApi(masterToken(env), "sendMessage", {
      chat_id: chatId,
      text:
        `👤 <b>PROFILE (PRIME SQL)</b>\n\n` +
        `🆔 <b>ID:</b> <code>${userId}</code>\n` +
        `🌐 <b>Language:</b> ${LANGS[lang].name}\n` +
        `💎 <b>Plan:</b> <b>${plan.meta.label}</b> (${plan.meta.perk})\n` +
        `⏳ <b>Expires:</b> ${expStr}\n` +
        `🤖 <b>Bots:</b> ${curCount} / ${limit}\n` +
        `🔌 <b>Paid Bot Slots:</b> ${Number(uRow.paid_slots || 0)}\n` +
        `💰 <b>Affiliate Balance:</b> ${Number(uRow.balance || 0).toLocaleString()} so'm`,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [[
          { text: "🎟 Promokod", callback_data: "usr_promo" },
          { text: "🔗 Referal & Pul yechish", callback_data: "usr_ref" }
        ]]
      }
    });
  }

  if ([LANGS.uz.btn_stat, LANGS.ru.btn_stat, LANGS.en.btn_stat].includes(text)) {
    const uCnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM users`).first();
    const bCnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM bots`).first();
    const oCnt = await env.DB.prepare(`SELECT (SELECT COUNT(*) FROM bot_orders) + COALESCE((SELECT SUM(order_count) FROM bots),0) AS c`).first();
    return tgApi(masterToken(env), "sendMessage", {
      chat_id: chatId,
      text:
        `📊 <b>PRIME CLOUD SQL STATISTICS</b>\n\n` +
        `👥 <b>Users:</b> ${uCnt?.c || 0}\n` +
        `🤖 <b>24/7 Hosted Bots:</b> ${bCnt?.c || 0}\n` +
        `📦 <b>Processed Orders/Leads:</b> ${oCnt?.c || 0}\n` +
        `🧩 <b>PRIME Templates:</b> ${TEMPLATES.length}\n` +
        `🗄 <b>Database:</b> Cloudflare D1 SQL (100% Online)`,
      parse_mode: "HTML"
    });
  }

  if ([LANGS.uz.btn_guide, LANGS.ru.btn_guide, LANGS.en.btn_guide].includes(text)) {
    return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "guide_text"), parse_mode: "HTML" });
  }

  if ([LANGS.uz.btn_help, LANGS.ru.btn_help, LANGS.en.btn_help].includes(text)) {
    await env.DB.prepare(`UPDATE users SET state = 'wait_support_msg' WHERE user_id = ?`).bind(userId).run();
    return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "help_prompt") });
  }

  if (text === LANGS.uz.btn_admin && userId === ADMIN_ID) {
    return sendSuperAdminPanel(chatId, env, sys);
  }

  if (state === "wait_token") {
    if (text === masterToken(env) || !/^\d+:[A-Za-z0-9_-]+$/.test(text)) return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "invalid_token"), parse_mode: "HTML" });
    const me = await tgApi(text, "getMe");
    if (!me.ok) {
      return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "invalid_token"), parse_mode: "HTML" });
    }
    const existing = await env.DB.prepare("SELECT owner_id FROM bots WHERE bot_id = ?").bind(me.result.id).first();
    if (existing && Number(existing.owner_id) !== userId) return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "Bu bot boshqa hisobga ulangan." });
    const wh = await tgApi(text, "setWebhook", { url: `${workerOrigin}/client-bot/${me.result.id}`, secret_token: await clientWebhookSecret(text) });
    if (!wh.ok) {
      return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "❌ Telegram API error. Try again." });
    }

    const botInfo = me.result;
    const botCfg = initialConfig(botInfo, userId);

    const inserted = await env.DB.prepare(
      `INSERT INTO bots (bot_id, username, token, owner_id, cfg, created_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(bot_id) DO NOTHING`
    ).bind(botInfo.id, botInfo.username, text, userId, JSON.stringify(botCfg), Date.now()).run();

    if (!inserted.meta.changes) {
      const refreshed = await env.DB.prepare("UPDATE bots SET username = ?, token = ? WHERE bot_id = ? AND owner_id = ?").bind(botInfo.username, text, botInfo.id, userId).run();
      await env.DB.prepare("UPDATE users SET state = '' WHERE user_id = ?").bind(userId).run();
      return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: refreshed.meta.changes ? "Bot qayta ulandi. Sozlamalar saqlandi." : "Bu bot boshqa hisobga ulangan." });
    }
    const feeActive = sys.bot_fee && sys.bot_fee !== "0" && userId !== ADMIN_ID;
    if (feeActive) {
      await env.DB.prepare(`UPDATE users SET paid_slots = MAX(0, COALESCE(paid_slots, 0) - 1), state = '' WHERE user_id = ?`).bind(userId).run();
    } else {
      await env.DB.prepare(`UPDATE users SET state = '' WHERE user_id = ?`).bind(userId).run();
    }

    return tgApi(masterToken(env), "sendMessage", {
      chat_id: chatId,
      reply_markup: { inline_keyboard: [[{ text: t(lang, "btn_my"), callback_data: "my_bots" }]] },
      text: t(lang, "bot_connected", { username: botInfo.username }),
      parse_mode: "HTML"
    });
  }
}

async function sendLanguagePicker(env, chatId) {
  return tgApi(masterToken(env), "sendMessage", {
    chat_id: chatId,
    text: LANGS.uz.choose_lang,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [[
        { text: "🇺🇿 O'zbekcha", callback_data: "set_lang:uz" },
        { text: "🇷🇺 Русский", callback_data: "set_lang:ru" },
        { text: "🇬🇧 English", callback_data: "set_lang:en" }
      ]]
    }
  });
}

async function sendOwnedBots(env, chatId, userId, lang) {
  const resBots = await env.DB.prepare(`SELECT bot_id, username FROM bots WHERE owner_id = ? ORDER BY created_at DESC`).bind(userId).all();
  const userBots = resBots.results || [];
  if (!userBots.length) return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: t(lang, "no_bots") });
  return tgApi(masterToken(env), "sendMessage", {
    chat_id: chatId,
    text: t(lang, "your_bots"),
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: userBots.map((b) => [{ text: `🤖 @${b.username}`, callback_data: `cfg:${b.bot_id}` }]) }
  });
}

async function sendMainMenu(env, chatId, userId, lang) {
  const kb = [
    [{ text: t(lang, "btn_add") }, { text: t(lang, "btn_my") }],
    [{ text: t(lang, "btn_tpl") }, { text: t(lang, "btn_tariffs") }],
    [{ text: t(lang, "btn_prof") }, { text: t(lang, "btn_stat") }],
    [{ text: t(lang, "btn_guide") }, { text: t(lang, "btn_help") }],
    [{ text: t(lang, "btn_lang") }]
  ];
  if (userId === ADMIN_ID) kb.push([{ text: LANGS.uz.btn_admin }]);
  return tgApi(masterToken(env), "sendMessage", {
    chat_id: chatId,
    text: t(lang, "welcome"),
    parse_mode: "HTML",
    reply_markup: { keyboard: kb, resize_keyboard: true }
  });
}

async function sendTariffsMenu(env, chatId, sys, plan, lang) {
  return tgApi(masterToken(env), "sendMessage", {
    chat_id: chatId,
    text:
      `💎 <b>TARIFLAR (1 KUNLIK VA 30 KUNLIK)</b>\n` +
      `Joriy tarif: <b>${plan.meta.label}</b>\n\n` +
      `🆓 <b>FREE (0):</b> ${sys.limits.free} bot • ${TIER_META.free.perk}\n\n` +
      `💎 <b>PLUS:</b> 1 kun — <b>${sys.prices1.plus}</b> | 30 kun — <b>${sys.prices30.plus}</b>\n` +
      `• ${sys.limits.plus} bot • ${TIER_META.plus.perk}\n\n` +
      `🚀 <b>PRO:</b> 1 kun — <b>${sys.prices1.pro}</b> | 30 kun — <b>${sys.prices30.pro}</b>\n` +
      `• ${sys.limits.pro} bot • ${TIER_META.pro.perk}\n\n` +
      `👑 <b>ULTRA PROMAX:</b> 1 kun — <b>${sys.prices1.ultra}</b> | 30 kun — <b>${sys.prices30.ultra}</b>\n` +
      `• ${sys.limits.ultra} bot • ${TIER_META.ultra.perk}`,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          { text: `💎 PLUS 1 kun (${sys.prices1.plus})`, callback_data: "choose_plan:plus:1" },
          { text: `💎 PLUS 30 kun (${sys.prices30.plus})`, callback_data: "choose_plan:plus:30" }
        ],
        [
          { text: `🚀 PRO 1 kun (${sys.prices1.pro})`, callback_data: "choose_plan:pro:1" },
          { text: `🚀 PRO 30 kun (${sys.prices30.pro})`, callback_data: "choose_plan:pro:30" }
        ],
        [
          { text: `👑 ULTRA 1 kun (${sys.prices1.ultra})`, callback_data: "choose_plan:ultra:1" },
          { text: `👑 ULTRA 30 kun (${sys.prices30.ultra})`, callback_data: "choose_plan:ultra:30" }
        ]
      ]
    }
  });
}

async function sendAdminUsersList(chatId, env, page) {
  await ensureDB(env);
  const cntRow = await env.DB.prepare(`SELECT COUNT(*) AS c FROM users`).first();
  const total = Number(cntRow?.c || 0);
  const perPage = 10;
  const maxPage = Math.max(0, Math.ceil(total / perPage) - 1);
  const safePage = Math.min(Math.max(0, page), maxPage);
  const res = await env.DB.prepare(`SELECT * FROM users ORDER BY joined_at DESC LIMIT ? OFFSET ?`).bind(perPage, safePage * perPage).all();
  const chunk = res.results || [];

  if (!chunk.length) {
    return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "📭 SQL bazada hali foydalanuvchilar yo'q." });
  }

  const rows = chunk.map((u) => {
    const p = resolveUserPlan(u);
    return [{
      text: `${u.name} (${u.username ? "@" + u.username : u.user_id}) • ${p.tier.toUpperCase()}`,
      callback_data: `adm_uinfo:${u.user_id}`
    }];
  });

  const nav = [];
  if (safePage > 0) nav.push({ text: "⬅️ Oldingi", callback_data: `adm_users:${safePage - 1}` });
  if (safePage < maxPage) nav.push({ text: "Keyingi ➡️", callback_data: `adm_users:${safePage + 1}` });
  if (nav.length) rows.push(nav);
  rows.push([{ text: "🔍 Qidirish", callback_data: "adm_search_user" }, { text: "🔙 Admin Panel", callback_data: "adm_panel" }]);

  return tgApi(masterToken(env), "sendMessage", {
    chat_id: chatId,
    text: `👥 <b>SQL Foydalanuvchilar (${total} ta)</b> — Sahifa ${safePage + 1}/${maxPage + 1}:`,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: rows }
  });
}

async function sendAdminUserCard(chatId, env, targetId) {
  const u = await getUserRow(env, targetId);
  if (!u) return tgApi(masterToken(env), "sendMessage", { chat_id: chatId, text: "⚠️ User topilmadi." });
  const plan = resolveUserPlan(u);
  const botsRes = await env.DB.prepare(`SELECT username FROM bots WHERE owner_id = ?`).bind(Number(targetId)).all();
  const userBots = botsRes.results || [];
  const expStr = plan.isAdmin ? "Cheksiz" : (plan.exp > 0 ? new Date(plan.exp).toLocaleString("uz-UZ") : "Yo'q");

  return tgApi(masterToken(env), "sendMessage", {
    chat_id: chatId,
    text:
      `👤 <b>PRIME USER KARTOCHKASI</b>\n\n` +
      `📛 <b>Ism:</b> ${esc(u.name)}\n` +
      `🔗 <b>Username:</b> ${u.username ? "@" + u.username : "yo'q"}\n` +
      `🆔 <b>ID:</b> <code>${u.user_id}</code>\n` +
      `💎 <b>Tarif:</b> <b>${plan.meta.label}</b> (Tugash: ${expStr})\n` +
      `🔌 <b>Bot slotlari:</b> ${u.paid_slots || 0} ta | 💰 <b>Balans:</b> ${Number(u.balance || 0).toLocaleString()} so'm\n` +
      `🤖 <b>Botlari (${userBots.length} ta):</b> ${userBots.map((b) => "@" + b.username).join(", ") || "yo'q"}\n` +
      `🛡 <b>Holat:</b> ${u.banned ? "🚫 Bloklangan" : "✅ Aktiv"}`,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          { text: "💎 PLUS (1k)", callback_data: `adm_settier:${u.user_id}:plus:1` },
          { text: "🚀 PRO (1k)", callback_data: `adm_settier:${u.user_id}:pro:1` },
          { text: "👑 ULTRA (1k)", callback_data: `adm_settier:${u.user_id}:ultra:1` }
        ],
        [
          { text: "💎 PLUS (30k)", callback_data: `adm_settier:${u.user_id}:plus:30` },
          { text: "🚀 PRO (30k)", callback_data: `adm_settier:${u.user_id}:pro:30` },
          { text: "👑 ULTRA (30k)", callback_data: `adm_settier:${u.user_id}:ultra:30` }
        ],
        [
          { text: "🔌 +1 Bot Sloti", callback_data: `adm_addslot:${u.user_id}` },
          { text: "💰 +/- Balans", callback_data: `adm_addbal:${u.user_id}` },
          { text: "✉️ DM Xabar", callback_data: `adm_dm:${u.user_id}` }
        ],
        [
          { text: "🆓 FREE qilish", callback_data: `adm_settier:${u.user_id}:free:0` },
          { text: u.banned ? "✅ Blokdan ochish" : "🚫 Bloklash", callback_data: `adm_toggleban:${u.user_id}` },
          { text: "👥 Ro'yxat", callback_data: "adm_users:0" }
        ]
      ]
    }
  });
}

async function sendSuperAdminPanel(chatId, env, sys) {
  await ensureDB(env);
  const uCnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM users`).first();
  const bCnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM bots`).first();
  const paidCnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM users WHERE tier != 'free' AND tier_exp > ?`).bind(Date.now()).first();
  return tgApi(masterToken(env), "sendMessage", {
    chat_id: chatId,
    text:
      `👑 <b>BEKUZ PRIME ULTIMATE SUPER ADMIN</b>\n\n` +
      `👥 Userlar: <b>${uCnt?.c || 0}</b> (Pullik: <b>${paidCnt?.c || 0}</b>) | 🤖 Botlar: <b>${bCnt?.c || 0}</b>\n` +
      `🛠 Texnik rejim: <b>${sys.maintenance ? "🔴 YOQILGAN" : "🟢 OCHIQ"}</b>\n` +
      `💳 Karta: <code>${esc(sys.card)}</code>\n` +
      `🔌 Bot ulash (1 martalik): <b>${sys.bot_fee === "0" ? "Bepul" : esc(sys.bot_fee)}</b>\n` +
      `⚡ 1 kunlik: PLUS <b>${sys.prices1.plus}</b> | PRO <b>${sys.prices1.pro}</b> | ULTRA <b>${sys.prices1.ultra}</b>\n` +
      `💰 30 kunlik: PLUS <b>${sys.prices30.plus}</b> | PRO <b>${sys.prices30.pro}</b> | ULTRA <b>${sys.prices30.ultra}</b>\n` +
      `📊 Limitlar: FREE <b>${sys.limits.free}</b> | PLUS <b>${sys.limits.plus}</b> | PRO <b>${sys.limits.pro}</b> | ULTRA <b>${sys.limits.ultra}</b>\n` +
      `💸 Referal: Bonus <b>${sys.ref_bonus}</b> | Min yechish <b>${sys.ref_min}</b>`,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [{ text: "🔎 Webhook holati", callback_data: "webhook_check" }, { text: "🔄 Webhookni qayta ulash", callback_data: "webhook_reconnect" }],
        [{ text: "👥 Foydalanuvchilar", callback_data: "adm_users:0" }, { text: "🔍 User qidirish", callback_data: "adm_search_user" }],
        [{ text: "💳 Karta", callback_data: "adm_set_card" }, { text: "🔌 Bot ulash narxi", callback_data: "adm_set_botfee" }],
        [{ text: "⚡ 1 kunlik narxlar", callback_data: "adm_set_prices1" }, { text: "💰 30 kunlik narxlar", callback_data: "adm_set_prices30" }],
        [{ text: "📊 Tarif Limitlari", callback_data: "adm_set_limits" }, { text: "🎟 Promokodlar", callback_data: "adm_promos" }],
        [{ text: "💸 Referal sozlama", callback_data: "adm_set_ref" }, { text: "🏷 Reklama matni", callback_data: "adm_set_footer" }],
        [{ text: "📢 Majburiy kanal", callback_data: "adm_set_sub" }, { text: "🤖 Barcha botlar", callback_data: "adm_all_bots" }],
        [{ text: sys.maintenance ? "🟢 Saytni ochish" : "🛠 Texnik rejim", callback_data: "adm_toggle_maint" }, { text: "📨 Rassilka", callback_data: "adm_broadcast" }]
      ]
    }
  });
}

async function sendTemplatePage(env, chatId, botId, catKey, page, userPlan) {
  const catTpls = TEMPLATES.filter((t) => t.cat === catKey);
  const perPage = 8;
  const maxPage = Math.max(0, Math.ceil(catTpls.length / perPage) - 1);
  const safePage = Math.min(Math.max(0, page), maxPage);
  const chunk = catTpls.slice(safePage * perPage, safePage * perPage + perPage);
  const catInfo = CATEGORIES.find((c) => c.key === catKey);

  const rows = chunk.map((t) => [{
    text: `${canUseTemplate(userPlan, t) ? "✅" : "🔒"} #${t.no} ${t.name} [${t.tier.toUpperCase()}]`,
    callback_data: `pick_tpl:${botId}:${t.id}`
  }]);

  const nav = [];
  if (safePage > 0) nav.push({ text: "⬅️", callback_data: `tpl_cat:${botId}:${catKey}:${safePage - 1}` });
  if (safePage < maxPage) nav.push({ text: "➡️", callback_data: `tpl_cat:${botId}:${catKey}:${safePage + 1}` });
  if (nav.length) rows.push(nav);
  rows.push([{ text: "🔙 Back", callback_data: `cfg:${botId}` }]);

  return tgApi(masterToken(env), "sendMessage", {
    chat_id: chatId,
    text: `🧩 <b>${catInfo?.title || "Templates"}</b> (${safePage + 1}/${maxPage + 1}):`,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: rows }
  });
}

async function deleteClientBot(env, botId, userId, forceAdmin) {
  await ensureDB(env);
  const botRow = await env.DB.prepare(`SELECT * FROM bots WHERE bot_id = ?`).bind(Number(botId)).first();
  if (!botRow) return false;
  if (!forceAdmin && Number(botRow.owner_id) !== Number(userId)) return false;
  await tgApi(botRow.token, "deleteWebhook");
  await env.DB.batch(["bot_users", "bot_orders", "bots"].map(table => env.DB.prepare("DELETE FROM " + table + " WHERE bot_id = ?").bind(Number(botId))));
  await runtimeCall(env, botRow, "purge");
  return true;
}

// =========================================================================
// 2. MIJOZ BOTLARI (PRIME ULTIMATE — 11 TA MUKAMMAL DVIGATEL)
// =========================================================================

function adminToolFits(engine, action) {
  const tools = {
    ba_add_prod:["market","booking","donat"], ba_edit_prod:["market","booking","donat"], ba_del_prod:["market","booking","donat"],
    ba_add_media:["media"], ba_add_quiz:["quiz"], ba_clear_quiz:["quiz"], ba_add_key:["autokey"],
    ba_add_poll:["poll"], ba_clear_poll:["poll"], ba_guard_cfg:["guard"]
  };
  return !tools[action] || tools[action].includes(engine);
}

function templateSettings(tpl) {
  return {awaiting_template:false,tpl_id:tpl.id,tpl:tpl.engine,btn1:tpl.btn1,btn2:tpl.btn2,welcome:esc(tpl.note) + "\n\nBoshlash uchun «" + esc(tpl.btn1) + "» tugmasini bosing."};
}

function initialConfig(botInfo, userId) {
  return {
      id: botInfo.id,
      username: botInfo.username,
      owner_id: userId,
      awaiting_template: true,
      tpl_id: "support_desk",
      tpl: "support",
      btn1: "💬 Adminga Yozish",
      btn2: "ℹ️ Ma'lumot",
      welcome: `👋 <b>${esc(botInfo.first_name)}</b>`,
      card: "",
      contact: "Admin bilan bog'lanish markazi",
      sub_channel: "",
      ref_bonus: 500,
      min_withdraw: 5000,
      guard: { anti_link: 1, anti_swear: 1, anti_service: 1, anti_forward: 0, welcome_msg: "" },
      products: [],
      media: {},
      quizzes: [],
      keys: [],
      poll_items: [],
      faqs: [],
      promos: []
    };
}

function runtimeFor(env, row, template = "") {
  const name = row.bot_id + "/" + row.created_at + (template ? "/template/" + template : "");
  return env.BOT_RUNTIME.get(env.BOT_RUNTIME.idFromName(name));
}

async function runtimeCall(env, row, action, payload = {}, template = "") {
  const response = await runtimeFor(env, row, template).fetch("https://bot.internal/" + action, {
    method: "POST", body: JSON.stringify({ botId: row.bot_id, generation: row.created_at, ...payload })
  });
  if (!response.ok) throw new Error("Bot xizmatida xatolik");
  return response;
}

function localDatabase(sql) {
  return { prepare(query) {
    function statement(values) {
      return {
        bind(...args) { return statement(args); },
        first() { return sql.exec(query, ...values).toArray()[0] ?? null; },
        all() { return { results: sql.exec(query, ...values).toArray() }; },
        run() {
          sql.exec(query, ...values).toArray();
          return { meta: sql.exec("SELECT changes() AS changes, last_insert_rowid() AS last_row_id").one() };
        }
      };
    }
    return statement([]);
  } };
}

export class BotRuntime {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.sql = ctx.storage.sql;
    this.queue = Promise.resolve();
  }

  async fetch(request) {
    const body = request.json();
    const action = new URL(request.url).pathname;
    const task = this.queue.then(async () => this.process(action, await body));
    this.queue = task.catch(() => {});
    return task;
  }

  createTables() {
    const sql = this.sql;
    sql.exec("CREATE TABLE IF NOT EXISTS bot_users (\n      bot_id INTEGER,\n      user_id INTEGER,\n      name TEXT DEFAULT '',\n      balance INTEGER DEFAULT 0,\n      best_score INTEGER DEFAULT 0,\n      ref_count INTEGER DEFAULT 0,\n      voted INTEGER DEFAULT 0,\n      state TEXT DEFAULT '',\n      draft TEXT DEFAULT '',\n      joined_at INTEGER DEFAULT 0,\n      PRIMARY KEY (bot_id, user_id)\n    )");
    sql.exec("CREATE TABLE IF NOT EXISTS bot_orders (\n      id INTEGER PRIMARY KEY AUTOINCREMENT,\n      bot_id INTEGER,\n      user_id INTEGER,\n      user_name TEXT,\n      kind TEXT,\n      title TEXT,\n      details TEXT,\n      amount INTEGER DEFAULT 0,\n      status TEXT DEFAULT 'pending',\n      created_at INTEGER\n    )");
    sql.exec("CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY, cfg TEXT NOT NULL)");
    sql.exec("CREATE TABLE IF NOT EXISTS template_requests(id INTEGER PRIMARY KEY,user_id INTEGER NOT NULL,body TEXT NOT NULL,created_at INTEGER NOT NULL)");
    sql.exec("CREATE TABLE IF NOT EXISTS updates (id INTEGER PRIMARY KEY, at INTEGER NOT NULL)");
  }

  async initialize(row) {
    if (this.ready && row.local_ready) return;
    const sql = this.sql;
    this.createTables();
    if (sql.exec("SELECT id FROM settings LIMIT 1").toArray().length === 0) {
      for (const [table, key] of [["bot_users","user_id"], ["bot_orders","id"]]) {
        let cursor = sql.exec("SELECT COALESCE(MAX(" + key + "),0) AS n FROM " + table).one().n;
        while (true) {
          const { results } = await this.env.DB.prepare("SELECT * FROM " + table + " WHERE bot_id = ? AND " + key + " > ? ORDER BY " + key + " LIMIT 128").bind(row.bot_id, cursor).all();
          if (!results.length) break;
          this.ctx.storage.transactionSync(() => {
            for (const item of results) {
              const columns = Object.keys(item);
              sql.exec("INSERT INTO " + table + " (" + columns.join(",") + ") VALUES (" + columns.map(() => "?").join(",") + ")", ...Object.values(item));
            }
          });
          cursor = results[results.length - 1][key];
        }
      }
      const config = JSON.parse(row.cfg);
      delete config.token;
      sql.exec("INSERT INTO settings VALUES (1, ?)", JSON.stringify(config));
    }
    if (!row.local_ready) {
      const cfg = JSON.parse(sql.exec("SELECT cfg FROM settings").one().cfg);
      const count = sql.exec("SELECT count(*) AS n FROM bot_orders").one().n;
      await this.env.DB.batch([
        this.env.DB.prepare("UPDATE bots SET cfg = ?, local_ready = 1, order_count = ? WHERE bot_id = ?").bind(JSON.stringify({tpl_id:cfg.tpl_id,tpl:cfg.tpl}),count,row.bot_id),
        ...["bot_orders","bot_users"].map(table => this.env.DB.prepare("DELETE FROM " + table + " WHERE bot_id = ?").bind(row.bot_id))
      ]);
    }
    this.ready = true;
  }

  async deliver(row, update, config, allowLegacy) {
    const id = update.update_id;
    if (!Number.isSafeInteger(id)) throw new Error("Invalid update");
    if (!this.sql.exec("SELECT id FROM updates WHERE id=?", id).toArray().length) {
      const save = () => this.sql.exec("UPDATE settings SET cfg=? WHERE id=1", JSON.stringify(config));
      await handleClientBot(row, update, this.env, localDatabase(this.sql), config, save, allowLegacy);
      this.sql.exec("INSERT INTO updates VALUES (?,?)", id, Date.now());
      this.sql.exec("DELETE FROM updates WHERE at < ?", Date.now()-172800000);
    }
    return this.sql.exec("SELECT count(*) AS n FROM bot_orders").one().n;
  }

  async process(action, data) {
    if (action === "/erase") {
      await this.ctx.storage.deleteAll();
      return new Response("OK");
    }
    const identity = { bot_id:data.botId, created_at:data.generation };
    if (action === "/purge") {
      if (this.sql.exec("SELECT name FROM sqlite_master WHERE name='profiles'").toArray().length) {
        for (const {id} of this.sql.exec("SELECT id FROM profiles WHERE home=0").toArray()) {
          await runtimeCall(this.env, identity, "erase", {}, id);
        }
      }
      this.ready = false;
      await this.ctx.storage.deleteAll();
      return new Response("OK");
    }
    const row = await this.env.DB.prepare("SELECT * FROM bots WHERE bot_id=? AND created_at=?").bind(data.botId,data.generation).first();
    if (!row) return new Response("Not found", {status:404});
    if (action === "/profile-update") {
      this.createTables();
      const tpl = TEMPLATES.find(item => item.id === data.template);
      if (!tpl) throw new Error("Unknown template");
      let stored = this.sql.exec("SELECT cfg FROM settings WHERE id=1").toArray()[0];
      if (!stored) {
        const config = Object.assign(initialConfig({id:row.bot_id, username:row.username},row.owner_id), templateSettings(tpl));
        stored = {cfg:JSON.stringify(config)};
        this.sql.exec("INSERT INTO settings VALUES (1,?)", stored.cfg);
      }
      const count = await this.deliver(row,data.update,JSON.parse(stored.cfg),false);
      return Response.json({count});
    }
    await this.initialize(row);
    const config = JSON.parse(this.sql.exec("SELECT cfg FROM settings WHERE id=1").one().cfg);
    this.sql.exec("CREATE TABLE IF NOT EXISTS profiles(id TEXT PRIMARY KEY,home INTEGER,active INTEGER,orders INTEGER)");
    if (!this.sql.exec("SELECT id FROM profiles LIMIT 1").toArray().length) {
      this.sql.exec("INSERT INTO profiles VALUES (?,1,1,?)",getTplObj(config).id,this.sql.exec("SELECT count(*) AS n FROM bot_orders").one().n);
    }
    const active = this.sql.exec("SELECT * FROM profiles WHERE active=1").one();
    if (action === "/template") {
      const tpl = TEMPLATES.find(item => item.id === data.patch.tpl_id);
      if (!tpl) return new Response("Unknown template",{status:400});
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("INSERT OR IGNORE INTO profiles VALUES (?,0,0,0)",tpl.id);
        this.sql.exec("UPDATE profiles SET active=(id=?)",tpl.id);
        if (config.awaiting_template && getTplObj(config).id === tpl.id) {
          Object.assign(config,templateSettings(tpl));
          this.sql.exec("UPDATE settings SET cfg=? WHERE id=1",JSON.stringify(config));
        }
      });
      await this.env.DB.prepare("UPDATE bots SET cfg=? WHERE bot_id=? AND created_at=?").bind(JSON.stringify({tpl_id:tpl.id,tpl:tpl.engine}),row.bot_id,row.created_at).run();
    } else if (action === "/update") {
      // Keep a bot-wide receipt too, so retries cannot land in a different profile after a switch.
      this.sql.exec("CREATE TABLE IF NOT EXISTS delivered(id INTEGER PRIMARY KEY,at INTEGER)");
      const id = data.update.update_id;
      if (!Number.isSafeInteger(id)) return new Response("Invalid update",{status:400});
      if (!this.sql.exec("SELECT id FROM delivered WHERE id=?",id).toArray().length) {
        let count;
        if (active.home) count = await this.deliver(row,data.update,config,true);
        else {
          const res = await runtimeCall(this.env,row,"profile-update",{template:active.id,update:data.update},active.id);
          count = (await res.json()).count;
        }
        this.ctx.storage.transactionSync(() => {
          this.sql.exec("UPDATE profiles SET orders=? WHERE id=?",count,active.id);
          this.sql.exec("INSERT INTO delivered VALUES (?,?)",id,Date.now());
          this.sql.exec("DELETE FROM delivered WHERE at < ?",Date.now()-172800000);
        });
      }
      const total = this.sql.exec("SELECT sum(orders) AS n FROM profiles").one().n;
      if (row.order_count !== total) await this.env.DB.prepare("UPDATE bots SET order_count=? WHERE bot_id=? AND created_at=?").bind(total,row.bot_id,row.created_at).run();
    }
    return new Response("OK");
  }
}

async function handleClientBot(botRow, update, platform, database, botCfg, saveCfg, allowLegacy) {
  const env = { DB: database };

  const botId = Number(botRow.bot_id);
  const tplObj = getTplObj(botCfg);
  const clientToken = { value:botRow.token, scope:"t" + tplObj.no + "|" };
  const callback = update.callback_query;
  if (callback) {
    if (callback.data?.startsWith(clientToken.scope)) callback.data = callback.data.slice(clientToken.scope.length);
    else if (!allowLegacy || /^t\d+\|/.test(callback.data || "")) {
      return tgApi(clientToken,"answerCallbackQuery",{callback_query_id:callback.id,text:"Bu tugma boshqa shablonga tegishli. /start bosing."});
    }
  }
  const btn1Label = botCfg.btn1 || tplObj.btn1;
  const btn2Label = botCfg.btn2 || tplObj.btn2;
  const sys = await getSysCfg(platform);
  const ownerRow = await getUserRow(platform, botRow.owner_id);
  const ownerPlan = resolveUserPlan(ownerRow);
  if (botCfg.awaiting_template || !canUseTemplate(ownerPlan, tplObj)) {
    const msg = update.message;
    const notice = "Bot vaqtincha faol emas.";
    if (update.callback_query) return tgApi(clientToken, "answerCallbackQuery", {callback_query_id:update.callback_query.id, text:notice});
    if (msg?.chat.type === "private" && msg.text?.startsWith("/start")) {
      const ownerNote = botCfg.awaiting_template ? "Hosting botida «Mening botlarim»ga kiring va shablon tanlang." : "Tarifingizni yangilang yoki «Mening botlarim»da tarifingizga mos shablon tanlang.";
      return tgApi(clientToken, "sendMessage", {chat_id:msg.chat.id, text:msg.from.id === Number(botRow.owner_id) ? ownerNote : notice});
    }
    return;
  }
  const itemCap = ownerPlan.meta.itemCap;
  const userCap = ownerPlan.meta.userCap;
  const footer = ownerPlan.meta.noAds ? "" : `\n\n<i>${sys.ad_footer}</i>`;



  if (update.callback_query) {
    const cb = update.callback_query;
    const chatId = cb.message.chat.id;
    const uid = cb.from.id;
    const data = cb.data;

    if (uid === Number(botRow.owner_id)) {
      if (data === "ba_welcome") { await setBState(env, botId, uid, "wait_welcome"); await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "✏️ Yangi /start xabarini yuboring:" }); }
      else if (data === "ba_btns") { await setBState(env, botId, uid, "wait_btns"); await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔘 <b>2 ta asosiy tugma nomini yozing:</b>\nFormat: <code>1-tugma | 2-tugma</code>\nHozirgi: <code>${esc(btn1Label)} | ${esc(btn2Label)}</code>`, parse_mode: "HTML" }); }
      else if (data === "ba_card") { await setBState(env, botId, uid, "wait_card"); await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "💳 To'lov kartasi raqami va egasini yuboring:" }); }
      else if (data === "ba_contact") { await setBState(env, botId, uid, "wait_contact"); await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "📞 Aloqa / Manzil matnini yuboring:" }); }
      else if (data === "ba_guard_cfg") {
        const g = botCfg.guard || { anti_link: 1, anti_swear: 1, anti_service: 1, anti_forward: 0 };
        await setBState(env, botId, uid, "wait_guard_cfg");
        await tgApi(clientToken, "sendMessage", {
          chat_id: chatId,
          text: `🛡 <b>Guruh qorovuli filtri (1 = yoqilgan, 0 = o'chiq):</b>\n<code>Anti-Link | Anti-So'kinish | Kirdi-chiqdi | Forward</code>\nMasalan: <code>1 1 1 0</code>\nHozirgi: <code>${g.anti_link} ${g.anti_swear} ${g.anti_service} ${g.anti_forward || 0}</code>`,
          parse_mode: "HTML"
        });
      } else if (data === "ba_sub") {
        if (!ownerPlan.meta.canForceSub) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🔒 Majburiy obuna <b>💎 PLUS</b> tarifidan boshlab ishlaydi!", parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, "wait_sub");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "📢 Majburiy kanal (<code>@kanal</code> yoki <code>off</code>):", parse_mode: "HTML" });
        }
      } else if (data === "ba_ref_cfg") { await setBState(env, botId, uid, "wait_ref_cfg"); await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "👥 Referal bonusi va min yechish (masalan: <code>500 5000</code>):", parse_mode: "HTML" }); }
      else if (data === "ba_requests") {
        const rows = (await env.DB.prepare("SELECT id,body FROM template_requests ORDER BY id DESC LIMIT 8").all()).results;
        await tgApi(clientToken,"sendMessage",{chat_id:chatId,text:tplObj.requestLabel + "\n\n" + (rows.map(r=>"#" + tplObj.no + "-" + r.id + " · " + r.body.slice(0,280)).join("\n\n") || "Hozircha murojaat yo‘q.")});
      }
      else if (data === "ba_add_prod") {
        if ((botCfg.products || []).length >= itemCap) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔒 <b>${ownerPlan.meta.label}</b> tarifida maksimum <b>${itemCap} ta</b> ${tplObj.noun.toLowerCase()} qo'shish mumkin!`, parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, "wait_prod");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `➕ <b>${tplObj.noun} qo'shish (${(botCfg.products || []).length}/${itemCap})</b>\nFormat: <code>Nomi | Narxi | Tavsifi</code>\n<i>(Rasm bilan yuborsangiz rasmli karta bo'ladi!)</i>`, parse_mode: "HTML" });
        }
      } else if (data === "ba_edit_prod") {
        const list = (botCfg.products || []).map((p, i) => `${i + 1}. ${esc(p.name)} — ${p.price}`).join("\n") || "Ro'yxat bo'sh";
        await setBState(env, botId, uid, "wait_edit_prod");
        await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `✏️ <b>Tahrirlash formati:</b>\n<code>Raqam | Yangi nomi | Yangi narxi | Yangi tavsifi</code>\n\n${list}`, parse_mode: "HTML" });
      } else if (data === "ba_del_prod") {
        const list = (botCfg.products || []).map((p, i) => `${i + 1}. ${esc(p.name)} — ${p.price}`).join("\n") || "Ro'yxat bo'sh";
        await setBState(env, botId, uid, "wait_del_prod");
        await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🗑 O'chirish uchun tartib raqamini yuboring:\n\n${list}`, parse_mode: "HTML" });
      } else if (data === "ba_add_faq") {
        if ((botCfg.faqs || []).length >= itemCap) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔒 <b>${ownerPlan.meta.label}</b> tarifida maksimum <b>${itemCap} ta</b> FAQ qo'shish mumkin!`, parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, "wait_faq");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "❓ <b>FAQ qo'shish formati:</b>\n<code>Savol | Javob matni</code>", parse_mode: "HTML" });
        }
      } else if (data === "ba_add_cli_promo") {
        await setBState(env, botId, uid, "wait_cli_promo");
        await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🎟 <b>Mijozlar uchun chegirma promokodi:</b>\nFormat: <code>KOD | FOIZ (masalan: SALE20 | 20)</code>", parse_mode: "HTML" });
      } else if (data === "ba_orders") {
        const ordRes = await env.DB.prepare(`SELECT * FROM bot_orders WHERE bot_id = ? ORDER BY id DESC LIMIT 12`).bind(botId).all();
        const ords = ordRes.results || [];
        const txt = ords.length
          ? ords.map((o) => `#${o.id} • <b>${esc(o.user_name)}</b> — ${esc(o.title)} (${o.status.toUpperCase()})`).join("\n")
          : "Hozircha buyurtma yoki arizalar yo'q.";
        await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `📋 <b>OXIRGI 12 TA BUYURTMA / ARIZA:</b>\n\n${txt}`, parse_mode: "HTML" });
      } else if (data === "ba_add_media") {
        if (Object.keys(botCfg.media || {}).length >= itemCap) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔒 <b>${ownerPlan.meta.label}</b> tarifida maksimum <b>${itemCap} ta</b> media kod qo'shish mumkin!`, parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, "wait_media_code");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🎬 Yangi kod yuboring (masalan: <code>101</code>):", parse_mode: "HTML" });
        }
      } else if (data === "ba_add_quiz") {
        if ((botCfg.quizzes || []).length >= itemCap) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔒 <b>${ownerPlan.meta.label}</b> tarifida maksimum <b>${itemCap} ta</b> savol qo'shish mumkin!`, parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, "wait_quiz");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🎓 <b>Test savoli formati:</b>\n<code>Savol | Variant A | Variant B | Variant C | Variant D (ixtiyoriy) | To'g'ri harf (A/B/C/D)</code>", parse_mode: "HTML" });
        }
      } else if (data === "ba_clear_quiz") { botCfg.quizzes = []; await saveCfg(); await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🗑 Barcha test savollari o'chirildi." }); }
      else if (data === "ba_add_key") {
        if ((botCfg.keys || []).length >= itemCap) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔒 <b>${ownerPlan.meta.label}</b> tarifida maksimum <b>${itemCap} ta</b> kalit qo'shish mumkin!`, parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, "wait_key");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔑 <b>Zaxiradagi kalitlar: ${(botCfg.keys || []).length} ta</b>\nFormat: <code>Nomi | Narxi | Maxfiy kalit yoki Login:Parol</code>`, parse_mode: "HTML" });
        }
      } else if (data === "ba_add_poll") {
        if ((botCfg.poll_items || []).length >= itemCap) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔒 <b>${ownerPlan.meta.label}</b> tarifida maksimum <b>${itemCap} ta</b> ishtirokchi qo'shish mumkin!`, parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, "wait_poll");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "📊 Konkurs ishtirokchisi nomini yuboring:" });
        }
      } else if (data === "ba_clear_poll") { botCfg.poll_items = []; await saveCfg(); await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🗑 So'rovnoma natijalari tozalandi." }); }
      else if (data === "ba_autopost") {
        if (ownerPlan.rank < 2) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🔒 Kanalga avto-post funksiyasi <b>🚀 PRO</b> tarifidan boshlab ishlaydi!", parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, "wait_autopost");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "📢 Format: <code>@kanal | Post matni | Tugma nomi | URL</code>", parse_mode: "HTML" });
        }
      } else if (data === "ba_cast") { await setBState(env, botId, uid, "wait_cast"); await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "📨 Obunachilarga yuboriladigan postni (matn, rasm yoki video) yuboring:" }); }
      else if (data === "ba_reset") {
        botCfg.products = [];
        botCfg.keys = [];
        botCfg.media = {};
        botCfg.quizzes = [];
        botCfg.poll_items = [];
        botCfg.faqs = [];
        botCfg.promos = [];
        await saveCfg();
        await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🔄 <b>Bot katalogi, kalitlari, FAQ, test va media bazasi noldan tozalandi!</b>", parse_mode: "HTML" });
      } else if (data.startsWith("ord_ok:")) {
        const [, buyerIdStr, ordIdStr] = data.split(":");
        const buyerId = Number(buyerIdStr);
        const changed = await env.DB.prepare(`UPDATE bot_orders SET status = 'approved' WHERE bot_id = ? AND id = ? AND user_id = ? AND status = 'pending'`).bind(botId, Number(ordIdStr), buyerId).run();
        if (!changed.meta.changes) return tgApi(clientToken, "answerCallbackQuery", { callback_query_id: cb.id, text: "Buyurtma topilmadi yoki avval ko‘rib chiqilgan." });
        await tgApi(clientToken, "sendMessage", { chat_id: buyerId, text: `✅ <b>${tplObj.name}</b> bo'yicha buyurtma/so'rovingiz tasdiqlandi!`, parse_mode: "HTML" });
        await tgApi(clientToken, "editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: "✅ TASDIQLANDI", callback_data: "none" }]] } });
      } else if (data.startsWith("ord_no:")) {
        const [, buyerIdStr, ordIdStr] = data.split(":");
        const buyerId = Number(buyerIdStr);
        const changed = await env.DB.prepare(`UPDATE bot_orders SET status = 'rejected' WHERE bot_id = ? AND id = ? AND user_id = ? AND status = 'pending'`).bind(botId, Number(ordIdStr), buyerId).run();
        if (!changed.meta.changes) return tgApi(clientToken, "answerCallbackQuery", { callback_query_id: cb.id, text: "Buyurtma topilmadi yoki avval ko‘rib chiqilgan." });
        await tgApi(clientToken, "sendMessage", { chat_id: buyerId, text: `❌ <b>${tplObj.name}</b> bo'yicha buyurtma/so'rovingiz rad etildi.`, parse_mode: "HTML" });
        await tgApi(clientToken, "editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: "❌ RAD ETILDI", callback_data: "none" }]] } });
      } else if (data.startsWith("topup_ok:")) {
        const [, buyerIdStr, amtStr] = data.split(":");
        await env.DB.prepare(`UPDATE bot_users SET balance = COALESCE(balance, 0) + ? WHERE bot_id = ? AND user_id = ?`).bind(Number(amtStr), botId, Number(buyerIdStr)).run();
        await tgApi(clientToken, "editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: "✅ BALANS TO'LDIRILDI", callback_data: "none" }]] } });
        await tgApi(clientToken, "sendMessage", { chat_id: Number(buyerIdStr), text: `✅ Hisobingizga <b>${Number(amtStr).toLocaleString()} so'm</b> qo'shildi!`, parse_mode: "HTML" });
      } else if (data.startsWith("cli_wd_ok:")) {
        const [, targetStr, amtStr] = data.split(":");
        await tgApi(clientToken, "editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: "✅ TO'LANDI", callback_data: "none" }]] } });
        await tgApi(clientToken, "sendMessage", { chat_id: Number(targetStr), text: `✅ <b>${Number(amtStr).toLocaleString()} so'm</b> to'lab berildi!`, parse_mode: "HTML" });
      } else if (data.startsWith("cli_wd_no:")) {
        const [, targetStr, amtStr] = data.split(":");
        await env.DB.prepare(`UPDATE bot_users SET balance = COALESCE(balance, 0) + ? WHERE bot_id = ? AND user_id = ?`).bind(Number(amtStr), botId, Number(targetStr)).run();
        await tgApi(clientToken, "editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: "❌ RAD ETILDI", callback_data: "none" }]] } });
        await tgApi(clientToken, "sendMessage", { chat_id: Number(targetStr), text: `❌ So'rov rad etildi va <b>${Number(amtStr).toLocaleString()} so'm</b> balansingizga qaytarildi.`, parse_mode: "HTML" });
      }
    }

    const buRow = await getOrCreateBotUser(env, botId, uid, userCap, cb.from.first_name);
    const bstate = buRow?.state || "";
    const draftObj = buRow?.draft ? JSON.parse(buRow.draft) : {};

    // FAQ VIEW
    if (data.startsWith("faq_v:")) {
      const f = (botCfg.faqs || [])[Number(data.split(":")[1])];
      if (f) {
        await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `❓ <b>${esc(f.q)}</b>\n\n💡 ${esc(f.a)}` + footer, parse_mode: "HTML" });
      }
    } else if (data === "sup_ask") {
      await setBState(env, botId, uid, "wait_sup_text");
      await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "✍️ <b>Murojaatingizni yuboring</b> (matn, rasm, video yoki fayl):", parse_mode: "HTML" });
    } else if (data === "cli_topup") {
      await setBState(env, botId, uid, "wait_topup_amt");
      await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "💰 Hisobni necha so'mga to'ldirmoqchisiz? (Raqam yozing, masalan: <code>20000</code>):", parse_mode: "HTML" });
    } else if (data === "cli_my_orders") {
      const myOrds = await env.DB.prepare(`SELECT * FROM bot_orders WHERE bot_id = ? AND user_id = ? ORDER BY id DESC LIMIT 10`).bind(botId, uid).all();
      const rows = myOrds.results || [];
      const txt = rows.length
        ? rows.map((o) => `• <b>#${o.id}</b> ${esc(o.title)} — <i>${o.status.toUpperCase()}</i>`).join("\n")
        : "📭 Sizda hali buyurtmalar tarixi yo'q.";
      await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `📜 <b>BUYURTMALARINGIZ TARIXI:</b>\n\n${txt}` + footer, parse_mode: "HTML" });
    } else if (data === "cli_withdraw") {
      const bal = Number(buRow?.balance || 0);
      const minW = Number(botCfg.min_withdraw || 5000);
      if (bal < minW) {
        await tgApi(clientToken, "answerCallbackQuery", { callback_query_id: cb.id, text: `⚠️ Minimal yechish summasi: ${minW.toLocaleString()} so'm`, show_alert: true });
        return;
      }
      await setBState(env, botId, uid, "cli_wd_card");
      await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `💳 <b>${bal.toLocaleString()} so'm</b> yechish uchun karta raqamingizni yuboring:`, parse_mode: "HTML" });
    } else if (data.startsWith("view_p:")) {
      const idx = Number(data.split(":")[1]);
      const p = (botCfg.products || [])[idx];
      if (p) {
        const btnText = botCfg.tpl === "booking" ? "📅 Vaqt tanlash & Bron" : "🛒 Tanlash";
        const caption = `📌 <b>${tplObj.name}</b>\n<b>${esc(p.name)}</b>\n💰 Narx: <b>${Number(p.price).toLocaleString()} so'm</b>\n📝 ${esc(p.desc || tplObj.note)}` + footer;
        const kb = { inline_keyboard: [[{ text: btnText, callback_data: `add_cart:${idx}` }]] };
        if (p.photo) await tgApi(clientToken, "sendPhoto", { chat_id: chatId, photo: p.photo, caption, parse_mode: "HTML", reply_markup: kb });
        else await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: caption, parse_mode: "HTML", reply_markup: kb });
      }
    } else if (data.startsWith("add_cart:")) {
      const idx = Number(data.split(":")[1]);
      const p = (botCfg.products || [])[idx];
      if (p) {
        if (botCfg.tpl === "donat") {
          await setBState(env, botId, uid, JSON.stringify({ step: "donat_gid", p }));
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🎮 <b>${esc(p.name)}</b> (${Number(p.price).toLocaleString()} so'm)\n🆔 <b>${tplObj.inputLabel}</b> ni yuboring:`, parse_mode: "HTML" });
        } else if (botCfg.tpl === "booking") {
          await setBState(env, botId, uid, JSON.stringify({ step: "book_time", p }));
          await tgApi(clientToken, "sendMessage", {
            chat_id: chatId,
            text: `📅 <b>${esc(p.name)}</b> — qulay kun va vaqtni tanlang yoki yozib yuboring:`,
            parse_mode: "HTML",
            reply_markup: {
              inline_keyboard: [
                [{ text: "Bugun 11:00", callback_data: "bk_slot:Bugun 11:00" }, { text: "Bugun 15:00", callback_data: "bk_slot:Bugun 15:00" }, { text: "Bugun 19:00", callback_data: "bk_slot:Bugun 19:00" }],
                [{ text: "Ertaga 10:00", callback_data: "bk_slot:Ertaga 10:00" }, { text: "Ertaga 14:00", callback_data: "bk_slot:Ertaga 14:00" }, { text: "Ertaga 18:00", callback_data: "bk_slot:Ertaga 18:00" }]
              ]
            }
          });
        } else {
          const cart = draftObj.cart || [];
          const ex = cart.find((x) => x.name === p.name);
          if (ex) ex.qty = (ex.qty || 1) + 1;
          else cart.push({ name: p.name, price: Number(p.price || 0), qty: 1 });
          draftObj.cart = cart;
          await setBDraft(env, botId, uid, draftObj);
          await tgApi(clientToken, "answerCallbackQuery", { callback_query_id: cb.id, text: `✅ ${p.name} savatchaga qo'shildi!` });
          await sendCartView(clientToken, chatId, draftObj, botCfg, footer);
          return;
        }
      }
    } else if (data.startsWith("bk_slot:")) {
      const slotTxt = data.replace("bk_slot:", "");
      let parsed = null;
      try { parsed = JSON.parse(bstate); } catch {}
      if (parsed && parsed.step === "book_time") {
        await setBState(env, botId, uid, JSON.stringify({ step: "book_phone", p: parsed.p, time: slotTxt }));
        await tgApi(clientToken, "sendMessage", {
          chat_id: chatId,
          text: `🕒 Tanlangan vaqt: <b>${esc(slotTxt)}</b>\n📱 Tasdiqlash uchun telefon raqamingizni yuboring:`,
          parse_mode: "HTML",
          reply_markup: { keyboard: [[{ text: "📱 Telefon yuborish", request_contact: true }]], resize_keyboard: true, one_time_keyboard: true }
        });
      }
    } else if (data.startsWith("cart_q:")) {
      const [, idxStr, deltaStr] = data.split(":");
      const idx = Number(idxStr);
      const delta = Number(deltaStr);
      const cart = draftObj.cart || [];
      if (cart[idx]) {
        cart[idx].qty = (cart[idx].qty || 1) + delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        draftObj.cart = cart;
        await setBDraft(env, botId, uid, draftObj);
      }
      await sendCartView(clientToken, chatId, draftObj, botCfg, footer);
    } else if (data === "cart_promo") {
      await setBState(env, botId, uid, "wait_cart_promo");
      await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🎟 Chegirma promokodini kiriting:" });
    } else if (data === "clear_cart") {
      draftObj.cart = [];
      draftObj.discount = 0;
      await setBDraft(env, botId, uid, draftObj);
      await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🗑 Savatcha tozalandi." });
    } else if (data === "checkout") {
      if (!(draftObj.cart || []).length) await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "🛒 Savatcha bo'sh!" });
      else {
        await setBState(env, botId, uid, "market_phone");
        await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: "📱 Telefon raqamingizni yuboring:", reply_markup: { keyboard: [[{ text: "📱 Telefon", request_contact: true }]], resize_keyboard: true, one_time_keyboard: true } });
      }
    } else if (data.startsWith("pay_method:")) {
      const method = data.split(":")[1];
      if (draftObj.phone) {
        if (method === "cash") await finishMarketOrder(clientToken, env, botId, botRow.owner_id, tplObj, uid, cb.from.first_name, draftObj, "💵 Naqd", null, footer, btn1Label, btn2Label);
        else {
          await setBState(env, botId, uid, "market_check");
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `💳 Summa: <b>${Number(draftObj.total || 0).toLocaleString()} so'm</b>\nKarta: <code>${esc(botCfg.card || "Karta kiritilmagan")}</code>\nChek rasmini yuboring:`, parse_mode: "HTML" });
        }
      }
    } else if (data.startsWith("donat_pay:")) {
      const mode = data.split(":")[1];
      let parsed = null;
      try { parsed = JSON.parse(bstate); } catch {}
      if (parsed && parsed.step === "donat_pay_choice") {
        const price = Number(parsed.p.price || 0);
        if (mode === "bal") {
          const curBal = Number(buRow?.balance || 0);
          if (curBal < price) {
            await tgApi(clientToken, "answerCallbackQuery", { callback_query_id: cb.id, text: "⚠️ Balansingizda mablag' yetarli emas!", show_alert: true });
            return;
          }
          await env.DB.prepare(`UPDATE bot_users SET balance = balance - ? WHERE bot_id = ? AND user_id = ?`).bind(price, botId, uid).run();
          await setBState(env, botId, uid, "");
          const ordRes = await env.DB.prepare(
            `INSERT INTO bot_orders (bot_id, user_id, user_name, kind, title, details, amount, status, created_at) VALUES (?, ?, ?, 'donat', ?, ?, ?, 'pending', ?)`
          ).bind(botId, uid, cb.from.first_name, parsed.p.name, `ID: ${parsed.gid} (Balansdan)`, price, Date.now()).run();
          const ordId = ordRes.meta?.last_row_id || 0;
          await tgApi(clientToken, "sendMessage", {
            chat_id: botRow.owner_id,
            text: `🎮 <b>${tplObj.name} #${ordId} (BALANSDAN TO'LANDI)</b>\n👤 ${esc(cb.from.first_name)}\n📦 ${esc(parsed.p.name)}\n🆔 <code>${esc(parsed.gid)}</code>`,
            parse_mode: "HTML",
            reply_markup: { inline_keyboard: [[{ text: "✅ Tasdiq", callback_data: `ord_ok:${uid}:${ordId}` }, { text: "❌ Rad", callback_data: `ord_no:${uid}:${ordId}` }]] }
          });
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `✅ Buyurtma <b>#${ordId}</b> balansdan to'landi va adminga yuborildi!` + footer, parse_mode: "HTML" });
        } else {
          await setBState(env, botId, uid, JSON.stringify({ step: "donat_check", p: parsed.p, gid: parsed.gid }));
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `💳 Summa: <b>${price.toLocaleString()} so'm</b>\nKarta: <code>${esc(botCfg.card || "Karta kiritilmagan")}</code>\nChek rasmini yuboring:`, parse_mode: "HTML" });
        }
      }
    } else if (data.startsWith("buy_key:")) {
      const gIdx = Number(data.split(":")[1]);
      const grouped = groupKeys(botCfg.keys || []);
      const gItem = grouped[gIdx];
      if (gItem) {
        await setBState(env, botId, uid, JSON.stringify({ step: "key_check", title: gItem.title, price: gItem.price }));
        await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `🔑 <b>${esc(gItem.title)}</b> (${Number(gItem.price).toLocaleString()} so'm)\n💳 Karta: <code>${esc(botCfg.card || "Karta kiritilmagan")}</code>\nChek rasmini yuboring:`, parse_mode: "HTML" });
      }
    } else if (data.startsWith("vote:")) {
      const idx = Number(data.split(":")[1]);
      if (buRow?.voted) {
        await tgApi(clientToken, "answerCallbackQuery", { callback_query_id: cb.id, text: "⚠️ Siz ovoz bergansiz!", show_alert: true });
        return;
      }
      if (botCfg.poll_items?.[idx]) {
        botCfg.poll_items[idx].votes = (botCfg.poll_items[idx].votes || 0) + 1;
        await saveCfg();
        await env.DB.prepare(`UPDATE bot_users SET voted = 1 WHERE bot_id = ? AND user_id = ?`).bind(botId, uid).run();
        await sendPollResults(clientToken, chatId, tplObj, botCfg.poll_items, footer);
      }
    } else if (data.startsWith("qans:")) {
      const [, qIdxStr, chosen] = data.split(":");
      const qIdx = Number(qIdxStr);
      const quizzes = botCfg.quizzes || [];
      const curQ = quizzes[qIdx];
      if (curQ) {
        let score = Number(draftObj.qscore || 0);
        const isRight = chosen === curQ.ans.toUpperCase();
        if (isRight) score++;
        draftObj.qscore = score;
        await setBDraft(env, botId, uid, draftObj);
        const fb = isRight ? "✅ <b>To'g'ri!</b>" : `❌ <b>Xato!</b> To'g'ri javob: <b>${curQ.ans.toUpperCase()}</b>`;
        if (qIdx + 1 < quizzes.length) {
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: fb, parse_mode: "HTML" });
          await sendQuizQuestion(clientToken, chatId, quizzes[qIdx + 1], qIdx + 1, quizzes.length);
        } else {
          draftObj.qscore = 0;
          await setBDraft(env, botId, uid, draftObj);
          if (score > Number(buRow?.best_score || 0)) {
            await env.DB.prepare(`UPDATE bot_users SET best_score = ? WHERE bot_id = ? AND user_id = ?`).bind(score, botId, uid).run();
          }
          await tgApi(clientToken, "sendMessage", { chat_id: chatId, text: `${fb}\n\n🏆 <b>${tplObj.name}</b> yakunlandi!\nNatijangiz: <b>${score} / ${quizzes.length}</b>` + footer, parse_mode: "HTML" });
        }
      }
    }

    await tgApi(clientToken, "answerCallbackQuery", { callback_query_id: cb.id });
    return;
  }

  const msg = update.message;
  if (!msg) return;
  const chatType = msg.chat.type;
  const uid = msg.from.id;
  const text = (msg.text || msg.caption || "").trim();

  // GURUH QOROVULI (GROUP GUARD PRIME)
  if (chatType === "group" || chatType === "supergroup") {
    if (botCfg.tpl === "guard") {
      const g = botCfg.guard || { anti_link: 1, anti_swear: 1, anti_service: 1, anti_forward: 0 };
      if (g.anti_service && (msg.new_chat_members || msg.left_chat_member)) {
        await tgApi(clientToken, "deleteMessage", { chat_id: msg.chat.id, message_id: msg.message_id });
        return;
      }
      const member = await tgApi(clientToken, "getChatMember", { chat_id: msg.chat.id, user_id: uid });
      const isGrpAdmin = ["creator", "administrator"].includes(member.result?.status);
      if (!isGrpAdmin) {
        const hasAd = g.anti_link && (/(https?:\/\/|t\.me\/|@[a-z0-9_]{4,})/i.test(text) || msg.entities?.some((e) => ["url", "text_link"].includes(e.type)));
        const hasSwear = g.anti_swear && /(xxx|sex|porno|jalab|sikay|gandon|pidar|suka|blyat|xuy|pizda)/i.test(text.toLowerCase());
        const hasFwd = g.anti_forward && (msg.forward_from || msg.forward_from_chat);
        if (hasAd || hasSwear || hasFwd) {
          await tgApi(clientToken, "deleteMessage", { chat_id: msg.chat.id, message_id: msg.message_id });
        }
      } else if (msg.reply_to_message && text) {
        const targetUid = msg.reply_to_message.from?.id;
        if (targetUid && text === "/mute") {
          await tgApi(clientToken, "restrictChatMember", { chat_id: msg.chat.id, user_id: targetUid, permissions: { can_send_messages: false }, until_date: Math.floor(Date.now() / 1000) + 3600 });
          await tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "🔇 Foydalanuvchi 1 soatga ovozsiz rejimga o'tkazildi." });
        } else if (targetUid && text === "/unmute") {
          await tgApi(clientToken, "restrictChatMember", { chat_id: msg.chat.id, user_id: targetUid, permissions: { can_send_messages: true, can_send_media_messages: true, can_send_other_messages: true } });
          await tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "🔊 Foydalanuvchi ovozi ochildi." });
        } else if (targetUid && text === "/ban") {
          await tgApi(clientToken, "banChatMember", { chat_id: msg.chat.id, user_id: targetUid });
          await tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "🚫 Foydalanuvchi guruhdan chetlatildi." });
        }
      }
    }
    return;
  }

  if (chatType !== "private") return;

  const isNew = !(await env.DB.prepare(`SELECT 1 FROM bot_users WHERE bot_id = ? AND user_id = ?`).bind(botId, uid).first());
  const buRow = await getOrCreateBotUser(env, botId, uid, userCap, msg.from.first_name);
  if (isNew && text.startsWith("/start ")) {
    const p = text.replace("/start ", "").trim();
    if (/^\d+$/.test(p) && Number(p) !== uid) {
      const bonus = Number(botCfg.ref_bonus || 500);
      await env.DB.prepare(`UPDATE bot_users SET balance = COALESCE(balance, 0) + ?, ref_count = COALESCE(ref_count, 0) + 1 WHERE bot_id = ? AND user_id = ?`).bind(bonus, botId, Number(p)).run();
    }
  }

  let bstate = buRow?.state || "";
  const draftObj = buRow?.draft ? JSON.parse(buRow.draft) : {};

  // ASOSIY TUGMALAR BOSILGANDA ESKI HOLATNI TOZALASH
  if (text && [btn1Label, btn2Label, "/start", "/admin"].includes(text)) {
    bstate = "";
    await setBState(env, botId, uid, "");
  }

  if (uid === Number(botRow.owner_id)) {
    if (text === "/admin") {
      const uCnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM bot_users WHERE bot_id = ?`).bind(botId).first();
      const oCnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM bot_orders WHERE bot_id = ?`).bind(botId).first();
      await tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text:
          `👑 <b>@${botRow.username} — PRIME BOSHQARUV PANELI</b>\n\n` +
          `🧩 <b>Shablon:</b> #${tplObj.no} ${tplObj.name}\n` +
          `💎 <b>Tarif darajasi:</b> ${ownerPlan.meta.label}\n` +
          `📦 <b>Sig'im:</b> ${(botCfg.products || []).length} / ${itemCap} ta ${tplObj.noun.toLowerCase()}\n` +
          `👥 <b>Obunachilar:</b> ${uCnt?.c || 0} / ${userCap} ta | 📋 <b>Buyurtmalar:</b> ${oCnt?.c || 0} ta`,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "📥 " + tplObj.requestLabel, callback_data:"ba_requests" }],
            [{ text: `➕ ${tplObj.noun} qo'shish`, callback_data: "ba_add_prod" }, { text: "✏️ Tahrirlash", callback_data: "ba_edit_prod" }, { text: "🗑 O'chirish", callback_data: "ba_del_prod" }],
            [{ text: "🔑 Avto-Kalit", callback_data: "ba_add_key" }, { text: "🎬 Media Kod", callback_data: "ba_add_media" }],
            [{ text: "🎓 Test qo'shish", callback_data: "ba_add_quiz" }, { text: "🗑 Test tozalash", callback_data: "ba_clear_quiz" }],
            [{ text: "📊 Ovoz ishtirokchi", callback_data: "ba_add_poll" }, { text: "🗑 Ovoz tozalash", callback_data: "ba_clear_poll" }],
            [{ text: "❓ FAQ qo'shish", callback_data: "ba_add_faq" }, { text: "🎟 Mijoz promokodi", callback_data: "ba_add_cli_promo" }],
            [{ text: "📋 Buyurtmalar", callback_data: "ba_orders" }, { text: "🛡 Qorovul filtri", callback_data: "ba_guard_cfg" }],
            [{ text: "🔘 Tugmalar nomi", callback_data: "ba_btns" }, { text: "📢 Avto-Post", callback_data: "ba_autopost" }],
            [{ text: "💳 Karta", callback_data: "ba_card" }, { text: "📢 Majburiy kanal", callback_data: "ba_sub" }],
            [{ text: "👥 Referal narx", callback_data: "ba_ref_cfg" }, { text: "📞 Aloqa matni", callback_data: "ba_contact" }],
            [{ text: "✏️ /start matni", callback_data: "ba_welcome" }, { text: "📨 Rassilka", callback_data: "ba_cast" }],
            [{ text: "🔄 Shablon katalogini tozalash", callback_data: "ba_reset" }]
          ].map(row => row.filter(button => adminToolFits(tplObj.engine, button.callback_data))).filter(row => row.length)
        }
      });
      return;
    }

    if (bstate === "wait_cast") {
      await setBState(env, botId, uid, "");
      const allBu = await env.DB.prepare(`SELECT user_id FROM bot_users WHERE bot_id = ?`).bind(botId).all();
      const list = allBu.results || [];
      let okCnt = 0;
      for (const r of list) {
        const res = await tgApi(clientToken, "copyMessage", { chat_id: r.user_id, from_chat_id: msg.chat.id, message_id: msg.message_id });
        if (res.ok) okCnt++;
      }
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `📨 Rassilka yakunlandi: <b>${okCnt} / ${list.length}</b> obunachiga yetkazildi!`, parse_mode: "HTML" });
    }

    if (bstate && bstate !== "template_request") {
      let botRep = "";
      if (bstate === "wait_welcome" && text) { botCfg.welcome = text; await saveCfg(); botRep = "✏️ <b>/start xabari yangilandi!</b>"; }
      else if (bstate === "wait_btns" && text) {
        const [b1, b2] = text.split("|").map((s) => s.trim());
        if (b1 && b2) {
          botCfg.btn1 = b1;
          botCfg.btn2 = b2;
          await saveCfg();
          botRep = `🔘 <b>Tugmalar yangilandi:</b> ${esc(b1)} | ${esc(b2)}`;
        } else botRep = "❌ Format: <code>1-tugma | 2-tugma</code>";
      } else if (bstate === "wait_guard_cfg" && text) {
        const [a1, a2, a3, a4] = text.split(/\s+/).map(Number);
        if (!isNaN(a1) && !isNaN(a2) && !isNaN(a3)) {
          botCfg.guard = { anti_link: a1 ? 1 : 0, anti_swear: a2 ? 1 : 0, anti_service: a3 ? 1 : 0, anti_forward: a4 ? 1 : 0 };
          await saveCfg();
          botRep = `🛡 <b>Qorovul filtri saqlandi:</b> ${botCfg.guard.anti_link} ${botCfg.guard.anti_swear} ${botCfg.guard.anti_service} ${botCfg.guard.anti_forward}`;
        } else botRep = "❌ Format: <code>1 1 1 0</code>";
      } else if (bstate === "wait_faq" && text) {
        const [q, a] = text.split("|").map((s) => s.trim());
        if (q && a) {
          botCfg.faqs = botCfg.faqs || [];
          botCfg.faqs.push({ q, a });
          await saveCfg();
          botRep = `❓ <b>FAQ qo'shildi:</b> ${esc(q)}`;
        } else botRep = "❌ Format: <code>Savol | Javob matni</code>";
      } else if (bstate === "wait_cli_promo" && text) {
        const [c, pct] = text.split("|").map((s) => s.trim());
        if (c && !isNaN(Number(pct))) {
          botCfg.promos = botCfg.promos || [];
          botCfg.promos.push({ code: c.toUpperCase(), pct: Math.min(90, Math.max(1, Number(pct))) });
          await saveCfg();
          botRep = `🎟 <b>Mijoz promokodi yaratildi:</b> <code>${c.toUpperCase()}</code> (-${pct}%)`;
        } else botRep = "❌ Format: <code>SALE20 | 20</code>";
      } else if (bstate === "wait_card" && text) { botCfg.card = text; await saveCfg(); botRep = `💳 <b>To'lov kartasi saqlandi:</b> <code>${esc(text)}</code>`; }
      else if (bstate === "wait_contact" && text) { botCfg.contact = text; await saveCfg(); botRep = "📞 <b>Aloqa / Manzil yangilandi!</b>"; }
      else if (bstate === "wait_sub" && text) {
        botCfg.sub_channel = text.toLowerCase() === "off" ? "" : (text.startsWith("@") ? text : `@${text}`);
        await saveCfg();
        botRep = botCfg.sub_channel ? `📢 <b>Majburiy kanal ulandi:</b> ${botCfg.sub_channel}` : "📢 <b>Majburiy obuna o'chirildi.</b>";
      } else if (bstate === "wait_ref_cfg" && text) {
        const [rb, mw] = text.split(/\s+/).map(Number);
        if (!isNaN(rb) && !isNaN(mw)) {
          botCfg.ref_bonus = rb;
          botCfg.min_withdraw = mw;
          await saveCfg();
          botRep = `👥 <b>Referal saqlandi:</b> Bonus ${rb} so'm | Min yechish ${mw} so'm`;
        } else botRep = "❌ 2 ta raqam yozing (masalan: <code>500 5000</code>).";
      } else if (bstate === "wait_prod" && text) {
        const [name, price, desc] = text.split("|").map((s) => s.trim());
        const photoId = msg.photo ? msg.photo[msg.photo.length - 1].file_id : "";
        if (name && price) {
          botCfg.products = botCfg.products || [];
          botCfg.products.push({ name, price: price.replace(/\D/g, "") || price, desc: desc || "", photo: photoId });
          await saveCfg();
          botRep = `✅ <b>${esc(name)}</b> (${Number(price.replace(/\D/g, "") || 0).toLocaleString()} so'm) qo'shildi!`;
        } else botRep = "❌ Format: <code>Nomi | Narxi | Tavsifi</code>";
      } else if (bstate === "wait_edit_prod" && text) {
        const [numStr, name, price, desc] = text.split("|").map((s) => s.trim());
        const idx = Number(numStr) - 1;
        if (botCfg.products?.[idx] && name && price) {
          botCfg.products[idx] = { ...botCfg.products[idx], name, price: price.replace(/\D/g, "") || price, desc: desc || "" };
          await saveCfg();
          botRep = `✏️ <b>#${idx + 1} ${esc(name)}</b> yangilandi!`;
        } else botRep = "❌ Format: <code>Raqam | Yangi nomi | Yangi narxi | Tavsifi</code>";
      } else if (bstate === "wait_del_prod" && text) {
        const idx = Number(text) - 1;
        if (botCfg.products?.[idx]) {
          const removed = botCfg.products.splice(idx, 1)[0];
          await saveCfg();
          botRep = `🗑 <b>${esc(removed.name)}</b> o'chirildi.`;
        } else botRep = "⚠️ Bunday tartib raqam topilmadi.";
      } else if (bstate === "wait_key" && text) {
        const [title, price, secret] = text.split("|").map((s) => s.trim());
        if (title && price && secret) {
          botCfg.keys = botCfg.keys || [];
          botCfg.keys.push({ title, price: price.replace(/\D/g, "") || price, secret });
          await saveCfg();
          botRep = `🔑 <b>${esc(title)}</b> avto-sotuv zaxirasiga qo'shildi!`;
        } else botRep = "❌ Format: <code>Nomi | Narxi | Kalit</code>";
      } else if (bstate === "wait_poll" && text) {
        botCfg.poll_items = botCfg.poll_items || [];
        botCfg.poll_items.push({ name: text, votes: 0 });
        await saveCfg();
        botRep = `📊 <b>${esc(text)}</b> ovoz berish ro'yxatiga qo'shildi!`;
      } else if (bstate === "wait_autopost" && text) {
        const [ch, postText, btnName, btnUrl] = text.split("|").map((s) => s.trim());
        if (ch && postText) {
          const kb = btnName && btnUrl ? { inline_keyboard: [[{ text: btnName, url: btnUrl }]] } : undefined;
          const r = await tgApi(clientToken, "sendMessage", { chat_id: ch, text: postText, parse_mode: "HTML", reply_markup: kb });
          botRep = r.ok ? `📢 Post <b>${esc(ch)}</b> kanaliga joylandi!` : `❌ Kanalga yuborilmadi (bot kanalda admin bo'lishi kerak).`;
        } else botRep = "❌ Format: <code>@kanal | Matn | Tugma | URL</code>";
      } else if (bstate === "wait_quiz" && text) {
        const parts = text.split("|").map((s) => s.trim());
        if (parts.length >= 5) {
          const q = parts[0];
          const a = parts[1];
          const b = parts[2];
          const c = parts[3];
          const d = parts.length >= 6 ? parts[4] : "";
          const ans = parts[parts.length - 1].toUpperCase();
          botCfg.quizzes = botCfg.quizzes || [];
          botCfg.quizzes.push({ q, a, b, c, d, ans });
          await saveCfg();
          botRep = `🎓 Yangi test savoli qo'shildi (Jami: ${botCfg.quizzes.length} ta).`;
        } else botRep = "❌ Format: <code>Savol | A | B | C | D | To'g'ri harf</code>";
      } else if (bstate === "wait_media_code" && text) {
        const [codePart, titlePart] = text.split("|").map((s) => s.trim());
        await setBState(env, botId, uid, `wait_media_file:${codePart.toLowerCase()}:${titlePart || codePart}`);
        return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `📥 Endi <b>${esc(codePart)}</b> kodi uchun video, fayl yoki rasm yuboring:`, parse_mode: "HTML" });
      } else if (bstate.startsWith("wait_media_file:")) {
        const [, code, title] = bstate.split(":");
        botCfg.media = botCfg.media || {};
        botCfg.media[code] = { chat_id: msg.chat.id, message_id: msg.message_id, title: title || code, hits: 0 };
        await saveCfg();
        await setBState(env, botId, uid, "");
        return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `✅ <b>${esc(code)}</b> kodi bazaga saqlandi!`, parse_mode: "HTML" });
      }

      await setBState(env, botId, uid, "");
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: botRep || "ℹ️ Amal yakunlandi.", parse_mode: "HTML" });
    }
  }

  if (ownerPlan.meta.canForceSub && botCfg.sub_channel && uid !== Number(botRow.owner_id)) {
    const m = await tgApi(clientToken, "getChatMember", { chat_id: botCfg.sub_channel, user_id: uid });
    if (!m.ok || ["left", "kicked"].includes(m.result?.status)) {
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `⚠️ Botdan foydalanish uchun avval ${botCfg.sub_channel} kanaliga obuna bo'ling!`,
        reply_markup: { inline_keyboard: [[{ text: "📢 Obuna bo'lish", url: `https://t.me/${botCfg.sub_channel.replace("@", "")}` }]] }
      });
    }
  }

  if (text === "/start" || text.startsWith("/start ")) {
    const param = text.replace("/start", "").trim();
    if (botCfg.tpl === "media" && param && (botCfg.media || {})[param.toLowerCase()]) {
      const item = botCfg.media[param.toLowerCase()];
      item.hits = (item.hits || 0) + 1;
      await saveCfg();
      return tgApi(clientToken, "copyMessage", { chat_id: msg.chat.id, from_chat_id: item.chat_id, message_id: item.message_id });
    }

    await setBState(env, botId, uid, "");
    return tgApi(clientToken, "sendMessage", {
      chat_id: msg.chat.id,
      text: `🧩 <b>${tplObj.name}</b>\n\n${botCfg.welcome}` + footer,
      parse_mode: "HTML",
      reply_markup: { keyboard: [[{ text: btn1Label }, { text: btn2Label }], [{ text: "📝 " + tplObj.requestLabel }]], resize_keyboard: true }
    });
  }

  if (msg.chat.type === "private" && text === "📝 " + tplObj.requestLabel) {
    await setBState(env,botId,uid,"template_request");
    return tgApi(clientToken,"sendMessage",{chat_id:uid,text:tplObj.requestPrompt + "\n\nBekor qilish uchun /start bosing."});
  }
  if (msg.chat.type === "private" && bstate === "template_request") {
    if (!text || text.length > 1500) return tgApi(clientToken,"sendMessage",{chat_id:uid,text:"1–1500 belgidan iborat matn yuboring."});
    const saved = await env.DB.prepare("INSERT INTO template_requests(user_id,body,created_at) VALUES(?,?,?)").bind(uid,text,Date.now()).run();
    await setBState(env,botId,uid,"");
    const ref = tplObj.no + "-" + saved.meta.last_row_id;
    await tgApi(clientToken,"sendMessage",{chat_id:botRow.owner_id,text:tplObj.name + " · " + tplObj.requestLabel + " #" + ref + "\n[T:" + tplObj.no + "] [ID:" + uid + "]\n" + text});
    return tgApi(clientToken,"sendMessage",{chat_id:uid,text:"✅ Murojaatingiz saqlandi. Raqami: " + ref});
  }

  // 1. MARKET ENGINE
  if (botCfg.tpl === "market") {
    if (text === btn1Label) {
      const prods = (botCfg.products || []).slice(0, itemCap);
      if (!prods.length) return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "📭 Hozircha katalog bo'sh." });
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `🛍 <b>${tplObj.name}:</b>`, parse_mode: "HTML", reply_markup: { inline_keyboard: prods.map((p, i) => [{ text: `${p.name} — ${Number(p.price).toLocaleString()} so'm`, callback_data: `view_p:${i}` }]) } });
    } else if (text === btn2Label) {
      return sendCartView(clientToken, msg.chat.id, draftObj, botCfg, footer);
    } else if (bstate === "wait_cart_promo" && text) {
      await setBState(env, botId, uid, "");
      const found = (botCfg.promos || []).find((x) => x.code === text.toUpperCase());
      if (!found) return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "❌ Promokod topilmadi." });
      draftObj.discount = found.pct;
      await setBDraft(env, botId, uid, draftObj);
      await tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `🎉 <b>-${found.pct}%</b> chegirma qo'llanildi!`, parse_mode: "HTML" });
      return sendCartView(clientToken, msg.chat.id, draftObj, botCfg, footer);
    } else if (bstate === "market_phone") {
      draftObj.phone = msg.contact ? msg.contact.phone_number : text;
      await setBDraft(env, botId, uid, draftObj);
      await setBState(env, botId, uid, "market_addr");
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `📍 <b>${tplObj.inputLabel}</b> ni yuboring:`, parse_mode: "HTML", reply_markup: { remove_keyboard: true } });
    } else if (bstate === "market_addr" && text) {
      const cart = draftObj.cart || [];
      const rawTotal = cart.reduce((s, x) => s + Number(x.price || 0) * (x.qty || 1), 0);
      const disc = Number(draftObj.discount || 0);
      draftObj.addr = text;
      draftObj.total = Math.round(rawTotal * (1 - disc / 100));
      await setBDraft(env, botId, uid, draftObj);
      await setBState(env, botId, uid, "");
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `💰 Jami to'lov: <b>${draftObj.total.toLocaleString()} so'm</b>\nTo'lov turini tanlang:`, parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: "💵 Naqd", callback_data: "pay_method:cash" }, { text: "💳 Karta", callback_data: "pay_method:card" }]] } });
    } else if (bstate === "market_check" && msg.photo) {
      await setBState(env, botId, uid, "");
      await finishMarketOrder(clientToken, env, botId, botRow.owner_id, tplObj, uid, msg.from.first_name, draftObj, "💳 Karta (Chek)", msg.photo[msg.photo.length - 1].file_id, footer, btn1Label, btn2Label);
      return;
    }
  }

  // 2. DONAT / TOPUP ENGINE
  if (botCfg.tpl === "donat") {
    if (text === btn1Label) {
      const prods = (botCfg.products || []).slice(0, itemCap);
      if (!prods.length) return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "📭 Hozircha paketlar qo'shilmagan." });
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `💎 <b>${tplObj.name}:</b>`, parse_mode: "HTML", reply_markup: { inline_keyboard: prods.map((p, i) => [{ text: `${p.name} — ${Number(p.price).toLocaleString()} so'm`, callback_data: `view_p:${i}` }]) } });
    } else if (text === btn2Label) {
      const bal = Number(buRow?.balance || 0);
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `👤 <b>${tplObj.name} — PROFIL</b>\n🆔 <b>ID:</b> <code>${uid}</code>\n💰 <b>Ichki balans:</b> <b>${bal.toLocaleString()} so'm</b>` + footer,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "💳 Balans to'ldirish", callback_data: "cli_topup" }, { text: "📜 Buyurtmalarim", callback_data: "cli_my_orders" }]] }
      });
    } else if (bstate === "wait_topup_amt" && text) {
      const amt = Number(text.replace(/\D/g, ""));
      if (!amt || amt < 1000) return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "❌ Kamida 1000 so'm kiriting." });
      await setBState(env, botId, uid, `wait_topup_chk:${amt}`);
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `💳 Summa: <b>${amt.toLocaleString()} so'm</b>\nKarta: <code>${esc(botCfg.card || "Karta kiritilmagan")}</code>\nChek rasmini yuboring:`, parse_mode: "HTML" });
    } else if (bstate.startsWith("wait_topup_chk:") && msg.photo) {
      const amt = Number(bstate.split(":")[1]);
      await setBState(env, botId, uid, "");
      await tgApi(clientToken, "sendPhoto", {
        chat_id: botRow.owner_id,
        photo: msg.photo[msg.photo.length - 1].file_id,
        caption: `💰 <b>BALANS TO'LDIRISH CHEKI</b>\n👤 ${esc(msg.from.first_name)} (ID: <code>${uid}</code>)\nSumma: <b>${amt.toLocaleString()} so'm</b>`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: `✅ +${amt.toLocaleString()} qo'shish`, callback_data: `topup_ok:${uid}:${amt}` }, { text: "❌ Rad", callback_data: `ord_no:${uid}:0` }]] }
      });
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "✅ Chekingiz adminga yuborildi!" + footer, parse_mode: "HTML" });
    }
    let parsed = null;
    try { parsed = JSON.parse(bstate); } catch {}
    if (parsed && parsed.step === "donat_gid" && text) {
      await setBState(env, botId, uid, JSON.stringify({ step: "donat_pay_choice", p: parsed.p, gid: text }));
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `🆔 ${tplObj.inputLabel}: <code>${esc(text)}</code>\n💰 Narx: <b>${Number(parsed.p.price).toLocaleString()} so'm</b>\nTo'lov usulini tanlang:`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "💳 Karta (Chek)", callback_data: "donat_pay:card" }, { text: "💰 Balansdan", callback_data: "donat_pay:bal" }]] }
      });
    } else if (parsed && parsed.step === "donat_check" && msg.photo) {
      await setBState(env, botId, uid, "");
      const ordRes = await env.DB.prepare(
        `INSERT INTO bot_orders (bot_id, user_id, user_name, kind, title, details, amount, status, created_at) VALUES (?, ?, ?, 'donat', ?, ?, ?, 'pending', ?)`
      ).bind(botId, uid, msg.from.first_name, parsed.p.name, `${tplObj.inputLabel}: ${parsed.gid}`, Number(parsed.p.price || 0), Date.now()).run();
      const ordId = ordRes.meta?.last_row_id || 0;
      await tgApi(clientToken, "sendPhoto", { chat_id: botRow.owner_id, photo: msg.photo[msg.photo.length - 1].file_id, caption: `🎮 <b>${tplObj.name} #${ordId}</b>\n📦 ${esc(parsed.p.name)}\n🆔 ${tplObj.inputLabel}: <code>${esc(parsed.gid)}</code>`, parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: "✅ Tasdiq", callback_data: `ord_ok:${uid}:${ordId}` }, { text: "❌ Rad", callback_data: `ord_no:${uid}:${ordId}` }]] } });
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `✅ Buyurtma <b>#${ordId}</b> cheki yuborildi!` + footer, parse_mode: "HTML" });
    }
  }

  // 3. REFERAL & LEADERBOARD ENGINE
  if (botCfg.tpl === "referal") {
    const bal = Number(buRow?.balance || 0);
    if (text === btn1Label) {
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `🔗 <b>Shaxsiy havolangiz:</b>\n<code>https://t.me/${botRow.username}?start=${uid}</code>\n\n🎁 Har bir taklif: <b>${Number(botCfg.ref_bonus || 500).toLocaleString()} so'm</b>` + footer, parse_mode: "HTML" });
    }
    if (text === btn2Label) {
      const topRes = await env.DB.prepare(`SELECT name, ref_count FROM bot_users WHERE bot_id = ? AND ref_count > 0 ORDER BY ref_count DESC LIMIT 5`).bind(botId).all();
      const topTxt = (topRes.results || []).map((r, i) => `${i + 1}. ${esc(r.name || "User")} — <b>${r.ref_count} ta</b>`).join("\n") || "Hali reyting shakllanmagan";
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `💰 <b>Balans:</b> <b>${bal.toLocaleString()} so'm</b>\n👥 <b>Takliflaringiz:</b> ${buRow?.ref_count || 0} ta\n💳 <b>Min yechish:</b> ${Number(botCfg.min_withdraw || 5000).toLocaleString()} so'm\n\n🏆 <b>TOP HAMKORLAR:</b>\n${topTxt}` + footer,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "💸 Kartaga pul yechish", callback_data: "cli_withdraw" }]] }
      });
    }
    if (bstate === "cli_wd_card" && text) {
      await setBState(env, botId, uid, "");
      await env.DB.prepare(`UPDATE bot_users SET balance = 0 WHERE bot_id = ? AND user_id = ?`).bind(botId, uid).run();
      await tgApi(clientToken, "sendMessage", {
        chat_id: botRow.owner_id,
        text: `💸 <b>PUL YECHISH SO'ROVI</b>\n👤 ${esc(msg.from.first_name)} (ID: <code>${uid}</code>)\n💰 <b>${bal.toLocaleString()} so'm</b>\n💳 <code>${esc(text)}</code>`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "✅ To'landi", callback_data: `cli_wd_ok:${uid}:${bal}` }, { text: "❌ Rad", callback_data: `cli_wd_no:${uid}:${bal}` }]] }
      });
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "✅ Pul yechish so'rovingiz adminga yuborildi!" + footer, parse_mode: "HTML" });
    }
  }

  // 4. MEDIA / CINEMA / LIBRARY ENGINE
  if (botCfg.tpl === "media") {
    if (text === btn1Label) {
      const codes = Object.entries(botCfg.media || {}).slice(0, 15).map(([k, v]) => `• <code>${esc(k)}</code> — ${esc(v.title || k)}`).join("\n");
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `🎬 <b>${tplObj.inputLabel}</b> ni yozib yuboring:` + (codes ? `\n\n📂 <b>Mavjud kodlar:</b>\n${codes}` : ""),
        parse_mode: "HTML"
      });
    }
    if (text === btn2Label) {
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `ℹ️ <b>${tplObj.name}</b>\n\n${esc(botCfg.contact || tplObj.note)}` + footer, parse_mode: "HTML" });
    }
    if (text) {
      const item = (botCfg.media || {})[text.toLowerCase()];
      if (item) {
        item.hits = (item.hits || 0) + 1;
        await saveCfg();
        return tgApi(clientToken, "copyMessage", { chat_id: msg.chat.id, from_chat_id: item.chat_id, message_id: item.message_id });
      }
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `⚠️ «<b>${esc(text)}</b>» kodi bo'yicha fayl topilmadi. Kodni tekshirib qayta yuboring.`, parse_mode: "HTML" });
    }
  }

  // 5. QUIZ & LEADERBOARD ENGINE
  if (botCfg.tpl === "quiz") {
    if (text === btn1Label) {
      const qs = (botCfg.quizzes || []).slice(0, itemCap);
      if (!qs.length) return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "📭 Hozircha test savollari qo'shilmagan." });
      draftObj.qscore = 0;
      await setBDraft(env, botId, uid, draftObj);
      return sendQuizQuestion(clientToken, msg.chat.id, qs[0], 0, qs.length);
    }
    if (text === btn2Label) {
      const topRes = await env.DB.prepare(`SELECT name, best_score FROM bot_users WHERE bot_id = ? AND best_score > 0 ORDER BY best_score DESC LIMIT 10`).bind(botId).all();
      const topTxt = (topRes.results || []).map((r, i) => `${i + 1}. ${esc(r.name || "O'quvchi")} — <b>${r.best_score} ball</b>`).join("\n") || "Hali natijalar yo'q";
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `🏆 <b>${tplObj.name} — TOP 10 REYTING:</b>\n\n${topTxt}` + footer, parse_mode: "HTML" });
    }
  }

  // 6. FORM / CRM / APPLICATION ENGINE
  if (botCfg.tpl === "form") {
    if (text === btn1Label) {
      await setBState(env, botId, uid, "f_step1");
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `📝 <b>${tplObj.name}</b>\n1️⃣ Ism va familiyangiz:`, parse_mode: "HTML" });
    }
    if (text === btn2Label) {
      const myOrds = await env.DB.prepare(`SELECT * FROM bot_orders WHERE bot_id = ? AND user_id = ? ORDER BY id DESC LIMIT 5`).bind(botId, uid).all();
      const rows = myOrds.results || [];
      const txt = rows.length ? rows.map((o) => `• <b>#${o.id}</b> ${esc(o.title)} — <i>${o.status.toUpperCase()}</i>`).join("\n") : "📭 Sizda hali yuborilgan arizalar yo'q.";
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `📋 <b>ARIZALARINGIZ HOLATI:</b>\n\n${txt}` + footer, parse_mode: "HTML" });
    }
    if (bstate === "f_step1" && text) {
      draftObj.f_name = text;
      await setBDraft(env, botId, uid, draftObj);
      await setBState(env, botId, uid, "f_step2");
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "2️⃣ Telefon raqamingizni yuboring:", reply_markup: { keyboard: [[{ text: "📱 Telefon", request_contact: true }]], resize_keyboard: true, one_time_keyboard: true } });
    }
    if (bstate === "f_step2") {
      draftObj.f_phone = msg.contact ? msg.contact.phone_number : text;
      await setBDraft(env, botId, uid, draftObj);
      await setBState(env, botId, uid, "f_step3");
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `3️⃣ <b>${tplObj.inputLabel}</b> ni yuboring (matn, rasm yoki fayl):`, parse_mode: "HTML", reply_markup: { remove_keyboard: true } });
    }
    if (bstate === "f_step3") {
      await setBState(env, botId, uid, "");
      const infoText = text || "(Fayl / Rasm biriktirilgan)";
      const ordRes = await env.DB.prepare(
        `INSERT INTO bot_orders (bot_id, user_id, user_name, kind, title, details, amount, status, created_at) VALUES (?, ?, ?, 'form', ?, ?, 0, 'pending', ?)`
      ).bind(botId, uid, draftObj.f_name || msg.from.first_name, tplObj.name, `${draftObj.f_phone} | ${infoText}`, Date.now()).run();
      const ordId = ordRes.meta?.last_row_id || 0;
      await tgApi(clientToken, "sendMessage", {
        chat_id: botRow.owner_id,
        text: `📝 <b>${tplObj.name} #${ordId}</b>\n👤 ${esc(draftObj.f_name)}\n📱 <code>${esc(draftObj.f_phone)}</code>\n💬 ${esc(infoText)}`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "✅ Qabul", callback_data: `ord_ok:${uid}:${ordId}` }, { text: "❌ Rad", callback_data: `ord_no:${uid}:${ordId}` }]] }
      });
      if (msg.photo || msg.document) {
        await tgApi(clientToken, "copyMessage", { chat_id: botRow.owner_id, from_chat_id: msg.chat.id, message_id: msg.message_id });
      }
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `✅ Arizangiz <b>#${ordId}</b> raqami bilan qabul qilindi!` + footer,
        parse_mode: "HTML",
        reply_markup: { keyboard: [[{ text: btn1Label }, { text: btn2Label }]], resize_keyboard: true }
      });
    }
  }

  // 7. BOOKING ENGINE
  if (botCfg.tpl === "booking") {
    if (text === btn1Label) {
      const prods = (botCfg.products || []).slice(0, itemCap);
      if (!prods.length) return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "📭 Hozircha xizmatlar qo'shilmagan." });
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `📅 <b>${tplObj.name}:</b>`, parse_mode: "HTML", reply_markup: { inline_keyboard: prods.map((p, i) => [{ text: `${p.name} — ${Number(p.price).toLocaleString()} so'm`, callback_data: `view_p:${i}` }]) } });
    } else if (text === btn2Label) {
      const myOrds = await env.DB.prepare(`SELECT * FROM bot_orders WHERE bot_id = ? AND user_id = ? ORDER BY id DESC LIMIT 5`).bind(botId, uid).all();
      const rows = myOrds.results || [];
      const txt = rows.length ? rows.map((o) => `• <b>#${o.id}</b> ${esc(o.title)} (${esc(o.details)}) — <i>${o.status.toUpperCase()}</i>`).join("\n") : "📭 Sizda hali bronlar yo'q.";
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `📅 <b>MENING BRONLARIM:</b>\n\n${txt}\n\n📞 ${esc(botCfg.contact || tplObj.note)}` + footer, parse_mode: "HTML" });
    }
    let parsed = null;
    try { parsed = JSON.parse(bstate); } catch {}
    if (parsed && parsed.step === "book_time" && text) {
      await setBState(env, botId, uid, JSON.stringify({ step: "book_phone", p: parsed.p, time: text }));
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `🕒 Vaqt: <b>${esc(text)}</b>\n📱 Telefon raqamingizni yuboring:`,
        parse_mode: "HTML",
        reply_markup: { keyboard: [[{ text: "📱 Telefon yuborish", request_contact: true }]], resize_keyboard: true, one_time_keyboard: true }
      });
    } else if (parsed && parsed.step === "book_phone") {
      const phone = msg.contact ? msg.contact.phone_number : text;
      await setBState(env, botId, uid, "");
      const ordRes = await env.DB.prepare(
        `INSERT INTO bot_orders (bot_id, user_id, user_name, kind, title, details, amount, status, created_at) VALUES (?, ?, ?, 'booking', ?, ?, ?, 'pending', ?)`
      ).bind(botId, uid, msg.from.first_name, parsed.p.name, `${parsed.time} | ${phone}`, Number(parsed.p.price || 0), Date.now()).run();
      const ordId = ordRes.meta?.last_row_id || 0;
      await tgApi(clientToken, "sendMessage", {
        chat_id: botRow.owner_id,
        text: `📅 <b>${tplObj.name} #${ordId}</b>\n👤 ${esc(msg.from.first_name)}\n📱 <code>${esc(phone)}</code>\n🛠 ${esc(parsed.p.name)}\n🕒 ${esc(parsed.time)}`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "✅ Tasdiq", callback_data: `ord_ok:${uid}:${ordId}` }, { text: "❌ Bekor", callback_data: `ord_no:${uid}:${ordId}` }]] }
      });
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `✅ Bron so'rovingiz <b>#${ordId}</b> yuborildi!` + footer,
        parse_mode: "HTML",
        reply_markup: { keyboard: [[{ text: btn1Label }, { text: btn2Label }]], resize_keyboard: true }
      });
    }
  }

  // 8. AUTO-KEY ENGINE (GROUPED STOCK)
  if (botCfg.tpl === "autokey") {
    if (text === btn1Label) {
      const grouped = groupKeys(botCfg.keys || []).slice(0, itemCap);
      if (!grouped.length) return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "📭 Hozircha kalitlar tugagan." });
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `🔑 <b>${tplObj.name}:</b>`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: grouped.map((k, i) => [{ text: `${k.title} — ${Number(k.price).toLocaleString()} so'm (${k.count} ta)`, callback_data: `buy_key:${i}` }]) }
      });
    } else if (text === btn2Label) {
      const myOrds = await env.DB.prepare(`SELECT * FROM bot_orders WHERE bot_id = ? AND user_id = ? ORDER BY id DESC LIMIT 10`).bind(botId, uid).all();
      const rows = myOrds.results || [];
      const txt = rows.length ? rows.map((o) => `• <b>${esc(o.title)}</b>: <code>${esc(o.details)}</code>`).join("\n") : "📭 Sizda hali xarid qilingan kalitlar yo'q.";
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `🔑 <b>XARID QILINGAN KALITLARINGIZ:</b>\n\n${txt}` + footer, parse_mode: "HTML" });
    }
    let parsed = null;
    try { parsed = JSON.parse(bstate); } catch {}
    if (parsed && parsed.step === "key_check" && msg.photo) {
      await setBState(env, botId, uid, "");
      const kIdx = (botCfg.keys || []).findIndex((x) => x.title === parsed.title);
      if (kIdx !== -1) {
        const item = botCfg.keys.splice(kIdx, 1)[0];
        await saveCfg();
        await env.DB.prepare(
          `INSERT INTO bot_orders (bot_id, user_id, user_name, kind, title, details, amount, status, created_at) VALUES (?, ?, ?, 'autokey', ?, ?, ?, 'approved', ?)`
        ).bind(botId, uid, msg.from.first_name, item.title, item.secret, Number(item.price || 0), Date.now()).run();
        await tgApi(clientToken, "sendPhoto", { chat_id: botRow.owner_id, photo: msg.photo[msg.photo.length - 1].file_id, caption: `🔑 Avto-kalit sotildi: <b>${esc(item.title)}</b> (${esc(msg.from.first_name)})`, parse_mode: "HTML" });
        return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `✅ To'lov qabul qilindi!\n🔑 <b>${esc(item.title)}</b>:\n<code>${esc(item.secret)}</code>` + footer, parse_mode: "HTML" });
      }
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "⚠️ Kechirasiz, ushbu kalit zaxirada tugab qoldi. Admin bilan bog'laning." });
    }
  }

  // 9. POLL ENGINE
  if (botCfg.tpl === "poll") {
    if (text === btn1Label) {
      const items = (botCfg.poll_items || []).slice(0, itemCap);
      if (!items.length) return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "📭 Hozircha ishtirokchilar qo'shilmagan." });
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `📊 <b>${tplObj.name}</b> — ishtirokchini tanlang:`, parse_mode: "HTML", reply_markup: { inline_keyboard: items.map((x, i) => [{ text: `${x.name} (${x.votes || 0})`, callback_data: `vote:${i}` }]) } });
    }
    if (text === btn2Label) {
      return sendPollResults(clientToken, msg.chat.id, tplObj, botCfg.poll_items || [], footer);
    }
  }

  // 10. GUARD PRIVATE MENU
  if (botCfg.tpl === "guard") {
    if (text === btn1Label) {
      return tgApi(clientToken, "sendMessage", {
        chat_id: msg.chat.id,
        text: `🛡 <b>${tplObj.name}</b> ni guruhingizga qo'shish uchun pastdagi tugmani bosing va botga <b>Admin (Xabarlarni o'chirish)</b> huquqini bering:`,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "➕ Guruhga qo'shish", url: `https://t.me/${botRow.username}?startgroup=true` }]] }
      });
    }
    if (text === btn2Label) {
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `ℹ️ <b>Guruh qoidalari va buyruqlar:</b>\n• Reklama, ssilka va so'kinish avtomatik o'chiriladi.\n• Guruh adminlari xabarga reply qilib <code>/mute</code>, <code>/unmute</code>, <code>/ban</code> ishlatishi mumkin.` + footer, parse_mode: "HTML" });
    }
  }

  // 11. SUPPORT & FAQ ENGINE
  if (botCfg.tpl === "support") {
    if (text === btn1Label) {
      const faqs = botCfg.faqs || [];
      if (faqs.length) {
        const kb = faqs.map((f, i) => [{ text: `❓ ${f.q}`, callback_data: `faq_v:${i}` }]);
        kb.push([{ text: "✍️ Adminga xabar yozish", callback_data: "sup_ask" }]);
        return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `💬 <b>${tplObj.name}</b>\nTayyor savollardan birini tanlang yoki adminga yozing:`, parse_mode: "HTML", reply_markup: { inline_keyboard: kb } });
      }
      await setBState(env, botId, uid, "wait_sup_text");
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "✍️ <b>Murojaatingizni yozib yuboring</b> (matn, rasm, video yoki fayl):", parse_mode: "HTML" });
    }
    if (text === btn2Label) {
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `ℹ️ <b>${tplObj.name}</b>\n\n${esc(botCfg.contact || tplObj.note)}` + footer, parse_mode: "HTML" });
    }
  }

  // ADMIN REPLY TO USER IN CLIENT BOT
  if (uid === Number(botRow.owner_id) && msg.reply_to_message && text) {
    const m = ((msg.reply_to_message.text || msg.reply_to_message.caption || "")).match(/\[ID:(\d+)\]/);
    if (m && msg.reply_to_message.from?.id === botId && ((msg.reply_to_message.text || msg.reply_to_message.caption || "").includes("[T:" + tplObj.no + "]") || (allowLegacy && !(msg.reply_to_message.text || msg.reply_to_message.caption || "").includes("[T:")))) {
      await tgApi(clientToken, "sendMessage", { chat_id: Number(m[1]), text: `💬 <b>Admin:</b> ${esc(text)}`, parse_mode: "HTML" });
      return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: `✅ Javob ID <code>${m[1]}</code> ga yuborildi!`, parse_mode: "HTML" });
    }
  }

  // FORWARD USER MESSAGE / MEDIA TO BOT OWNER
  if (uid !== Number(botRow.owner_id) && (text || msg.photo || msg.document || msg.voice)) {
    await setBState(env, botId, uid, "");
    await tgApi(clientToken, "sendMessage", {
      chat_id: botRow.owner_id,
      text: `📩 <b>${tplObj.name}</b> [T:${tplObj.no}] [ID:${uid}] ${esc(msg.from.first_name)}:\n${esc(text || "(Media xabar)")}\n<i>Javob uchun Reply qiling.</i>`,
      parse_mode: "HTML"
    });
    if (!text) {
      await tgApi(clientToken, "copyMessage", { chat_id: botRow.owner_id, from_chat_id: msg.chat.id, message_id: msg.message_id });
    }
    return tgApi(clientToken, "sendMessage", { chat_id: msg.chat.id, text: "✅ Xabaringiz adminga yetkazildi!" + footer, parse_mode: "HTML" });
  }
}

function groupKeys(keysList) {
  const map = new Map();
  for (const k of keysList) {
    if (!map.has(k.title)) map.set(k.title, { title: k.title, price: k.price, count: 0 });
    map.get(k.title).count++;
  }
  return Array.from(map.values());
}

async function sendCartView(token, chatId, draftObj, botCfg, footer) {
  const cart = draftObj.cart || [];
  if (!cart.length) {
    return tgApi(token, "sendMessage", {
      chat_id: chatId,
      text: "🛒 <b>Savatchangiz hozircha bo'sh!</b>" + footer,
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: [[{ text: "📜 Buyurtmalarim", callback_data: "cli_my_orders" }]] }
    });
  }
  const rawTotal = cart.reduce((s, x) => s + Number(x.price || 0) * (x.qty || 1), 0);
  const disc = Number(draftObj.discount || 0);
  const finalTotal = Math.round(rawTotal * (1 - disc / 100));
  const lines = cart.map((x, i) => `${i + 1}. <b>${esc(x.name)}</b> (${x.qty} x ${Number(x.price).toLocaleString()}) = <b>${(x.qty * x.price).toLocaleString()} so'm</b>`).join("\n");
  const kb = cart.map((x, i) => [
    { text: `➖`, callback_data: `cart_q:${i}:-1` },
    { text: `${x.name} (${x.qty})`, callback_data: "none" },
    { text: `➕`, callback_data: `cart_q:${i}:1` }
  ]);
  kb.push([{ text: "🎟 Promokod", callback_data: "cart_promo" }, { text: "📜 Buyurtmalarim", callback_data: "cli_my_orders" }]);
  kb.push([{ text: "✅ Buyurtma berish", callback_data: "checkout" }, { text: "🗑 Tozalash", callback_data: "clear_cart" }]);

  return tgApi(token, "sendMessage", {
    chat_id: chatId,
    text:
      `🛒 <b>SAVATCHA:</b>\n\n${lines}\n\n` +
      (disc ? `🎟 Chegirma: <b>-${disc}%</b>\n` : "") +
      `💰 <b>Jami:</b> <b>${finalTotal.toLocaleString()} so'm</b>` + footer,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: kb }
  });
}

async function sendPollResults(token, chatId, tplObj, items, footer) {
  const total = items.reduce((s, x) => s + Number(x.votes || 0), 0);
  const lines = items.map((x, i) => {
    const v = Number(x.votes || 0);
    const pct = total > 0 ? Math.round((v / total) * 100) : 0;
    const filled = Math.round(pct / 10);
    const bar = "▓".repeat(filled) + "░".repeat(10 - filled);
    return `${i + 1}. <b>${esc(x.name)}</b> — <b>${v}</b> (${pct}%)\n<code>${bar}</code>`;
  }).join("\n\n") || "Ishtirokchilar yo'q";

  return tgApi(token, "sendMessage", {
    chat_id: chatId,
    text: `📊 <b>${tplObj.name} — JONLI NATIJALAR</b>\nJami ovozlar: <b>${total} ta</b>\n\n${lines}` + footer,
    parse_mode: "HTML"
  });
}

async function getOrCreateBotUser(env, botId, userId, userCap, firstName = "") {
  let row = await env.DB.prepare(`SELECT * FROM bot_users WHERE bot_id = ? AND user_id = ?`).bind(botId, userId).first();
  if (!row) {
    const cnt = await env.DB.prepare(`SELECT COUNT(*) AS c FROM bot_users WHERE bot_id = ?`).bind(botId).first();
    if (Number(cnt?.c || 0) < userCap) {
      await env.DB.prepare(`INSERT OR IGNORE INTO bot_users (bot_id, user_id, name, joined_at) VALUES (?, ?, ?, ?)`).bind(botId, userId, firstName, Date.now()).run();
      row = await env.DB.prepare(`SELECT * FROM bot_users WHERE bot_id = ? AND user_id = ?`).bind(botId, userId).first();
    }
  } else if (firstName && row.name !== firstName) {
    await env.DB.prepare(`UPDATE bot_users SET name = ? WHERE bot_id = ? AND user_id = ?`).bind(firstName, botId, userId).run();
  }
  return row;
}

async function setBState(env, botId, userId, st) {
  await env.DB.prepare(`UPDATE bot_users SET state = ? WHERE bot_id = ? AND user_id = ?`).bind(st, botId, userId).run();
}

async function setBDraft(env, botId, userId, obj) {
  await env.DB.prepare(`UPDATE bot_users SET draft = ? WHERE bot_id = ? AND user_id = ?`).bind(JSON.stringify(obj), botId, userId).run();
}

async function sendQuizQuestion(token, chatId, qObj, idx, total) {
  const btns = [
    { text: "A", callback_data: `qans:${idx}:A` },
    { text: "B", callback_data: `qans:${idx}:B` },
    { text: "C", callback_data: `qans:${idx}:C` }
  ];
  let optText = `A) ${esc(qObj.a)}\nB) ${esc(qObj.b)}\nC) ${esc(qObj.c)}`;
  if (qObj.d) {
    optText += `\nD) ${esc(qObj.d)}`;
    btns.push({ text: "D", callback_data: `qans:${idx}:D` });
  }
  return tgApi(token, "sendMessage", {
    chat_id: chatId,
    text: `❓ <b>${idx + 1}/${total}:</b> ${esc(qObj.q)}\n\n${optText}`,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: [btns] }
  });
}

async function finishMarketOrder(clientToken, env, botId, ownerId, tplObj, uid, firstName, draft, payText, photoId, footer, btn1Label, btn2Label) {
  const itemsSummary = (draft.cart || []).map((x) => `${x.name} x${x.qty}`).join(", ");
  await setBDraft(env, botId, uid, {});
  const ordRes = await env.DB.prepare(
    `INSERT INTO bot_orders (bot_id, user_id, user_name, kind, title, details, amount, status, created_at) VALUES (?, ?, ?, 'market', ?, ?, ?, 'pending', ?)`
  ).bind(botId, uid, firstName, itemsSummary || tplObj.name, `${draft.phone} | ${draft.addr} | ${payText}`, Number(draft.total || 0), Date.now()).run();
  const ordId = ordRes.meta?.last_row_id || 0;

  const summary =
    `🛍 <b>${tplObj.name} — BUYURTMA #${ordId}</b>\n` +
    `👤 ${esc(firstName)}\n` +
    `📦 ${esc(itemsSummary)}\n` +
    `📱 <code>${esc(draft.phone)}</code>\n` +
    `📍 ${esc(draft.addr)}\n` +
    `💳 ${payText}\n` +
    `💰 <b>${Number(draft.total || 0).toLocaleString()} so'm</b>`;
  const kb = { inline_keyboard: [[{ text: "✅ Qabul", callback_data: `ord_ok:${uid}:${ordId}` }, { text: "❌ Bekor", callback_data: `ord_no:${uid}:${ordId}` }]] };
  if (photoId) await tgApi(clientToken, "sendPhoto", { chat_id: ownerId, photo: photoId, caption: summary, parse_mode: "HTML", reply_markup: kb });
  else await tgApi(clientToken, "sendMessage", { chat_id: ownerId, text: summary, parse_mode: "HTML", reply_markup: kb });
  await tgApi(clientToken, "sendMessage", {
    chat_id: uid,
    text: `✅ Buyurtmangiz <b>#${ordId}</b> rasmiylashtirildi!` + footer,
    parse_mode: "HTML",
    reply_markup: { keyboard: [[{ text: btn1Label }, { text: btn2Label }]], resize_keyboard: true }
  });
}

// === BEKUZ LOCAL DEPLOYMENT ONLY ===
// Yangi papkada Node.js 22.16+ orqali: node worker.js
// Quyidagi qism faqat kompyuterda ishlaydi, Worker'ga yuborilmaydi.
async function deployFromComputer() {
  const [{ spawnSync }, fs, os, path, readline, { fileURLToPath }] = await Promise.all(
    ["node:child_process", "node:fs/promises", "node:os", "node:path", "node:readline/promises", "node:url"].map(name => import(name))
  );
  const source = await fs.readFile(fileURLToPath(import.meta.url), "utf8");
  const marker = "\n// === BEKUZ LOCAL DEPLOYMENT ONLY ===";
  const stop = source.indexOf(marker);
  if (stop < 0) throw new Error("Worker kodi to‘liq yuklanmagan.");
  const temp = await fs.mkdtemp(path.join(os.tmpdir(), "bekuz-worker-"));
  async function ask(question) {
    const dialog = readline.createInterface({ input: process.stdin, output: process.stdout });
    try { return (await dialog.question(question)).trim(); }
    finally { dialog.close(); }
  }
  const uuid = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
  function wrangler(args, capture = false) {
    const command = process.platform === "win32" ? "npx.cmd" : "npx";
    const result = spawnSync(command, ["--yes", "wrangler@4", ...args], {
      cwd: temp, encoding: "utf8", shell: process.platform === "win32",
      stdio: capture ? ["inherit", "pipe", "inherit"] : "inherit"
    });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error("Wrangler buyrug‘i bajarilmadi: " + args.slice(0, 2).join(" "));
    return capture ? result.stdout.trim() : "";
  }
  try {
    const name = await ask("Cloudflare’dagi Worker nomi: ");
    if (!/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/.test(name) && !/^[a-z0-9]$/.test(name)) throw new Error("Worker nomiga faqat kichik lotin harflari, raqam va chiziqcha yozing.");

    let info;
    try { info = JSON.parse(wrangler(["d1", "info", "bekuz_db", "--json"], true)); }
    catch {
      wrangler(["login"]);
      info = JSON.parse(wrangler(["d1", "info", "bekuz_db", "--json"], true));
    }
    let id = info.uuid || info.id || info.database_id;
    if (!uuid.test(id || "")) {

      id = await ask("Cloudflare → D1 → bekuz_db → Database ID: ");

    }
    if (!uuid.test(id)) throw new Error("bekuz_db ID qiymati yaroqsiz.");
    const config = {
      name, main: "worker.mjs", compatibility_date: "2026-04-01", keep_vars: true,
      triggers: { crons: ["* * * * *"] },
      d1_databases: [{ binding: "DB", database_name: "bekuz_db", database_id: id }],
      durable_objects: { bindings: [{ name: "BOT_RUNTIME", class_name: "BotRuntime" }] },
      migrations: [{ tag: "bot-runtime-v1", new_sqlite_classes: ["BotRuntime"] }]
    };
    await fs.writeFile(path.join(temp, "worker.mjs"), source.slice(0, stop));
    await fs.writeFile(path.join(temp, "wrangler.json"), JSON.stringify(config));
    wrangler(["deploy", "--dry-run"]);
    console.log("Cloudflare’ga joylanmoqda: " + name);
    wrangler(["deploy"]);
    const secrets = JSON.parse(wrangler(["secret", "list", "--format", "json"], true));
    for (const key of ["MASTER_TOKEN"]) {
      if (masterToken({}) || secrets.some(entry => entry.name === key)) continue;
      console.log("BotFather bergan yangi master tokenni kiriting.");
      wrangler(["secret", "put", key]);
    }
    console.log("Avtomatik webhook tekshiruvi sozlandi. Telegram botga /start yuboring.");
  } finally {

    await fs.rm(temp, { recursive: true, force: true });
  }
}
if (typeof process !== "undefined" && process.release?.name === "node" && process.argv?.[1]) {
  deployFromComputer().catch(error => { console.error(error.message); process.exitCode = 1; });
}
