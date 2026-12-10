import Image from 'next/image';

// Footer for the Option Energy page only (FooterSwitch picks it on /option-energy).
// Same layout and classes as Footer.js. Every line, name, number and address here is
// copied from the Option Energy page (src/app/option-energy/page.js: the hero lines
// and the #people contact cards). Do not add details that are not on that page.
export default function EnergyFooter() {
  return (
    <footer className="footer footer-energy">
      <div className="footer-main">
        <div className="container footer-grid">
          <div>
            <div className="footer-logo-tile">
              <Image src="/media/option-energy/option-energy-logo-transparent.png" alt="Option Energy" width={170} height={54} />
            </div>
            <p className="footer-about">Big enough to deliver. Focused enough to care.</p>
            <p className="footer-about footer-tag">Western Canadian experience. Canada-wide capability.</p>
          </div>

          <div className="footer-col footer-contact">
            <h4>Jackie Gessner</h4>
            <p>Business Development Manager</p>
            <p>Calgary, AB</p>
            <p style={{ marginTop: 12 }}>
              <span className="fc-strong">Cell: </span>
              <a href="tel:+14036514244">403.651.4244</a>
            </p>
            <p>
              <span className="fc-strong">Email: </span>
              <a href="mailto:jackiegcps@outlook.com">jackiegcps@outlook.com</a>
            </p>
          </div>

          <div className="footer-col footer-contact">
            <h4>Ron Murphy</h4>
            <p>VP | Operations and Corporate Development</p>
            <p style={{ marginTop: 12 }}>
              <span className="fc-strong">Office: </span>
              <a href="tel:+17808091700">780.809.1700</a>
            </p>
            <p>
              <span className="fc-strong">Cell: </span>
              <a href="tel:+17802215072">780.221.5072</a>
            </p>
            <p style={{ marginTop: 12 }}>P.O. Box 5208</p>
            <p>Spruce Grove, AB</p>
            <p>T7X 3A3</p>
            <p style={{ marginTop: 12 }}>
              <a href="https://www.optionenergy.ca">www.optionenergy.ca</a>
            </p>
            <p>
              <span className="fc-strong">Email: </span>
              <a href="mailto:ron.m@optionenergy.ca">ron.m@optionenergy.ca</a>
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bar">
        <div className="container footer-bar-inner">
          <span>© {new Date().getFullYear()} Option Energy. All rights reserved.</span>
          <span>
            Site by <a href="https://aiprecisionmarketing.ca" target="_blank" rel="noopener noreferrer">AI Precision Marketing</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
