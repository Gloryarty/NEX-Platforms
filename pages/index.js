import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer/Footer";
import { useLanguage } from "../components/LanguageContext";
import goldPack from "../res/gold_pack.jpg";
import sbCover from "../res/sb_cover.jpg";

const GAME_URL = "https://t.me/StrikeBlox";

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
  const [sent, setSent] = useState(false);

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
      payBtn: "Pay with AnyPay",
      sentMsg:
        "Thank you! The secure payment page will open shortly. Use the button again if nothing happens.",
      methodsTitle: "Payment methods",
      methods: "Visa, Mastercard, MIR, SBP, e-wallets, crypto",
      secureNote:
        "Payments are processed by AnyPay, a certified payment aggregator. We never see or store your card details.",
      refundTitle: "Refund policy",
      refundText:
        "If Gold was not credited, contact support within 14 days and we will either deliver the Gold or refund the full amount.",
      supportTitle: "Support",
      supportText:
        "Questions about a payment? Reach us in Telegram — we answer daily.",
      openSupport: "Open support",
      navPackages: "Bundles",
      navPayment: "Payment",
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
      payBtn: "Оплатить через AnyPay",
      sentMsg:
        "Спасибо! Защищённая страница оплаты откроется через мгновение. Если не открылась — нажмите кнопку ещё раз.",
      methodsTitle: "Способы оплаты",
      methods: "Visa, Mastercard, МИР, СБП, электронные кошельки, криптовалюта",
      secureNote:
        "Платежи обрабатывает сертифицированный платёжный агрегатор AnyPay. Данные вашей карты мы не видим и не храним.",
      refundTitle: "Возврат средств",
      refundText:
        "Если золото не зачислилось — напишите в поддержку в течение 14 дней: мы доначислим золото или вернём деньги полностью.",
      supportTitle: "Поддержка",
      supportText: "Вопросы по оплате? Напишите в Telegram — отвечаем ежедневно.",
      openSupport: "Открыть поддержку",
      navPackages: "Пакеты",
      navPayment: "Оплата",
      playNow: "Играть",
    },
  };
  const t = copy[language];

  const openCheckout = (id) => {
    setSelected(id);
    setSent(false);
    document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" });
  };

  const pay = () => {
    setSent(true);
    window.location.href = GAME_URL;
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
                  {t.heroBuy || t.buy}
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
              />
              <button className="payBtn" onClick={pay}>
                {t.payBtn}
              </button>
              {sent && <div className="checkoutSent">{t.sentMsg}</div>}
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

          <Footer />
        </div>
      </main>
    </>
  );
}
