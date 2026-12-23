import Head from "next/head";
import { useEffect, useState } from "react";
import Nav from "./Nav";
import Footer from "./Footer/Footer";
import { useLanguage } from "./LanguageContext";

const GAME_URL = "https://t.me/StrikeBlox";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ||
  "https://jrsajlcpsaknmczrxzsx.supabase.co/functions/v1/api";

const MAX_ATTEMPTS = 24;
const POLL_MS = 2500;

const FAILED_STATUSES = ["canceled", "expired", "error", "refund", "declined"];

export default function PaymentResult({ kind }) {
  const { language } = useLanguage();
  const [orderId, setOrderId] = useState("");
  const [state, setState] = useState("checking");
  const [status, setStatus] = useState("");
  const [goldAmount, setGoldAmount] = useState(0);
  const [productName, setProductName] = useState("");
  const [granted, setGranted] = useState(false);

  const copy = {
    en: {
      successTitle: "Payment confirmed",
      failTitle: "Payment not completed",
      statusTitle: "Payment status",
      checking: "Checking the payment status…",
      granted: "Gold has been added to your balance: {n} GOLD",
      grantedItem: "Payment confirmed — your purchase has been delivered to the account.",
      creditedSoon: "Payment confirmed — Gold is being credited right now.",
      processing:
        "The payment is still being processed. This usually takes under a minute — the page refreshes itself.",
      notFound:
        "We could not find this order. If the money was charged, contact support with the order number.",
      failed: "The payment was not completed and your card was not charged.",
      refunded: "This payment has been refunded.",
      order: "Order",
      support: "Contact support",
      home: "Back to the store",
    },
    ru: {
      successTitle: "Оплата подтверждена",
      failTitle: "Оплата не прошла",
      statusTitle: "Статус оплаты",
      checking: "Проверяем статус платежа…",
      granted: "Золото зачислено на баланс: {n} GOLD",
      grantedItem: "Оплата подтверждена — покупка выдана на аккаунт.",
      creditedSoon: "Оплата подтверждена — золото зачисляется прямо сейчас.",
      processing:
        "Платёж ещё обрабатывается. Обычно это занимает меньше минуты — страница обновится сама.",
      notFound:
        "Заказ не найден. Если деньги списались — напишите в поддержку и укажите номер заказа.",
      failed: "Платёж не был завершён, деньги не списаны.",
      refunded: "По этому платежу выполнен возврат.",
      order: "Заказ",
      support: "Написать в поддержку",
      home: "Вернуться в магазин",
    },
  };
  const t = copy[language];

  useEffect(() => {
    let cancelled = false;
    let timer = null;

    const params = new URLSearchParams(window.location.search);
    const rawId = (params.get("pay_id") || params.get("orderId") || "").trim();

    if (!/^\d{1,15}$/.test(rawId)) {
      setState("idle");
      return () => {
        cancelled = true;
      };
    }

    setOrderId(rawId);

    const settle = (nextState, data) => {
      if (cancelled) return;
      setState(nextState);
      if (data) {
        setStatus(String(data.status || ""));
        setGoldAmount(Number(data.goldAmount) || 0);
        setProductName(String(data.productName || ""));
        setGranted(Boolean(data.granted));
      }
    };

    const poll = async (attempt) => {
      if (cancelled) return;
      if (attempt >= MAX_ATTEMPTS) {
        settle("processing", null);
        return;
      }
      try {
        const response = await fetch(
          `${API_BASE}/payments/anypay/status?orderId=${encodeURIComponent(rawId)}`
        );
        const data = await response.json().catch(() => ({}));
        if (cancelled) return;

        if (response.ok && data.ok) {
          const current = String(data.status || "pending");
          const done =
            (current === "paid" && data.granted === true) ||
            FAILED_STATUSES.includes(current);

          if (done) {
            settle("done", data);
            return;
          }

          if (current === "paid") settle("done", data);
          else settle("processing", data);
        } else if (response.status === 404) {
          settle("idle");
          return;
        } else if (attempt + 1 >= MAX_ATTEMPTS) {
          settle("processing", data);
          return;
        }
      } catch {
        if (attempt + 1 >= MAX_ATTEMPTS) {
          settle("processing", null);
          return;
        }
      }

      if (cancelled) return;
      timer = setTimeout(() => poll(attempt + 1), POLL_MS);
    };

    poll(0);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  const failed = state === "done" && FAILED_STATUSES.includes(status);
  const headline = failed
    ? t.failTitle
    : state === "done"
      ? t.successTitle
      : state === "idle" && kind === "fail"
        ? t.failTitle
        : t.statusTitle;

  let message = t.checking;
  if (state === "idle") message = t.notFound;
  else if (state === "done") {
    if (failed) {
      message = status === "refund" ? t.refunded : t.failed;
    } else if (granted) {
      message = t.granted.replace("{n}", goldAmount.toLocaleString("en-US"));
    } else {
      message = t.creditedSoon;
    }
  } else if (state === "processing") {
    message = status === "paid" ? t.creditedSoon : t.processing;
  }

  const tone = failed
    ? "is-fail"
    : state === "done" && (granted || status === "paid")
      ? "is-ok"
      : "is-wait";

  return (
    <>
      <Head>
        <title>StrikeBlox — {headline}</title>
        <meta name="description" content={headline} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </Head>
      <Nav />
      <main className="donatePage">
        <div className="mainWrapper donateWrapper">
          <section className={`resultSection ${tone}`}>
            <span className="sectionLabel">AnyPay</span>
            <h2>{headline}</h2>

            <div className="resultCard">
              <i
                className={
                  tone === "is-fail"
                    ? "ri-close-circle-line"
                    : tone === "is-ok"
                      ? "ri-checkbox-circle-line"
                      : "ri-loader-4-line"
                }
              ></i>
              <p className="resultMessage">{message}</p>

              {orderId && (
                <p className="resultOrder">
                  {t.order}: <code>{orderId}</code>
                </p>
              )}

              <div className="resultActions">
                <button
                  type="button"
                  className="csBtn csBtnGold"
                  onClick={() => {
                    window.location.href = "/";
                  }}
                >
                  {t.home}
                </button>
                <button
                  type="button"
                  className="csBtn csBtnGhost"
                  onClick={() => {
                    window.location.href = GAME_URL;
                  }}
                >
                  {t.support}
                </button>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </main>
    </>
  );
}
