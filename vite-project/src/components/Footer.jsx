import portfolioData from '../data/portfolioData.json'
import SocialLinks from './SocialLinks'
import { MailOutlined } from '@ant-design/icons'

function Footer() {
  const footerSocials = portfolioData.socialLinks.filter((social) =>
    ['LinkedIn', 'GitHub', 'Instagram'].includes(social.name),
  )

  return (
    <footer className="site-footer">
      <h2>{portfolioData.personal.name}</h2>
      <p className="footer-title">{portfolioData.personal.title}</p>
      <div className="footer-social-row">
        <SocialLinks links={footerSocials} className="footer-socials" />
        <a className="footer-email" href={`mailto:${portfolioData.personal.email}`} aria-label={`Email ${portfolioData.personal.name}`}>
          <MailOutlined />
        </a>
      </div>
      <p className="footer-credit">Designed &amp; Developed by {portfolioData.personal.name}</p>
      <p className="footer-copyright">© 2026 {portfolioData.personal.name}. All Rights Reserved.</p>
    </footer>
  )
}

export default Footer
