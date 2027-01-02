import Head from "next/head";
import Image from "next/image";
import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer/Footer";
import { useLanguage } from "../components/LanguageContext";
import goldPack from "../res/gold_pack.jpg";
import sbCover from "../res/sb_cover.jpg";
import egyptCaseImg from "../res/egypt_case.png";
import teslaKitImg from "../res/tesla_music_kit.png";
import Logo from "../res/Logo.png";

const GAME_URL = "https://t.me/StrikeBlox";
const SUPPORT_EMAIL = "nexplatforms@gmail.com";
const LEGAL_NAME = "Нарзуллоев Дмитрий Сергеевич";
const LEGAL_INN = "551405369241";

// AnyPay orders are created by the Supabase function so the secret key never
// reaches the browser. The static site only posts the signed form to AnyPay.
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ||
  "https://jrsajlcpsaknmczrxzsx.supabase.co/functions/v1/api";

const bundles = [
  { id: "g5200", gold: 5200, price: "2 490", badge: "BEST VALUE" },
  { id: "g3100", gold: 3100, price: "1 990", badge: "POPULAR" },
  { id: "g1200", gold: 1200, price: "900", badge: null },
  { id: "g560", gold: 560, price: "450", badge: null },
  { id: "g150", gold: 150, price: "125", badge: null },
  { id: "g75", gold: 75, price: "80", badge: null },
];

const specialProducts = [
  {
    id: "Egypt_Case",
    kind: "case",
    name: "Egypt Case",
    nameRu: "Кейс Egypt",
    price: 1900,
    priceText: "1 900",
    image: egyptCaseImg,
    banner: "GOLD",
    bannerColor: "gold",
    note: "Case",
    noteRu: "Кейс",
  },
  {
    id: "MusicKit_Tesla",
    kind: "musickit",
    name: "Music Kit \"Tesla\"",
    nameRu: "Music Kit \"Tesla\"",
    price: 199,
    priceText: "199",
    image: teslaKitImg,
    banner: "RARE",
    bannerColor: "blue",
    note: "Music Kit",
    noteRu: "Music Kit",
    preview: "/tesla_main_menu.mp3",
  },
];

const priceNum = (p) => parseInt(p.replace(/\s/g, ""), 10);

