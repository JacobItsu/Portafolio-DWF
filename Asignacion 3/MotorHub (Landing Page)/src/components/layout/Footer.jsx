import { Globe, MessageCircle, Share2, Play, CreditCard, Shield } from 'lucide-react';
import logo from '../../assets/logo.svg';
import { footerLinks } from '../../config/navLinks';
import './Footer.css';

const socialIcons = {
  facebook: Globe,
  instagram: Share2,
  twitter: MessageCircle,
  youtube: Play,
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#hero" className="footer__logo">
              <img src={logo} alt="MotorHub" className="footer__logo-icon" />
              <span className="footer__logo-text">MOTORHUB</span>
            </a>
            <p className="footer__description">
              Tu aliado de confianza en repuestos automotrices de alta calidad. 
              Más de 10 años brindando soluciones para tu vehículo.
            </p>
            <div className="footer__social">
              {footerLinks.social.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a 
                    key={social.label} 
                    href={social.href} 
                    className="footer__social-link"
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="footer__column">
            <h4 className="footer__column-title">Productos</h4>
            <ul className="footer__links">
              {footerLinks.productos.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__column">
            <h4 className="footer__column-title">Empresa</h4>
            <ul className="footer__links">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__column">
            <h4 className="footer__column-title">Soporte</h4>
            <ul className="footer__links">
              {footerLinks.soporte.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2026 MotorHub. Todos los derechos reservados.
          </p>
          <div className="footer__payment">
            <CreditCard size={20} className="footer__payment-icon" />
            <Shield size={20} className="footer__payment-icon" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
