const downloadHref = "/downloads/zavirah.apk";

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function Home() {
  return (
    <main>
      <div className="page-frame">
        <header className="topbar">
          <a className="brand" href="#home" aria-label="Zavirah home">
            <span className="brand-mark"><img src="/brand/zavirah-logo.png" alt="" /></span>
            <span className="brand-name">zavirah<span>.</span></span>
          </a>
          <nav aria-label="Main navigation" className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#how-it-works">How it works</a>
            <a href="#download">Download</a>
          </nav>
          <a className="nav-cta" href={downloadHref} download>
            Get the app <Arrow />
          </a>
        </header>

        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> ANDROID · VOICE-FIRST CALLING</p>
            <h1 id="hero-title">A simpler way<br />to make the <span>call.</span></h1>
            <p className="hero-description">
              Say who you want to reach. Zavirah helps you place WhatsApp voice and video calls, or a regular phone call, hands-free.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={downloadHref} download>
                <span className="download-icon" aria-hidden="true">↓</span> Download beta APK
              </a>
              <a className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a>
            </div>
            <div className="availability"><span className="availability-dot" /> Android beta APK <span className="availability-divider">·</span> Android 8.0+</div>
          </div>

          <div className="hero-art" aria-label="Zavirah voice assistant visual">
            <div className="art-glow art-glow-one" />
            <div className="art-glow art-glow-two" />
            <div className="orbit orbit-one"><i /></div>
            <div className="orbit orbit-two"><i /></div>
            <div className="voice-orb">
              <div className="orb-shine" />
              <img src="/brand/zavirah-logo.png" alt="" className="orb-logo" />
            </div>
            <div className="voice-pill"><span className="voice-pulse" /> Your voice, in control</div>
            <p className="art-caption"><span>01</span> &nbsp; SPEAK NATURALLY</p>
            <span className="art-cross cross-one" aria-hidden="true">+</span>
            <span className="art-cross cross-two" aria-hidden="true">+</span>
          </div>
        </section>

        <div className="hero-foot">
          <span>MADE FOR MORE INDEPENDENT CALLING</span>
          <a href="#experience">Discover Zavirah <span aria-hidden="true">↓</span></a>
        </div>
      </div>

      <section className="intro section-wrap" id="experience">
        <div className="section-kicker">A LITTLE MORE FREEDOM</div>
        <div className="intro-grid">
          <h2>Calling should feel<br />like <em>your</em> choice.</h2>
          <p>Zavirah is designed for people who want to make calls by voice. It brings the most useful calling actions into one calm, straightforward experience.</p>
        </div>
        <div className="feature-grid" id="how-it-works">
          <article className="feature-card feature-card-dark">
            <span className="feature-number">01 / VOICE</span>
            <div className="feature-symbol symbol-wave" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <h3>Just say who.</h3>
            <p>Ask for a contact by name, nickname, or saved relationship, then confirm the person you mean.</p>
            <span className="feature-arrow" aria-hidden="true">↗</span>
          </article>
          <article className="feature-card feature-card-blue">
            <span className="feature-number">02 / WHATSAPP</span>
            <div className="feature-symbol symbol-call" aria-hidden="true">◌</div>
            <h3>Voice or video.</h3>
            <p>Choose a WhatsApp voice call or video call with a natural spoken request.</p>
            <span className="feature-arrow" aria-hidden="true">↗</span>
          </article>
          <article className="feature-card feature-card-light">
            <span className="feature-number">03 / ACCESSIBLE</span>
            <div className="feature-symbol symbol-hand" aria-hidden="true">✳</div>
            <h3>Made to be heard.</h3>
            <p>Clear spoken guidance and large, readable controls support a voice-first experience.</p>
            <span className="feature-arrow" aria-hidden="true">↗</span>
          </article>
        </div>
      </section>

      <section className="download-section" id="download">
        <div className="download-panel">
          <div className="download-orb" aria-hidden="true"><img src="/brand/zavirah-logo.png" alt="" /></div>
          <div className="download-copy">
            <div className="section-kicker">READY WHEN YOU ARE</div>
            <h2>Bring your voice<br />to the conversation.</h2>
            <p>Download the Android APK and install Zavirah on your phone. During setup, allow microphone and contacts access, then enable the WhatsApp call helper in Android Accessibility settings.</p>
            <div className="download-actions">
              <a className="button button-light" href={downloadHref} download>
                <span className="download-icon" aria-hidden="true">↓</span> Download beta APK
              </a>
              <a className="developer-link" href="https://mukadaz.xyz" target="_blank" rel="noreferrer">Contact developer <Arrow /></a>
            </div>
            <p className="download-note">Beta test build · Android 8.0 or later · WhatsApp required for WhatsApp calls · APK install may require allowing your browser to install apps</p>
          </div>
          <div className="download-index" aria-hidden="true">Z / 01</div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><img src="/brand/zavirah-logo.png" alt="" /></span><span className="brand-name">zavirah<span>.</span></span></a>
        <span className="footer-note">Calling, made simple.</span>
        <a className="footer-contact" href="https://mukadaz.xyz" target="_blank" rel="noreferrer">mukadaz.xyz <Arrow /></a>
        <span className="copyright">© {new Date().getFullYear()} Zavirah</span>
      </footer>
    </main>
  );
}
