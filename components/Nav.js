import Image from "next/image";
import { useRouter } from "next/router";
import Logo from "../res/Logo.png";
import { useLanguage } from "./LanguageContext";

export default function Nav() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const openTelegram = () => {
    window.location.href = "https://t.me/StrikeBlox";
  };
  const copy = {
    en: {
      links: [
        { title: "Bundles", id: "bundles" },
        { title: "Product", id: "product" },
        { title: "Payment", id: "checkout" },
        { title: "Contacts", id: "contacts" },
      ],
      brand: "StrikeBlox",
      playNow: "Play Now",
    },
    ru: {
      links: [
        { title: "Пакеты", id: "bundles" },
        { title: "О товаре", id: "product" },
        { title: "Оплата", id: "checkout" },
        { title: "Контакты", id: "contacts" },
      ],
      brand: "StrikeBlox",
      playNow: "Играть",
    },
  };
  const t = copy[language];

  const goToSection = (id) => {
    if (router.pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="nav">
      <div className="mainWrapper">
        <div className="logo" onClick={() => router.push("/")}>
          <Image alt="Logo" src={Logo} />
          {t.brand}
        </div>

        <div className="links">
          {t.links.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-link"
              onClick={() => goToSection(item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="right-bar">
          <div className="lang-switch" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-btn ${language === "ru" ? "active" : ""}`}
              onClick={() => setLanguage("ru")}
            >
              RU
            </button>
            <button
              type="button"
              className={`lang-btn ${language === "en" ? "active" : ""}`}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
          </div>
          <div onClick={openTelegram} className="nav-btn nav-contact">
            <i className="ri-sword-line"></i>
            {t.playNow}
          </div>
        </div>
      </div>
    </div>
  );
}
