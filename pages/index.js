import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer/Footer";
import { useLanguage } from "../components/LanguageContext";
import goldPack from "../res/gold_pack.jpg";
import sbCover from "../res/sb_cover.jpg";

const GAME_URL = "https://t.me/StrikeBlox";
const SUPPORT_EMAIL = "nexplatforms@gmail.com";
const LEGAL_NAME = "ИП Нарзуллоев Дмитрий Сергеевич";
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

const priceNum = (p) => parseInt(p.replace(/\s/g, ""), 10);

export default function Donate() {
  const { language } = useLanguage();
  const [selected, setSelected] = useState(bundles[1].id);
  const [email, setEmail] = useState("");
  const [account, setAccount] = useState("");
  const [busy, setBusy] = useState(false);
  const [payError, setPayError] = useState("");
  const [payNote, setPayNote] = useState("");

  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cMessage, setCMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [formSent, setFormSent] = useState(false);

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
      accountLabel: "In-game nickname or Public ID",
      accountPlaceholder: "e.g. PRO_PLAYER",
      accountHint:
        "Gold is credited to this account. You can find the Public ID in your in-game profile.",
      payBtn: "Go to payment",
      busyMsg: "Creating a secure payment…",
      errInvalidPack: "This bundle is no longer available — reload the page.",
      errInvalidEmail: "Enter a valid email address.",
      errAccountRequired: "Enter your nickname or Public ID.",
      errAccountNotFound:
        "Account not found. Check the nickname or Public ID shown in your game profile.",
      errAccountAmbiguous:
        "Several accounts match this nickname — use your Public ID instead.",
      errAccountBanned: "This account is blocked and cannot receive purchases.",
      errConfig: "Payment is temporarily unavailable — contact support in Telegram.",
      errNetwork: "Could not reach the payment server. Try again in a minute.",
      errRateLimit: "Too many attempts. Wait a minute and try again.",
      secureNote:
        "Payments are processed by AnyPay, a certified payment aggregator. We never see or store your card details.",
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
          d: "Credited to your in-game balance right after the payment is confirmed, usually within one minute. You provide your nickname or Public ID, we top up that exact account.",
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
        { k: "Seller", v: "Individual entrepreneur, Dmitry Narzulloev" },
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
      contactLegalText: "Individual entrepreneur, Dmitry Narzulloev. Tax ID 551405369241.",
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
      accountLabel: "Ник или Public ID в игре",
      accountPlaceholder: "например, PRO_PLAYER",
      accountHint:
        "Сюда зачислим золото. Public ID видно в профиле внутри игры.",
      payBtn: "Перейти к оплате",
      busyMsg: "Создаём защищённую платёжную сессию…",
      errInvalidPack: "Этот пакет больше не доступен — обновите страницу.",
      errInvalidEmail: "Укажите корректный адрес электронной почты.",
      errAccountRequired: "Укажите ник или Public ID.",
      errAccountNotFound:
        "Аккаунт не найден. Проверьте ник или Public ID из профиля игры.",
      errAccountAmbiguous:
        "Несколько аккаунтов подходят под этот ник — укажите Public ID.",
      errAccountBanned: "Аккаунт заблокирован и не может получать покупки.",
      errConfig:
        "Оплата временно недоступна — напишите в поддержку в Telegram.",
      errNetwork: "Не удалось связаться с платёжным сервером. Попробуйте позже.",
      errRateLimit: "Слишком много попыток. Подождите минуту.",
      secureNote:
        "Платежи обрабатывает сертифицированный платёжный агрегатор AnyPay. Данные вашей карты мы не видим и не храним.",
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
          d: "Зачисляется на баланс аккаунта сразу после подтверждения оплаты, обычно в течение минуты. Вы указываете ник или Public ID — пополнение уходит именно на этот аккаунт.",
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
        { k: "Продавец", v: "ИП Нарзуллоев Дмитрий Сергеевич" },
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
        "ИП Нарзуллоев Дмитрий Сергеевич. ИНН 551405369241.",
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
    },
  };
  const t = copy[language];

  const payErrors = {
    invalid_pack: t.errInvalidPack,
    invalid_email: t.errInvalidEmail,
    account_required: t.errAccountRequired,
    account_not_found: t.errAccountNotFound,
    account_ambiguous: t.errAccountAmbiguous,
    account_banned: t.errAccountBanned,
    anypay_config_missing: t.errConfig,
    backend_unavailable: t.errConfig,
    too_many_requests: t.errRateLimit,
    create_failed: t.errNetwork,
  };

  const openCheckout = (id) => {
    setSelected(id);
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
    if (!account.trim()) {
      setPayError(t.errAccountRequired);
      return;
    }

    setBusy(true);
    setPayNote(t.busyMsg);

    try {
      const response = await fetch(`${API_BASE}/payments/anypay/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packId: selected,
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
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Nav />
      <main className="donatePage">
        <div className="mainWrapper donateWrapper">
          <header className="donateHero">
            <div className="heroStripes" aria-hidden="true" />
            <div className="heroBand" aria-hidden="true" />

            <div className="heroCopy">
              <span className="sectionLabel">{t.eyebrow}</span>
              <h1>{t.title}</h1>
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
                    (selected === b.id ? " selected" : "") +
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

          <section className="checkoutSection" id="checkout">
            <div className="checkoutCard">
              <div className="checkoutArt" aria-hidden="true">
                <Image src={goldPack} alt="" fill sizes="160px" />
              </div>
              <h2>{t.checkoutTitle}</h2>
              <div className="checkoutBundle">
                {bundles
                  .filter((b) => b.id === selected)
                  .map((b) => (
                    <span key={b.id}>
                      {b.gold.toLocaleString("en-US")} GOLD — {b.price} {t.rub}
                    </span>
                  ))}
              </div>

              <label className="checkoutLabel" htmlFor="donate-email">
                {t.emailLabel}
              </label>
              <input
                id="donate-email"
                className="checkoutInput"
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                onChange={(e) => setAccount(e.target.value)}
                autoComplete="off"
                spellCheck={false}
              />
              <span className="checkoutHint">{t.accountHint}</span>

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