export default function Donate() {
  const { language } = useLanguage();
  const [selection, setSelection] = useState({ type: "gold", id: bundles[1].id });
  const selectedBundle = selection.type === "gold" ? (bundles.find((b) => b.id === selection.id) || bundles[1]) : null;
  const selectedSpecial = selection.type !== "gold" ? (specialProducts.find((p) => p.id === selection.id) || null) : null;
  const [email, setEmail] = useState("");
  const [account, setAccount] = useState("");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const qpProduct = String(params.get("product") || params.get("productId") || params.get("caseId") || params.get("pack") || params.get("packId") || "").trim();
      const qpAccount = String(params.get("account") || params.get("accountId") || params.get("id") || params.get("public_id") || "").trim();
      const qpEmail = String(params.get("email") || "").trim();

      const savedEmail = window.localStorage.getItem("sb-donate-email");
      const savedAccount = window.localStorage.getItem("sb-donate-account");

      const nextEmail = qpEmail || savedEmail || "";
      const nextAccount = qpAccount || savedAccount || "";
      if (nextEmail) setEmail(nextEmail);
      if (nextAccount) setAccount(nextAccount);

      if (qpProduct) {
        const bundle = bundles.find((b) => b.id === qpProduct);
        const special = specialProducts.find((p) => p.id === qpProduct || p.kind === qpProduct);
        if (bundle) setSelection({ type: "gold", id: bundle.id });
        else if (special) setSelection({ type: special.kind, id: special.id });

        // Jump to checkout when a product was explicitly chosen.
        setTimeout(() => {
          document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
    } catch {}
  }, []);
  const [profile, setProfile] = useState({
    state: "idle",
    nickname: "",
    accountId: "",
  });
  const [busy, setBusy] = useState(false);
  const [payError, setPayError] = useState("");
  const [payNote, setPayNote] = useState("");

  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cMessage, setCMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [formSent, setFormSent] = useState(false);
  const [previewTrack, setPreviewTrack] = useState(null);

  const copy = {
    en: {
      metaDescription:
        "Buy Gold bundles for StrikeBlox — secure payment, instant delivery.",
      eyebrow: "StrikeBlox Store",
      title: "Get Gold",
      subtitle:
        "Top up your Gold balance and unlock skins, cases and the Battle Pass. Payment is processed on a secure payment page, Gold is credited instantly.",
      chooseBundle: "Choose a bundle",
      bestValue: "Best value",
      popular: "Popular",
      rub: "RUB",
      perThousand: "≈ {v} RUB / 1000 GOLD",
      buy: "BUY",
      howItWorks: "How it works",
      steps: [
        {
          t: "Pick a bundle",
          d: "Choose the Gold pack that fits you and press BUY.",
        },
        {
          t: "Pay securely",
          d: "You are redirected to a protected payment page. Cards, SBP and e-wallets are supported.",
        },
        {
          t: "Gold is credited instantly",
          d: "As soon as the payment is confirmed, Gold lands in your in-game balance.",
        },
      ],
      checkoutTitle: "Complete your purchase",
      emailLabel: "Email for the receipt",
      emailPlaceholder: "you@example.com",
      accountLabel: "In-game ID",
      accountPlaceholder: "Enter your in-game ID",
      accountHint:
        "Open your profile in the game and copy the ID — Gold is credited to that account.",
      profileLoading: "Looking up the account…",
      profileConfirm: "Check that this is your account — the Gold is credited to it.",
      profileLabel: "Account",
      errAccountInvalid:
        "That ID does not look valid. Use the ID shown in your game profile.",
      errProfilePending: "Wait for the account lookup to finish.",
      payBtn: "Go to payment",
      busyMsg: "Creating a secure payment…",
      errInvalidPack: "This bundle is no longer available — reload the page.",
      errInvalidEmail: "Enter a valid email address.",
      errAccountRequired: "Enter your in-game ID.",
      errAccountNotFound:
        "Account not found. Check the ID shown in your game profile.",
      errAccountBanned: "This account is blocked and cannot receive purchases.",
      errConfig: "Payment is temporarily unavailable — contact support in Telegram.",
      errNetwork: "Could not reach the payment server. Try again in a minute.",
      errRateLimit: "Too many attempts. Wait a minute and try again.",
      secureNote:
        "Payments are processed by AnyPay, a certified payment aggregator. We never see or store your card details.",
      consentNote: "By continuing you agree to the",
      consentTerms: "User Agreement",
      consentAnd: "and",
      consentPrivacy: "Privacy Policy",
      methodsTitle: "Payment methods",
      methods: "Visa, Mastercard, MIR, SBP, e-wallets, crypto",
      refundTitle: "Refund policy",
      refundText:
        "If Gold was not credited, contact support within 14 days and we will either deliver the Gold or refund the full amount.",
      supportTitle: "Support",
      supportText:
        "Questions about a payment? Reach us in Telegram — we answer daily.",
      openSupport: "Open support",
      productLabel: "About the product",
      productTitle: "What you are buying",
      productCards: [
        {
          icon: "ri-money-dollar-circle-line",
          t: "Gold in-game currency",
          d: "Gold is the internal currency of StrikeBlox. It exists only inside the game, cannot be withdrawn or exchanged for money, and never expires.",
        },
        {
          icon: "ri-brush-line",
          t: "What it unlocks",
          d: "Weapon and glove skins, knives, cases, the seasonal Battle Pass and extra inventory slots. Everything is cosmetic — nothing affects gameplay.",
        },
        {
          icon: "ri-flashlight-line",
          t: "Delivery",
          d: "You enter your in-game ID and confirm the account in the mini profile. Right after the payment is confirmed the Gold lands on that balance, usually within one minute.",
        },
        {
          icon: "ri-tag-line",
          t: "Price",
          d: "From 80 RUB for 75 Gold up to 2 490 RUB for 5 200 Gold — about 479 RUB per 1 000 Gold on the biggest pack. Bigger packs are always cheaper per unit.",
        },
        {
          icon: "ri-bank-card-line",
          t: "Payment and receipt",
          d: "Payment runs through the AnyPay aggregator: Visa, Mastercard, MIR, SBP, e-wallets and crypto. A receipt is sent to the email you enter at checkout.",
        },
        {
          icon: "ri-refund-2-line",
          t: "Refunds",
          d: "If Gold was not credited, contact support within 14 days and we either deliver the Gold or refund the full amount.",
        },
      ],
      sellerTitle: "Seller details",
      sellerRows: [
        { k: "Seller", v: "Dmitry Narzulloev (individual seller)" },
        { k: "Tax ID (INN)", v: "551405369241" },
        { k: "Product", v: "Digital currency Gold for the game StrikeBlox" },
        { k: "Delivery", v: "Instant, to the in-game account you specify" },
        { k: "Payment provider", v: "AnyPay payment aggregator (anypay.io)" },
        { k: "Support", v: "nexplatforms@gmail.com · @StrikeBlox" },
      ],
      contactsLabel: "Contacts",
      contactsTitle: "Get in touch",
      contactEmailTitle: "Email",
      contactEmailText: "Payments, refunds and account issues — we reply daily.",
      contactTelegramTitle: "Telegram",
      contactTelegramText: "The fastest way to reach support: @StrikeBlox.",
      contactLegalTitle: "Seller details",
      contactLegalText: "Dmitry Narzulloev, individual seller. Tax ID 551405369241.",
      formTitle: "Feedback form",
      nameLabel: "Your name",
      namePlaceholder: "Alex",
      msgLabel: "Message",
      msgPlaceholder: "Describe your question — order number helps a lot.",
      sendBtn: "Write to us",
      formNote:
        "Your mail client opens with the message already filled in — just press Send.",
      formSent:
        "Your mail client should have opened. If nothing happened, write to us directly at nexplatforms@gmail.com.",
      errName: "Enter your name.",
      errMessage: "Write at least a few words.",
      openEmail: "Open email",
      openTelegram: "Open Telegram",
      navPackages: "Bundles",
      navProduct: "Product",
      navPayment: "Payment",
      navContacts: "Contacts",
      playNow: "Play Now",
      aboutLabel: "About the app",
      aboutTitle: "What is StrikeBlox",
      aboutCards: [
        {
          icon: "ri-gamepad-line",
          t: "The app",
          d: "StrikeBlox is a free-to-play mobile tactical shooter with online matches, weapons, skins and progression. This site is its official store: you buy GOLD here and it is credited to your in-game account.",
        },
        {
          icon: "ri-fingerprint-line",
          t: "Sign-in to the game",
          d: "Players sign in with a Google, Telegram or VK account. During sign-in we only receive the provider account ID, display name and avatar — the game never sees or stores your password.",
        },
        {
          icon: "ri-shield-check-line",
          t: "Rules and data",
          d: "The game collects match statistics and device/IP data for anti-cheat, and processes payments through the AnyPay aggregator. The full list of collected data and the game rules are described in:",
        },
      ],
      aboutPrivacyLink: "Privacy policy of the game",
      aboutTermsLink: "Terms of use of the game",
      aboutAnd: "and",
      heroPurpose: "StrikeBlox is a free-to-play mobile tactical shooter (online matches, weapons, skins and progression). This page is the official StrikeBlox website and store where players can buy in-game GOLD.",
    },
    ru: {
      metaDescription:
        "Покупка пакетов золота StrikeBlox — безопасная оплата и мгновенное зачисление.",
      eyebrow: "Магазин StrikeBlox",
      title: "Пополнение золота",
      subtitle:
        "Купите пакет золота и откройте скины, кейсы и Боевой пропуск. Оплата проходит на защищённой странице, золото зачисляется моментально.",
      chooseBundle: "Выберите пакет",
      bestValue: "Выгодно",
      popular: "Популярный",
      rub: "Руб.",
      perThousand: "≈ {v} Руб. / 1000 GOLD",
      buy: "КУПИТЬ",
      howItWorks: "Как это работает",
      steps: [
        {
          t: "Выберите пакет",
          d: "Найдите нужный пакет золота и нажмите КУПИТЬ.",
        },
        {
          t: "Оплатите безопасно",
          d: "Откроется защищённая страница оплаты. Поддерживаются карты, СБП и электронные кошельки.",
        },
        {
          t: "Золото зачисляется сразу",
          d: "Как только оплата подтверждена, золото появится на балансе в игре.",
        },
      ],
      checkoutTitle: "Оформление покупки",
      emailLabel: "Email для чека",
      emailPlaceholder: "you@example.com",
      accountLabel: "Игровой ID",
      accountPlaceholder: "Введите ваш игровой ID",
      accountHint:
        "Откройте профиль в игре и скопируйте ID — золото уйдёт именно на этот аккаунт.",
      profileLoading: "Ищем аккаунт…",
      profileConfirm: "Проверьте, что это ваш аккаунт — на него зачислим золото.",
      profileLabel: "Аккаунт",
      errAccountInvalid:
        "ID указан в неверном формате. Возьмите ID из профиля в игре.",
      errProfilePending: "Дождитесь окончания поиска аккаунта.",
      payBtn: "Перейти к оплате",
      busyMsg: "Создаём защищённую платёжную сессию…",
      errInvalidPack: "Этот пакет больше не доступен — обновите страницу.",
      errInvalidEmail: "Укажите корректный адрес электронной почты.",
      errAccountRequired: "Укажите игровой ID.",
      errAccountNotFound:
        "Аккаунт не найден. Проверьте ID из профиля игры.",
      errAccountBanned: "Аккаунт заблокирован и не может получать покупки.",
      errConfig:
        "Оплата временно недоступна — напишите в поддержку в Telegram.",
      errNetwork: "Не удалось связаться с платёжным сервером. Попробуйте позже.",
      errRateLimit: "Слишком много попыток. Подождите минуту.",
      secureNote:
        "Платежи обрабатывает сертифицированный платёжный агрегатор AnyPay. Данные вашей карты мы не видим и не храним.",
      consentNote: "Продолжая, вы соглашаетесь с",
      consentTerms: "Пользовательским соглашением",
      consentAnd: "и",
      consentPrivacy: "Политикой конфиденциальности",
      methodsTitle: "Способы оплаты",
      methods: "Visa, Mastercard, МИР, СБП, электронные кошельки, криптовалюта",
      refundTitle: "Возврат средств",
      refundText:
        "Если золото не зачислилось — напишите в поддержку в течение 14 дней: мы доначислим золото или вернём деньги полностью.",
      supportTitle: "Поддержка",
      supportText: "Вопросы по оплате? Напишите в Telegram — отвечаем ежедневно.",
      openSupport: "Открыть поддержку",
      productLabel: "О товаре",
      productTitle: "Что вы покупаете",
      productCards: [
        {
          icon: "ri-money-dollar-circle-line",
          t: "Внутренняя валюта игры",
          d: "GOLD — валюта игры StrikeBlox. Она существует только внутри игры, не выводится и не обменивается на деньги, у неё нет срока действия.",
        },
        {
          icon: "ri-brush-line",
          t: "На что тратится",
          d: "Скины на оружие и перчатки, ножи, кейсы, Боевой пропуск и дополнительные слоты инвентаря. Всё косметическое — на геймплей покупки не влияют.",
        },
        {
          icon: "ri-flashlight-line",
          t: "Как доставляется",
          d: "Вы указываете игровой ID и подтверждаете аккаунт в мини-профиле. После подтверждения оплаты золото уходит на этот баланс — обычно в течение минуты.",
        },
        {
          icon: "ri-tag-line",
          t: "Цена",
          d: "От 80 ₽ за 75 GOLD до 2 490 ₽ за 5 200 GOLD — около 479 ₽ за 1 000 GOLD на крупном пакете. Чем больше пакет, тем выгоднее курс.",
        },
        {
          icon: "ri-bank-card-line",
          t: "Оплата и чек",
          d: "Оплата проходит через агрегатор AnyPay: Visa, Mastercard, МИР, СБП, электронные кошельки и криптовалюта. Чек приходит на email, указанный при оформлении.",
        },
        {
          icon: "ri-refund-2-line",
          t: "Возврат средств",
          d: "Если золото не зачислилось — напишите в поддержку в течение 14 дней: мы доначислим золото или вернём деньги полностью.",
        },
      ],
      sellerTitle: "Реквизиты продавца",
      sellerRows: [
        { k: "Продавец", v: "Нарзуллоев Дмитрий Сергеевич, физическое лицо" },
        { k: "ИНН", v: "551405369241" },
        { k: "Предмет покупки", v: "Цифровая валюта GOLD для игры StrikeBlox" },
        { k: "Доставка", v: "Моментально, на указанный игровой аккаунт" },
        { k: "Платёжный агрегатор", v: "AnyPay (anypay.io)" },
        { k: "Поддержка", v: "nexplatforms@gmail.com · @StrikeBlox" },
      ],
      contactsLabel: "Контакты",
      contactsTitle: "Связаться с нами",
      contactEmailTitle: "Почта",
      contactEmailText:
        "Вопросы по оплате, возвратам и аккаунту — отвечаем ежедневно.",
      contactTelegramTitle: "Telegram",
      contactTelegramText:
        "Самый быстрый способ связаться с поддержкой: @StrikeBlox.",
      contactLegalTitle: "Реквизиты",
      contactLegalText:
        "Нарзуллоев Дмитрий Сергеевич, физическое лицо. ИНН 551405369241.",
      formTitle: "Форма обратной связи",
      nameLabel: "Ваше имя",
      namePlaceholder: "Алексей",
      msgLabel: "Сообщение",
      msgPlaceholder: "Опишите вопрос — номер заказа очень помогает.",
      sendBtn: "Написать нам",
      formNote:
        "Откроется ваш почтовый клиент с уже заполненным письмом — останется нажать «Отправить».",
      formSent:
        "Почтовый клиент должен был открыться. Если этого не произошло — напишите нам напрямую на nexplatforms@gmail.com.",
      errName: "Укажите имя.",
      errMessage: "Напишите хотя бы несколько слов.",
      openEmail: "Открыть почту",
      openTelegram: "Открыть Telegram",
      navPackages: "Пакеты",
      navProduct: "О товаре",
      navPayment: "Оплата",
      navContacts: "Контакты",
      playNow: "Играть",
      aboutLabel: "О приложении",
      aboutTitle: "Что такое StrikeBlox",
      aboutCards: [
        {
          icon: "ri-gamepad-line",
          t: "Игра",
          d: "StrikeBlox — бесплатный мобильный тактический шутер: онлайн-матчи, оружие, скины и прогресс. Этот сайт — официальный магазин: вы покупаете GOLD, и он зачисляется на ваш игровой счёт.",
        },
        {
          icon: "ri-fingerprint-line",
          t: "Вход в игру",
          d: "Игроки входят через аккаунт Google, Telegram или VK. При входе мы получаем только ID аккаунта, имя и аватар — игра никогда не видит и не хранит ваш пароль.",
        },
        {
          icon: "ri-shield-check-line",
          t: "Правила и данные",
          d: "Игра собирает статистику матчей и данные устройства/IP для античита, платежи обрабатываются через агрегатор AnyPay. Полный список собираемых данных и правила игры — в:",
        },
      ],
      aboutPrivacyLink: "Политика конфиденциальности игры",
      aboutTermsLink: "Пользовательское соглашение игры",
      aboutAnd: "и",
      heroPurpose: "StrikeBlox — бесплатный мобильный тактический шутер (онлайн-матчи, оружие, скины и прогресс). Это официальный сайт и магазин StrikeBlox, где игроки пополняют внутриигровое золото GOLD.",
    },
  };
  const t = copy[language];

  const payErrors = {
    invalid_pack: t.errInvalidPack,
    invalid_product: t.errInvalidPack,
    invalid_email: t.errInvalidEmail,
    account_required: t.errAccountRequired,
    account_invalid: t.errAccountInvalid,
    account_not_found: t.errAccountNotFound,
    account_banned: t.errAccountBanned,
    anypay_config_missing: t.errConfig,
    backend_unavailable: t.errConfig,
    too_many_requests: t.errRateLimit,
    create_failed: t.errNetwork,
  };

  // Resolve the entered ID into a mini profile so the buyer can confirm the
  // account before paying. Debounced, IDs arrive character by character.
  useEffect(() => {
    const value = account.trim();

    if (!value) {
      setProfile({ state: "idle", nickname: "", accountId: "" });
      return undefined;
    }
    if (!/^[A-Za-z0-9_-]{1,40}$/.test(value)) {
      setProfile({ state: "invalid", nickname: "", accountId: "" });
      return undefined;
    }

    let cancelled = false;
    setProfile({ state: "loading", nickname: "", accountId: "" });

    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `${API_BASE}/payments/anypay/account?accountId=${encodeURIComponent(value)}`
        );
        const data = await response.json().catch(() => ({}));
        if (cancelled) return;

        if (response.ok && data.ok) {
          setProfile({
            state: "ok",
            nickname: String(data.nickname || ""),
            accountId: String(data.accountId || value),
          });
        } else if (response.status === 404) {
          setProfile({ state: "missing", nickname: "", accountId: "" });
        } else if (data.error === "account_banned") {
          setProfile({ state: "banned", nickname: "", accountId: "" });
        } else if (response.status === 429) {
          setProfile({ state: "ratelimited", nickname: "", accountId: "" });
        } else {
          setProfile({ state: "error", nickname: "", accountId: "" });
        }
      } catch {
        if (!cancelled) setProfile({ state: "error", nickname: "", accountId: "" });
      }
    }, 600);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [account]);

  const openCheckout = (id) => {
    setSelection({ type: "gold", id });
    setPayError("");
    setPayNote("");
    document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" });
  };

  const openProductCheckout = (product) => {
    setSelection({ type: product.kind, id: product.id });
    setPayError("");
    setPayNote("");
    document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" });
  };

  const pay = async () => {
    if (busy) return;
    setPayError("");
    setPayNote("");

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setPayError(t.errInvalidEmail);
      return;
    }
    const trimmedAccount = account.trim();
    if (!trimmedAccount) {
      setPayError(t.errAccountRequired);
      return;
    }
    // The lookup only starts at 3+ characters, so validate the format locally
    // first — otherwise a short input reports "lookup not finished" forever.
    if (!/^[A-Za-z0-9_-]{1,40}$/.test(trimmedAccount)) {
      setPayError(t.errAccountInvalid);
      return;
    }
    if (profile.state !== "ok") {
      setPayError(
        profile.state === "missing"
          ? t.errAccountNotFound
          : profile.state === "banned"
            ? t.errAccountBanned
            : profile.state === "error"
              ? t.errNetwork
              : profile.state === "ratelimited"
                ? t.errRateLimit
                : t.errProfilePending
      );
      return;
    }

    setBusy(true);
    setPayNote(t.busyMsg);

    try {
      const response = await fetch(`${API_BASE}/payments/anypay/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(selection.type === "gold"
            ? { packId: selection.id }
            : { productId: selection.id }),
          email: trimmedEmail,
          account: account.trim(),
          lang: language,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok || !data.action || !data.fields) {
        setBusy(false);
        setPayNote("");
        setPayError(payErrors[data.error] || t.errNetwork);
        return;
      }

      // Static site: post the server-signed fields straight to AnyPay.
      const form = document.createElement("form");
      form.method = "POST";
      form.action = data.action;
      form.acceptCharset = "utf-8";
      form.target = "_self";

      Object.entries(data.fields).forEach(([name, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = String(value ?? "");
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    } catch {
      setBusy(false);
      setPayNote("");
      setPayError(t.errNetwork);
    }
  };

  const submitContact = (event) => {
    event.preventDefault();
    setFormError("");
    setFormSent(false);

    if (!cName.trim()) {
      setFormError(t.errName);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cEmail.trim())) {
      setFormError(t.errInvalidEmail);
      return;
    }
    if (cMessage.trim().length < 5) {
      setFormError(t.errMessage);
      return;
    }

    const subject = `StrikeBlox — ${cName.trim()}`;
    const body = [
      cMessage.trim(),
      "",
      "---",
      `Имя: ${cName.trim()}`,
      `Email: ${cEmail.trim()}`,
    ].join("\n");

    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setFormSent(true);
  };

  const artScale = (gold) => 0.82 + (gold / 5200) * 0.45;

  return (
    <>
      <Head>
        <title>StrikeBlox — {t.title}</title>
        <meta name="description" content={t.metaDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <meta name="AURAPAY_cUgzEUHccUsSHHsT" content="undefined" />
      </Head>
      <Nav />
      {previewTrack && (
        <div className="previewPlayer" role="dialog" aria-label={previewTrack.title}>
          <div className="previewPlayerHead">
            <span className="previewPlayerTitle">{previewTrack.title}</span>
            <button type="button" className="previewPlayerClose" aria-label="Close" onClick={() => setPreviewTrack(null)}>
              <i className="ri-close-line"></i>
            </button>
          </div>
          <audio key={previewTrack.src} src={previewTrack.src} autoPlay controls className="previewAudio" />
        </div>
      )}
      <main className="donatePage">
        <div className="mainWrapper donateWrapper">
          <header className="donateHero">
            <div className="heroStripes" aria-hidden="true" />
            <div className="heroBand" aria-hidden="true" />

            <div className="heroCopy">
              <span className="sectionLabel">{t.eyebrow}</span>
              <h1>StrikeBlox</h1>
              <p className="heroPurpose">{t.heroPurpose}</p>
              <p>{t.subtitle}</p>
              <div className="heroCta">
                <button
                  type="button"
                  className="csBtn csBtnGold"
                  onClick={() => openCheckout(bundles[0].id)}
                >
                  {t.buy}
                </button>
                <button
                  type="button"
                  className="csBtn csBtnGhost"
                  onClick={() => (window.location.href = GAME_URL)}
                >
                  {t.openSupport}
                </button>
              </div>
            </div>

            <div className="heroArt" aria-hidden="true">
              <Image
                src={sbCover}
                alt=""
                fill
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
              />
            </div>
          </header>

          <section className="bundleSection" id="bundles">
            <h2>{t.chooseBundle}</h2>
            <div className="bundleGrid">
              {bundles.map((b) => (
                <article
                  key={b.id}
                  className={
                    "bundleCard" +
                    (selection.type === "gold" && selection.id === b.id ? " selected" : "") +
                    (b.badge === "BEST VALUE" ? " featured" : "")
                  }
                >
                  <div
                    className="bundleArt"
                    style={{ "--art-scale": artScale(b.gold) }}
                    aria-hidden="true"
                  >
                    <Image src={goldPack} alt="" fill sizes="(max-width: 640px) 45vw, 220px" />
                  </div>
                  {b.badge && (
                    <span className="bundleBadge">
                      {b.badge === "BEST VALUE" ? t.bestValue : t.popular}
                    </span>
                  )}
                  <div className="bundleBody">
                    <div className="bundleGold">
                      <span className="goldAmount">
                        {b.gold.toLocaleString("en-US")}
                      </span>
                      <span className="goldLabel">GOLD</span>
                    </div>
                    <div className="bundleMeta">
                      <div className="bundlePrice">
                        {b.price} <span>{t.rub}</span>
                      </div>
                      <div className="bundlePer">
                        {t.perThousand.replace(
                          "{v}",
                          Math.round(priceNum(b.price) / b.gold * 1000)
                        )}
                      </div>
                    </div>
                    <button className="buyBtn" onClick={() => openCheckout(b.id)}>
                      <span>{t.buy}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="bundleSection specialSection" id="items">
            <span className="sectionLabel">{language === "ru" ? "Особые товары" : "Special items"}</span>
            <h2>{language === "ru" ? "Кейсы и наборы" : "Cases & Kits"}</h2>
            <div className="bundleGrid specialGrid">
              {specialProducts.map((p) => (
                <article
                  key={p.id}
                  className={
                    "bundleCard specialCard " +
                    (p.bannerColor === "gold" ? "specialGold " : "specialBlue ") +
                    (selection.type === p.kind && selection.id === p.id ? "selected" : "")
                  }
                >
                  <div className="bundleArt specialArt" aria-hidden="true">
                    <Image src={p.image} alt={p.name} fill sizes="(max-width: 640px) 60vw, 260px" style={{ objectFit: "contain", padding: "10px" }} />
                  </div>
                  <span className={"bundleBadge specialBadge " + (p.bannerColor === "gold" ? "badgeGold" : "badgeBlue")}>
                    {p.bannerColor === "gold" ? (language === "ru" ? "ЗОЛОТОЙ" : "GOLD") : (language === "ru" ? "РЕДКИЙ" : "RARE")}
                  </span>
                  <div className="bundleBody">
                    <div className="bundleGold">
                      <span className="goldAmount specialName">{language === "ru" ? p.nameRu : p.name}</span>
                      <span className="goldLabel">{language === "ru" ? p.noteRu : p.note}</span>
                    </div>
                    <div className="bundleMeta">
                      <div className="bundlePrice">
                        {p.priceText} <span>{t.rub}</span>
                      </div>
                      <div className="bundlePer">
                        {p.kind === "case"
                          ? (language === "ru" ? "Мгновенная выдача в игру" : "Instant in-game delivery")
                          : (language === "ru" ? "Музыкальный набор · мгновенно" : "Music kit · instant delivery")}
                      </div>
                    </div>
                    {p.preview && (
                      <button
                        type="button"
                        className="listenBtn"
                        onClick={() => setPreviewTrack(previewTrack?.src === p.preview ? null : { src: p.preview, title: language === "ru" ? p.nameRu : p.name })}
                      >
                        <i className={previewTrack?.src === p.preview ? "ri-stop-circle-line" : "ri-play-circle-line"}></i>
                        {previewTrack?.src === p.preview
                          ? (language === "ru" ? "Остановить" : "Stop")
                          : (language === "ru" ? "Послушать" : "Listen")}
                      </button>
                    )}
                    <button className="buyBtn" onClick={() => openProductCheckout(p)}>
                      <span>{t.buy}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="stepsSection">
            <h2>{t.howItWorks}</h2>
            <div className="stepsGrid">
              {t.steps.map((s, i) => (
                <article key={s.t} className="stepCard">
                  <span className="stepNum">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="productSection" id="product">
            <span className="sectionLabel">{t.productLabel}</span>
            <h2>{t.productTitle}</h2>
            <div className="productGrid">
              {t.productCards.map((c) => (
                <article key={c.t} className="productCard">
                  <i className={c.icon}></i>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </article>
              ))}
            </div>

            <div className="sellerBox">
              <h3>{t.sellerTitle}</h3>
              <dl>
                {t.sellerRows.map((row) => (
                  <div key={row.k} className="sellerRow">
                    <dt>{row.k}</dt>
                    <dd>{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="stepsSection aboutSection" id="about">
            <span className="sectionLabel">{t.aboutLabel}</span>
            <h2>{t.aboutTitle}</h2>
            <div className="productGrid">
              {t.aboutCards.map((c) => (
                <article key={c.t} className="productCard">
                  <i className={c.icon}></i>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </article>
              ))}
            </div>
            <p className="aboutLegal">
              <a href="/strikeblox-privacy-policy/">{t.aboutPrivacyLink}</a>
              {" "}{t.aboutAnd}{" "}
              <a href="/strikeblox-user-agreement/">{t.aboutTermsLink}</a>.
            </p>
          </section>
          <section className="checkoutSection" id="checkout">
            <div className="checkoutCard">
              <div className="checkoutArt" aria-hidden="true">
                <Image
                  src={selectedSpecial ? selectedSpecial.image : goldPack}
                  alt=""
                  fill
                  sizes="160px"
                  style={selectedSpecial ? { objectFit: "contain", padding: "8px" } : undefined}
                />
              </div>
              <h2>{t.checkoutTitle}</h2>
              <div className="checkoutBundle">
                {selectedBundle && (
                  <span key={selectedBundle.id}>
                    {selectedBundle.gold.toLocaleString("en-US")} GOLD � {selectedBundle.price} {t.rub}
                  </span>
                )}
                {selectedSpecial && (
                  <span key={selectedSpecial.id}>
                    {language === "ru" ? selectedSpecial.nameRu : selectedSpecial.name} � {selectedSpecial.priceText} {t.rub}
                  </span>
                )}              </div>

              <label className="checkoutLabel" htmlFor="donate-email">
                {t.emailLabel}
              </label>
              <input
                id="donate-email"
                className="checkoutInput"
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => { const v = e.target.value; setEmail(v); try { window.localStorage.setItem("sb-donate-email", v); } catch {} }}
                autoComplete="email"
              />

              <label className="checkoutLabel" htmlFor="donate-account">
                {t.accountLabel}
              </label>
              <input
                id="donate-account"
                className="checkoutInput"
                type="text"
                placeholder={t.accountPlaceholder}
                value={account}
                onChange={(e) => { const v = e.target.value; setAccount(v); try { window.localStorage.setItem("sb-donate-account", v); } catch {} }}
                autoComplete="off"
                spellCheck={false}
              />
              <span className="checkoutHint">{t.accountHint}</span>

              {profile.state === "loading" && (
                <div className="profileMini is-loading">
                  <i className="ri-loader-4-line"></i>
                  <span>{t.profileLoading}</span>
                </div>
              )}

              {profile.state === "ok" && (
                <>
                  <div className="profileMini is-ok">
                    <span className="profileAvatar">
                      {(profile.nickname || "?").slice(0, 1).toUpperCase()}
                    </span>
                    <span className="profileText">
                      <span className="profileNick">
                        {profile.nickname || "—"}
                      </span>
                      <span className="profileId">
                        {t.profileLabel}: {profile.accountId}
                      </span>
                    </span>
                    <i className="ri-checkbox-circle-line"></i>
                  </div>
                  <span className="checkoutHint">{t.profileConfirm}</span>
                </>
              )}

              {profile.state === "missing" && (
                <div className="checkoutError">{t.errAccountNotFound}</div>
              )}
              {profile.state === "banned" && (
                <div className="checkoutError">{t.errAccountBanned}</div>
              )}
              {profile.state === "invalid" && (
                <div className="checkoutError">{t.errAccountInvalid}</div>
              )}
              {profile.state === "error" && (
                <div className="checkoutError">{t.errNetwork}</div>
              )}
              {profile.state === "ratelimited" && (
                <div className="checkoutError">{t.errRateLimit}</div>
              )}

              <p className="checkoutConsent">
                {t.consentNote}{" "}
                <a href="/user-agreement/">{t.consentTerms}</a>{" "}
                {t.consentAnd}{" "}
                <a href="/privacy-policy/">{t.consentPrivacy}</a>.
              </p>
              <button className="payBtn" onClick={pay} disabled={busy}>
                {busy ? t.busyMsg : t.payBtn}
              </button>
              {payError && <div className="checkoutError">{payError}</div>}
              {!payError && payNote && (
                <div className="checkoutSent">{payNote}</div>
              )}
              <p className="checkoutSecure">
                <i className="ri-shield-check-line"></i> {t.secureNote}
              </p>
            </div>
          </section>

          <section className="payInfoGrid">
            <article className="payInfoCard">
              <i className="ri-bank-card-line"></i>
              <h3>{t.methodsTitle}</h3>
              <p>{t.methods}</p>
            </article>
            <article className="payInfoCard">
              <i className="ri-refund-2-line"></i>
              <h3>{t.refundTitle}</h3>
              <p>{t.refundText}</p>
            </article>
            <article className="payInfoCard">
              <i className="ri-customer-service-2-line"></i>
              <h3>{t.supportTitle}</h3>
              <p>{t.supportText}</p>
              <button
                className="supportBtn"
                onClick={() => (window.location.href = GAME_URL)}
              >
                {t.openSupport}
              </button>
            </article>
          </section>

          <section className="contactsSection" id="contacts">
            <span className="sectionLabel">{t.contactsLabel}</span>
            <h2>{t.contactsTitle}</h2>

            <div className="contactsLayout">
              <div className="contactsCards">
                <article className="contactCard">
                  <i className="ri-mail-line"></i>
                  <h3>{t.contactEmailTitle}</h3>
                  <p>{t.contactEmailText}</p>
                  <a className="contactValue" href={`mailto:${SUPPORT_EMAIL}`}>
                    {SUPPORT_EMAIL}
                  </a>
                  <button
                    className="supportBtn"
                    onClick={() => (window.location.href = `mailto:${SUPPORT_EMAIL}`)}
                  >
                    {t.openEmail}
                  </button>
                </article>

                <article className="contactCard">
                  <i className="ri-telegram-line"></i>
                  <h3>{t.contactTelegramTitle}</h3>
                  <p>{t.contactTelegramText}</p>
                  <a
                    className="contactValue"
                    href={GAME_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    @StrikeBlox
                  </a>
                  <button
                    className="supportBtn"
                    onClick={() => (window.location.href = GAME_URL)}
                  >
                    {t.openTelegram}
                  </button>
                </article>

                <article className="contactCard">
                  <i className="ri-store-2-line"></i>
                  <h3>{t.contactLegalTitle}</h3>
                  <p>{t.contactLegalText}</p>
                  <span className="contactValue">
                    {LEGAL_NAME} · ИНН {LEGAL_INN}
                  </span>
                </article>
              </div>

              <form className="contactForm" onSubmit={submitContact} noValidate>
                <h3>{t.formTitle}</h3>

                <label className="checkoutLabel" htmlFor="contact-name">
                  {t.nameLabel}
                </label>
                <input
                  id="contact-name"
                  className="checkoutInput"
                  type="text"
                  placeholder={t.namePlaceholder}
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  autoComplete="name"
                />

                <label className="checkoutLabel" htmlFor="contact-email">
                  {t.emailLabel}
                </label>
                <input
                  id="contact-email"
                  className="checkoutInput"
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={cEmail}
                  onChange={(e) => setCEmail(e.target.value)}
                  autoComplete="email"
                />

                <label className="checkoutLabel" htmlFor="contact-message">
                  {t.msgLabel}
                </label>
                <textarea
                  id="contact-message"
                  className="checkoutInput checkoutTextarea"
                  placeholder={t.msgPlaceholder}
                  value={cMessage}
                  onChange={(e) => setCMessage(e.target.value)}
                  rows={5}
                />

                <button className="payBtn" type="submit">
                  {t.sendBtn}
                </button>

                {formError && <div className="checkoutError">{formError}</div>}
                {formSent && <div className="checkoutSent">{t.formSent}</div>}
                <p className="checkoutSecure">{t.formNote}</p>
              </form>
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </>
  );
}
