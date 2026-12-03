import { FaAndroid, FaApple, FaArrowRight } from "react-icons/fa";
import { appStoreLinks } from "../data/appStores";
import "./AppStores.css";

const icons = {
  apple: <FaApple />,
  android: <FaAndroid />,
};

function AppStores() {
  return (
    <section id="apps" className="stores-section">
      <div className="stores-container">
        <h2 className="section-title"><span>06.</span> Download My Apps</h2>
        <p className="section-subtitle">
          Production apps I've built and published, available on iOS and Android
        </p>

        <div className="stores-grid">
          {appStoreLinks.map((store) => (
            <a
              key={store.id}
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`store-card store-card--${store.platform}`}
              aria-label={`${store.cta} – ${store.storeName} (opens in a new tab)`}
            >
              <div className="store-card__head">
                <div className="store-card__icon">{icons[store.platform]}</div>
                <span className="store-card__tag">{store.tag}</span>
              </div>

              <div className="store-card__body">
                <span className="store-card__eyebrow">{store.eyebrow}</span>
                <h3 className="store-card__name">{store.storeName}</h3>
                <p className="store-card__desc">{store.description}</p>
              </div>

              <div className="store-card__badge">
                <span className="store-card__badge-icon">{icons[store.platform]}</span>
                <span className="store-card__badge-text">
                  <small>{store.badgeSmall}</small>
                  <strong>{store.badgeLarge}</strong>
                </span>
                <FaArrowRight className="store-card__arrow" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AppStores;
