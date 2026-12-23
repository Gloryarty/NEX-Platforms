import Head from "next/head";
import Nav from "../components/Nav";
import Footer from "../components/Footer/Footer";
import { useLanguage } from "../components/LanguageContext";

const SUPPORT_EMAIL = "nexplatforms@gmail.com";
const LEGAL_NAME = "Нарзуллоев Дмитрий Сергеевич";
const LEGAL_INN = "551405369241";

const copy = {
  ru: {
    title: "Пользовательское соглашение",
    meta:
      "Пользовательское соглашение сайта strikeblox.shop — условия покупки игровых товаров StrikeBlox.",
    updated: "Последнее обновление: 24 декабря 2026 г.",
    intro: [
      "Настоящее Пользовательское соглашение (далее — «Соглашение») определяет условия использования сайта strikeblox.shop (далее — «Сайт») и порядок покупки виртуальных товаров для игры StrikeBlox.",
      "Продавец: " + LEGAL_NAME + ", ИНН " + LEGAL_INN + " (далее — «Продавец», «мы»).",
      "Используя Сайт и оформляя покупку, вы подтверждаете, что ознакомились с Соглашением и принимаете его условия в полном объёме. Если вы не согласны с условиями — не используйте Сайт.",
    ],
    sections: [
      {
        h: "1. Предмет соглашения",
        p: [
          "Сайт предоставляет возможность приобретать виртуальные товары для игры StrikeBlox: игровое золото (GOLD), кейсы, музыкальные наборы и иные цифровые товары (далее — «Товары»).",
          "Товары являются цифровым контентом и предоставляются исключительно для использования внутри игры StrikeBlox. Право собственности на Товары не передаётся — предоставляется ограниченная лицензия на использование в рамках игры.",
        ],
      },
      {
        h: "2. Оформление и оплата",
        p: [
          "Для оформления покупки необходимо указать адрес электронной почты (для отправки чека) и игровой ID аккаунта, на который будут зачислены Товары.",
          "Игровой ID указывается покупателем самостоятельно. Проверьте его внимательно: зачисление производится на аккаунт, указанный при оформлении. Ответственность за неверно указанный ID несёт покупатель.",
          "Оплата производится через платёжный агрегатор AnyPay. Сайт не хранит и не видит данные вашей платёжной карты. После оплаты чек отправляется на указанный адрес электронной почты.",
        ],
      },
      {
        h: "3. Зачисление Товаров",
        p: [
          "Товары зачисляются на игровой аккаунт автоматически после подтверждения оплаты, как правило, в течение нескольких минут.",
          "Если оплата прошла, но Товары не зачислились в течение 24 часов — обратитесь в поддержку (раздел «Контакты»), указав номер заказа и игровой ID. Мы доначислим Товары или вернём деньги.",
        ],
      },
      {
        h: "4. Цена и изменение условий",
        p: [
          "Цены указаны в рублях РФ и могут изменяться без предварительного уведомления. На цену, действующую на момент оплаты, влияет стоимость, отображённая на Сайте в момент нажатия кнопки «Перейти к оплате».",
          "Мы вправе вносить изменения в Соглашение, публикуя новую редакцию на Сайте. Продолжение использования Сайта после внесения изменений означает согласие с новой редакцией.",
        ],
      },
      {
        h: "5. Отказ от покупки и возврат средств",
        p: [
          "В силу статьи 26.1 Федерального закона «О защите прав потребителей» покупатель вправе отказаться от Товара надлежащего качества в течение 14 дней с момента оплаты, если Товар не был использован.",
          "Если Товар не зачислен по вине Продавца — возврат производится полностью в течение 14 дней с момента обращения.",
          "Для оформления возврата напишите в поддержку с номером заказа и данными, указанными при оплате. Возврат производится тем же способом, которым была произведена оплата.",
        ],
      },
      {
        h: "6. Ограничение ответственности",
        p: [
          "Сайт и Товары предоставляются «как есть». Мы не несём ответственности за перерывы в работе Сайта, вызванные техническими работами или обстоятельствами непреодолимой силы.",
          "Мы не несём ответственности за утрату игровых предметов, аккаунтов или прогресса, а также за последствия предоставления неверного игрового ID.",
          "Ответственность Продавца ограничена суммой фактически оплаченного Товара.",
        ],
      },
      {
        h: "7. Персональные данные",
        p: [
          "Обработка персональных данных осуществляется в соответствии с Политикой конфиденциальности, являющейся неотъемлемой частью настоящего Соглашения.",
        ],
      },
      {
        h: "8. Контакты",
        p: [
          "По вопросам оплаты, возврата и использования Сайта обращайтесь:",
          "Email: " + SUPPORT_EMAIL,
          "Telegram: @StrikeBlox",
          "Продавец: " + LEGAL_NAME + " · ИНН " + LEGAL_INN,
        ],
      },
    ],
  },
  en: {
    title: "User Agreement",
    meta:
      "User Agreement of strikeblox.shop — terms of purchasing StrikeBlox in-game goods.",
    updated: "Last updated: December 24, 2026",
    intro: [
      "This User Agreement (the “Agreement”) governs the use of the website strikeblox.shop (the “Site”) and the purchase of virtual goods for the game StrikeBlox.",
      "Seller: " + LEGAL_NAME + ", INN " + LEGAL_INN + " (the “Seller”, “we”).",
      "By using the Site and placing an order you confirm that you have read and accept this Agreement in full. If you do not agree with the terms — do not use the Site.",
    ],
    sections: [
      {
        h: "1. Subject of the agreement",
        p: [
          "The Site allows you to purchase virtual goods for StrikeBlox: in-game gold (GOLD), cases, music kits and other digital goods (the “Goods”).",
          "The Goods are digital content provided exclusively for use inside StrikeBlox. Ownership is not transferred — a limited license to use within the game is granted.",
        ],
      },
      {
        h: "2. Ordering and payment",
        p: [
          "To place an order you must provide an email address (for the receipt) and the in-game ID of the account that will receive the Goods.",
          "The in-game ID is entered by the buyer. Check it carefully: the Goods are credited to the account specified at checkout. The buyer is responsible for an incorrect ID.",
          "Payment is processed by the AnyPay payment aggregator. The Site does not store or see your card data. A receipt is sent to your email after payment.",
        ],
      },
      {
        h: "3. Delivery",
        p: [
          "The Goods are credited to your game account automatically after the payment is confirmed, usually within minutes.",
          "If payment succeeded but the Goods were not credited within 24 hours — contact support (see “Contacts”) with your order number and in-game ID. We will credit the Goods or refund you in full.",
        ],
      },
      {
        h: "4. Pricing and changes",
        p: [
          "Prices are shown in RUB and may change without prior notice. The price in effect at the moment you press “Go to payment” applies.",
          "We may amend this Agreement by publishing a new version on the Site. Continued use of the Site after such changes constitutes acceptance.",
        ],
      },
      {
        h: "5. Cancellation and refunds",
        p: [
          "Under Article 26.1 of the Russian Consumer Protection Law you may withdraw from a quality digital good within 14 days of payment if it has not been used.",
          "If the Goods were not credited due to our fault — a full refund is issued within 14 days of your request.",
          "To request a refund, contact support with your order number and payment details. Refunds are made via the original payment method.",
        ],
      },
      {
        h: "6. Limitation of liability",
        p: [
          "The Site and the Goods are provided “as is”. We are not liable for downtime caused by maintenance or force majeure.",
          "We are not liable for loss of in-game items, accounts or progress, or for consequences of providing an incorrect in-game ID.",
          "The Seller’s liability is limited to the amount actually paid for the Goods.",
        ],
      },
      {
        h: "7. Personal data",
        p: [
          "Personal data is processed in accordance with the Privacy Policy, which is an integral part of this Agreement.",
        ],
      },
      {
        h: "8. Contacts",
        p: [
          "For payment, refund and site-related enquiries:",
          "Email: " + SUPPORT_EMAIL,
          "Telegram: @StrikeBlox",
          "Seller: " + LEGAL_NAME + " · INN " + LEGAL_INN,
        ],
      },
    ],
  },
};

export default function UserAgreement() {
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
