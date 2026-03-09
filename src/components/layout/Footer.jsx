import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi';
import { FaDiscord } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="text-white" style={{ background: 'linear-gradient(180deg, #0f172a 0%, #020617 100%)' }}>
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">GoldenCity</h3>
            <p className="text-secondary-300 text-sm">
              Your trusted partner in finding the perfect property. We make real estate simple and accessible for everyone.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/properties" className="text-secondary-300 hover:text-white text-sm hover:translate-x-1 inline-block">
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-secondary-300 hover:text-white text-sm hover:translate-x-1 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-secondary-300 hover:text-white text-sm hover:translate-x-1 inline-block">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-secondary-300 hover:text-white text-sm hover:translate-x-1 inline-block">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-secondary-300 text-sm">
                <FiPhone className="mr-2" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center text-secondary-300 text-sm">
                <FiMail className="mr-2" />
                <span>contact@GoldenCity.com</span>
              </li>
              <li className="flex items-center text-secondary-300 text-sm">
                <FiMapPin className="mr-2" />
                <span>123 Property Street, Real City, RC 12345</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary-300 hover:text-white text-sm hover:translate-x-1 inline-block">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-secondary-300 hover:text-white text-sm hover:translate-x-1 inline-block">
                <FiLinkedin size={20} />
              </a>
              <a href="#" className="text-secondary-300 hover:text-white text-sm hover:translate-x-1 inline-block">
                <FiGithub size={20} />
              </a>
              <a href="#" className="text-secondary-300 hover:text-white text-sm hover:translate-x-1 inline-block">
                <FaDiscord size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-700 mt-8 pt-8 text-center text-secondary-300 text-sm">
          <p>&copy; {new Date().getFullYear()} GoldenCity. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;