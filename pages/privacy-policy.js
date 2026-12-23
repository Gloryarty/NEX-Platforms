import Head from "next/head";
import Nav from "../components/Nav";
import Footer from "../components/Footer/Footer";
import { useLanguage } from "../components/LanguageContext";

const SUPPORT_EMAIL = "nexplatforms@gmail.com";
const LEGAL_NAME = "Нарзуллоев Дмитрий Сергеевич";
const LEGAL_INN = "551405369241";

const copy = {
  ru: {
    title: "Политика конфиденциальности",
    meta:
      "Политика конфиденциальности сайта strikeblox.shop — какие данные мы собираем и как их обрабатываем.",
    updated: "Последнее обновление: 24 декабря 2026 г.",
    intro: [
      "Настоящая Политика конфиденциальности (далее — «Политика») описывает, какие персональные данные собирает сайт strikeblox.shop (далее — «Сайт»), зачем они используются и как защищаются.",
      "Оператор персональных данных: " + LEGAL_NAME + ", ИНН " + LEGAL_INN + " (далее — «мы»).",
      "Используя Сайт, вы даёте согласие на обработку данных в объёме, описанном ниже. Если вы не согласны — не используйте Сайт.",
    ],
    sections: [
      {
        h: "1. Какие данные мы собираем",
        p: [
          "Email-адрес — указывается вами при оформлении покупки и используется исключительно для отправки чека и связи по заказу.",
          "Игровой ID — указывается вами для зачисления оплаченных товаров на ваш аккаунт в игре StrikeBlox.",
          "Данные о заказе — номер заказа, сумма, статус оплаты, время. Хранятся для подтверждения оплаты, возвратов и обращений в поддержку.",
          "Технические данные — IP-адрес, тип браузера, язык, cookies и локальное хранилище браузера (localStorage) — используются для работы Сайта, защиты от злоупотреблений и запоминания ваших настроек (например, языка и введённых ранее значений формы).",
          "Мы НЕ собираем и НЕ храним данные вашей платёжной карты: оплата полностью обрабатывается платёжным агрегатором AnyPay.",
        ],
      },
      {
        h: "2. Зачем мы используем данные",
        p: [
          "Для выполнения договора купли-продажи: зачисления оплаченных товаров, отправки чека, обработки обращений и возвратов.",
          "Для обеспечения безопасности: предотвращения мошенничества, спама и злоупотреблений формой обратной связи.",
          "Для улучшения работы Сайта: анализа технических ошибок и статистики посещений в обобщённом виде.",
        ],
      },
      {
        h: "3. Передача данных третьим лицам",
        p: [
          "Платёжному агрегатору AnyPay — для проведения оплаты (только данные, необходимые для создания платёжной сессии и чека).",
          "Хостинговым и инфраструктурным провайдерам (Supabase, GitHub) — в объёме, необходимом для работы Сайта и хранения данных заказов.",
          "Во всех остальных случаях мы не передаём ваши данные третьим лицам, за исключением случаев, предусмотренных законодательством РФ.",
        ],
      },
      {
        h: "4. Хранение и защита",
        p: [
          "Данные хранятся на защищённых серверах в течение срока, необходимого для выполнения целей обработки, и не дольше, чем этого требует законодательство РФ.",
          "Мы применяем организационные и технические меры защиты: ограничение доступа к данным, передача по защищённому протоколу HTTPS, ограничение частоты обращений к формам Сайта.",
        ],
      },
      {
        h: "5. Cookies и localStorage",
        p: [
          "Сайт использует cookies и локальное хранилище браузера для хранения языковых настроек и значений, введённых в форму покупки, чтобы не вводить их повторно.",
          "Вы можете удалить cookies и данные локального хранилища в настройках вашего браузера в любой момент — это не повлияет на доступ к Сайту.",
        ],
      },
      {
        h: "6. Ваши права",
        p: [
          "Вы вправе запросить сведения об обработке своих персональных данных, потребовать их уточнения, блокирования или уничтожения, а также отозвать согласие на обработку.",
          "Для этого напишите нам с адреса электронной почты, указанного при покупке: " + SUPPORT_EMAIL,
        ],
      },
      {
        h: "7. Контакты",
        p: [
          "По вопросам обработки персональных данных обращайтесь:",
          "Email: " + SUPPORT_EMAIL,
          "Telegram: @StrikeBlox",
          "Оператор: " + LEGAL_NAME + " · ИНН " + LEGAL_INN,
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    meta:
      "Privacy Policy of strikeblox.shop — what data we collect and how we process it.",
    updated: "Last updated: December 24, 2026",
    intro: [
      "This Privacy Policy describes what personal data the website strikeblox.shop (the “Site”) collects, why it is used and how it is protected.",
      "Data controller: " + LEGAL_NAME + ", INN " + LEGAL_INN + " (the “we”).",
      "By using the Site you consent to the processing of data as described below. If you do not agree — do not use the Site.",
    ],
    sections: [
      {
        h: "1. What data we collect",
        p: [
          "Email address — provided at checkout and used solely to send your receipt and contact you about the order.",
          "In-game ID — provided to credit the purchased goods to your StrikeBlox account.",
          "Order data — order number, amount, payment status, time. Stored to confirm payments, process refunds and support requests.",
          "Technical data — IP address, browser type, language, cookies and browser storage (localStorage) — used to run the Site, prevent abuse and remember your preferences (such as language and previously entered form values).",
          "We do NOT collect or store your payment card data: payment is handled entirely by the AnyPay payment aggregator.",
        ],
      },
      {
        h: "2. Why we use the data",
        p: [
          "To perform the sales contract: crediting purchased goods, sending receipts, handling requests and refunds.",
          "To keep the Site secure: preventing fraud, spam and abuse of the contact form.",
          "To improve the Site: analysing technical errors and aggregated visit statistics.",
        ],
      },
      {
        h: "3. Sharing with third parties",
        p: [
          "The AnyPay payment aggregator — to process payment (only the data required to create the payment session and receipt).",
          "Hosting and infrastructure providers (Supabase, GitHub) — to the extent required to operate the Site and store order data.",
          "Otherwise we do not share your data with third parties except where required by the law of the Russian Federation.",
        ],
      },
      {
        h: "4. Storage and security",
        p: [
          "Data is stored on protected servers for as long as necessary for the purposes of processing and no longer than required by Russian law.",
          "We apply organisational and technical safeguards: restricted access to data, HTTPS transmission, and request-rate limits on Site forms.",
        ],
      },
      {
        h: "5. Cookies and localStorage",
        p: [
          "The Site uses cookies and browser storage to remember language settings and values entered in the purchase form so you don’t have to re-enter them.",
          "You can delete cookies and local storage data in your browser settings at any time — the Site will remain accessible.",
        ],
      },
      {
        h: "6. Your rights",
        p: [
          "You may request information about the processing of your personal data, ask for its correction, blocking or deletion, and withdraw your consent at any time.",
          "To do so, write to us from the email address provided at purchase: " + SUPPORT_EMAIL,
        ],
      },
      {
        h: "7. Contacts",
        p: [
          "For questions about personal data processing:",
          "Email: " + SUPPORT_EMAIL,
          "Telegram: @StrikeBlox",
          "Controller: " + LEGAL_NAME + " · INN " + LEGAL_INN,
        ],
      },
    ],
  },
};

export default function PrivacyPolicy() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <>
      <Head>
        <title>StrikeBlox — {t.title}</title>
        <meta name="description" content={t.meta} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </Head>
      <Nav />
      <main className="donatePage">
        <div className="mainWrapper donateWrapper legalWrapper">
          <header className="legalHero">
            <span className="sectionLabel">StrikeBlox</span>
            <h2>{t.title}</h2>
            <p className="legalUpdated">{t.updated}</p>
          </header>

          <article className="legalBody">
            {t.intro.map((p, i) => (
              <p key={`intro-${i}`}>{p}</p>
            ))}

            {t.sections.map((s) => (
              <section key={s.h}>
                <h3>{s.h}</h3>
                {s.p.map((p, i) => (
                  <p key={`p-${i}`}>{p}</p>
                ))}
              </section>
            ))}
          </article>
        </div>
        <Footer />
      </main>
    </>
  );
}
