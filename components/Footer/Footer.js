import Image from "next/image";
import { useRouter } from "next/router";
import logo from "../../res/Logo.png";
import baseConfig from "../../res/baseConfig.json";
import { useLanguage } from "../LanguageContext";

export default function Footer() {
  const router = useRouter();
  const { language } = useLanguage();
  const openTelegram = () => {
    window.location.href = "https://t.me/StrikeBlox";
  };
  const copy = {
    en: {
      brand: "StrikeBlox",
      heroTitle: "Fast-paced tactical shooter by NEX Platforms.",
      location: "Live Operation",
      playNow: "Play Now",
      donate: "Donate",
      support: "Support",
      rights: "All Rights Reserved.",
    },
    ru: {
      brand: "StrikeBlox",
      heroTitle: "Быстрый тактический шутер от NEX Platforms.",
      location: "Операция активна",
      playNow: "Играть",
      donate: "Донат",
      support: "Поддержка",
      rights: "Все права защищены.",
    },
  };
  const t = copy[language];

  return (
    <footer>
      <div className="footerHero">
        <div className="lCont">
          <div className="logoCont">
            <Image src={logo} alt="logo" />
            {t.brand}
          </div>
          <div className="footerHeroTitle">{t.heroTitle}</div>
          <div className="location">
            <i className="ri-shield-cross-line"></i>
            {t.location}
          </div>
        </div>
        <div className="rCont">
          <button className="contact-btn" onClick={openTelegram}>
            {t.playNow}
          </button>
          <button
            className="partnership-btn"
            onClick={() => router.push("/#checkout")}
          >
            {t.donate}
          </button>
        </div>
      </div>
      <div className="footerEnd">
        {baseConfig.service_till} {t.brand} - {t.rights}
      </div>
    </footer>
  );
}
