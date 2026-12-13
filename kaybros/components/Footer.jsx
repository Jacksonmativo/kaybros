import Link from 'next/link'
import Image from 'next/image'
import { contact } from '@/components/pages/companyProfileData'

export default function Footer() {
  const satelliteMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(contact.office.join(', '))}&t=k&z=17&output=embed`

  return (
    <footer>
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/" aria-label="KAYBROS home">
              <img className="brand-mark" src="/logo/1000995788.png" alt="" />
              <span className="brand-name">KAYBROS <small>Quality engineering</small></span>
            </Link>
            <p className="footer-blurb">Design. Build. Renovate. Geotechnical and mining projects, done with care.</p>
          </div>
          <div>
            <p className="footer-title">Explore</p>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/geotechnical-mining">Geotechnical &amp; Mining</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-title">What we do</p>
            <ul>
              <li>Construction</li><li>Renovation</li><li>Roofing</li>
              <li><Link href="/geotechnical-mining">Geotechnical &amp; Mining</Link></li>
            </ul>
          </div>
          <section className="footer-contact-section" aria-labelledby="footer-contact-title">
            <div className="footer-contact-card">
              <div className="footer-contact-details">
                <p className="footer-title" id="footer-contact-title">Contact</p>
                <ul>
                  <li><strong>{contact.name}</strong><br />{contact.role}</li>
                  <li>
                    <a className="footer-whatsapp-link" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
                      <Image
                        className="footer-whatsapp-icon"
                        src="/logo/whatsapp.png"
                        alt=""
                        width={1536}
                        height={1024}
                        sizes="20px"
                      />
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    Email
                    {contact.emails.map((email) => (
                      <span key={email}>
                        <br />
                        <a href={`mailto:${email}`}>{email}</a>
                      </span>
                    ))}
                  </li>
                  <li>
                    General enquiries<br />
                    <a href={contact.generalPhoneHref}>{contact.generalPhoneDisplay}</a>
                  </li>
                </ul>
              </div>
              <div className="footer-office-details">
                <p className="footer-title">Office</p>
                <address className="footer-office-address">
                  {contact.office.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <ul className="footer-social-links">
                  <li><a href="https://www.instagram.com/kaybros.kenya/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                  <li><a href="https://www.facebook.com/p/Kaybros-Spacialmetric-Limited-KARSSEL-100064275454893/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
                </ul>
              </div>
            </div>
            <div className="footer-location">
              <iframe
                src={satelliteMapUrl}
                title="Satellite map of the KAYBROS office"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                className="footer-location__link"
                href={contact.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </section>
        </div>
        <div className="footer-bottom"><span>© 2026 KAYBROS. All rights reserved.</span></div>
      </div>
      <a
        className="whatsapp-float"
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with KAYBROS on WhatsApp"
      >
        <Image
          src="/logo/whatsapp.png"
          alt=""
          width={1536}
          height={1024}
          sizes="58px"
        />
      </a>
    </footer>
  )
}
