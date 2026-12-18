import { useState } from "react";
import {
  Download,
  Globe,
  Monitor,
  Smartphone,
  Apple,
  Terminal,
  ArrowRight,
  MessageCircle,
  Mic,
  Users,
  Shield,
  X,
  Menu,
} from "lucide-react";
import "./App.css";

const RELEASES_URL = "https://github.com/xpreatos/PreCORD/releases/latest";

// Uzupełnimy po ustaleniu adresu strony aplikacji.
const WEB_APP_URL = "https://precord-beryl.vercel.app";

function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [platform, setPlatform] = useState("computer");
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeDownload = () => setDownloadOpen(false);

  return (
    <div className="website">
      <nav className="navbar">
        <a href="#" className="brand">
          <img
  src="/precord-logo.png"
  alt="PreCORD"
  className="brand-image"
/>
          <span>PreCORD</span>
        </a>

        <div className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#features" onClick={() => setMobileMenu(false)}>
            Funkcje
          </a>
          <a href="#about" onClick={() => setMobileMenu(false)}>
            O projekcie
          </a>
          <button
            className="nav-download"
            onClick={() => {
              setDownloadOpen(true);
              setMobileMenu(false);
            }}
          >
            <Download size={16} />
            Pobierz
          </button>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-glow" />

          <div className="hero-content">
            <div className="version-badge">
              <span className="status-dot" />
              Poznaj PreCORD
            </div>

            <h1>
              Twoja społeczność.
              <br />
              <span>Twoje miejsce.</span>
            </h1>

            <p>
              Rozmawiaj, twórz społeczności i łącz się ze znajomymi.
              Wszystko, czego potrzebujesz, w jednym miejscu.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-button"
                onClick={() => setDownloadOpen(true)}
              >
                <Download size={19} />
                Pobierz PreCORD
              </button>

              <a
                href={WEB_APP_URL}
                className="secondary-button"
                onClick={(event) => {
                  if (WEB_APP_URL === "#") event.preventDefault();
                }}
              >
                <Globe size={19} />
                Otwórz w przeglądarce
              </a>
            </div>

            <div className="hero-note">
              <Shield size={15} />
              Dostępny na wielu platformach
            </div>
          </div>

          <div className="hero-decoration">
            <div className="decoration-ring ring-one" />
            <div className="decoration-ring ring-two" />
            <div className="decoration-logo">
  <img src="/precord-logo.png" alt="PreCORD" />
</div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <span>MOŻLIWOŚCI</span>
            <h2>Wszystko w jednym miejscu.</h2>
            <p>PreCORD zapewnia narzędzia do codziennej komunikacji.</p>
          </div>

          <div className="feature-grid">
            <Feature
              icon={<MessageCircle />}
              title="Wiadomości"
              description="Rozmawiaj ze znajomymi przez prywatne wiadomości."
            />

            <Feature
              icon={<Mic />}
              title="Rozmowy głosowe"
              description="Dołączaj do rozmów i rozmawiaj w czasie rzeczywistym."
            />

            <Feature
              icon={<Users />}
              title="Społeczności"
              description="Twórz własne serwery, kanały i grupy."
            />
          </div>
        </section>

        <section className="download-banner" id="about">
          <div>
            <span>DOŁĄCZ DO PRECORD</span>
            <h2>Twoja społeczność czeka.</h2>
            <p>Wybierz platformę i rozpocznij korzystanie z PreCORD.</p>
          </div>

          <button
            className="primary-button"
            onClick={() => setDownloadOpen(true)}
          >
            <Download size={18} />
            Pobierz teraz
          </button>
        </section>
      </main>

      <footer>
        <a href="#" className="brand footer-brand">
          <img
  src="/precord-logo.png"
  alt="PreCORD"
  className="brand-image"
/>
          <span>PreCORD</span>
        </a>

        <span>© 2026 PreCORD. Wszystkie prawa zastrzeżone.</span>

        <a
          href="https://github.com/xpreatos/PreCORD"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <ArrowRight size={14} />
        </a>
      </footer>

      {downloadOpen && (
        <div className="modal-backdrop" onClick={closeDownload}>
          <div
            className="download-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" onClick={closeDownload}>
              <X size={21} />
            </button>

            <div className="modal-heading">
              <div className="modal-icon">
                <Download size={23} />
              </div>

              <span>PRECORD DOWNLOAD CENTER</span>
              <h2>Pobierz PreCORD</h2>
              <p>Wybierz urządzenie, na którym chcesz korzystać z aplikacji.</p>
            </div>

            <div className="platform-tabs">
              <button
                className={platform === "computer" ? "active" : ""}
                onClick={() => setPlatform("computer")}
              >
                <Monitor size={19} />
                Na komputer
              </button>

              <button
                className={platform === "phone" ? "active" : ""}
                onClick={() => setPlatform("phone")}
              >
                <Smartphone size={19} />
                Na telefon
              </button>
            </div>

            {platform === "computer" ? (
              <div className="platform-list">
                <Platform
                  icon={<Monitor />}
                  title="Windows"
                  description="Windows 10 i nowsze"
                  button="Pobierz .exe"
                  active
onClick={() =>
  window.open(
    "https://github.com/xpreatos/PreCORD/releases/download/v1.1.5/PreCORD-Setup-1.1.5.exe",
    "_blank"
  )
}
                  //r
                />

                <Platform
                  icon={<Terminal />}
                  title="Linux"
                  description="Wsparcie w przygotowaniu"
                  button="Wkrótce"
                />

                <Platform
                  icon={<Apple />}
                  title="macOS"
                  description="Wsparcie w przygotowaniu"
                  button="Wkrótce"
                />
              </div>
            ) : (
              <div className="platform-list">
                <Platform
  icon={<Smartphone />}
  title="Android"
  description="Android 8.0 i nowsze"
  button="Pobierz APK"
  active
  onClick={() =>
    window.open(
      "https://github.com/xpreatos/PreCORD/releases/download/v1.1.5/PreCORD-Android.apk",
      "_blank"
    )
  }
/>

                <Platform
                  icon={<Apple />}
                  title="iOS"
                  description="Aplikacja mobilna w przygotowaniu"
                  button="Wkrótce"
                />
              </div>
            )}

            <div className="modal-footer">
              Masz już PreCORD?{" "}
              <a
                href={WEB_APP_URL}
                onClick={(event) => {
                  if (WEB_APP_URL === "#") event.preventDefault();
                }}
              >
                Otwórz w przeglądarce
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Feature({ icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

function Platform({ icon, title, description, button, active, onClick }) {
  return (
    <div className="platform-card">
      <div className="platform-icon">{icon}</div>

      <div className="platform-info">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <button
        className={`platform-button ${active ? "available" : ""}`}
        disabled={!active}
        onClick={onClick}
      >
        {button}
        {active && <ArrowRight size={15} />}
      </button>
    </div>
  );
}

export default App;