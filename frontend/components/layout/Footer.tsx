import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-black/40 backdrop-blur-md py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 Rudra Innovation & Media Tech Ventures Pvt. Ltd. All Rights Reserved.
          </p>
          
          <div className="flex gap-4">
            <a
              href="#"
              className="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-darkBg transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook className="text-xl" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-darkBg transition-colors"
              aria-label="Twitter"
            >
              <FaTwitter className="text-xl" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-darkBg transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram className="text-xl" />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-800 rounded-full hover:bg-primary hover:text-darkBg transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="text-xl" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
