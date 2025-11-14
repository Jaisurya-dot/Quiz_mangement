import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content p-10">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Section 1: Logo + Description */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">Exam Portal</h2>
          <p className="text-sm text-gray-600">
            Your trusted platform for online assessments, mock tests, and secure
            exam experiences. Learn, practice, and succeed with ease.
          </p>
          <div className="flex mt-4 space-x-4">
            <a href="#" className="hover:text-primary">
              <FaFacebook size={20} />
            </a>
            <a href="#" className="hover:text-primary">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="hover:text-primary">
              <FaLinkedin size={20} />
            </a>
            <a href="#" className="hover:text-primary">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Section 2: Quick Links */}
        <div className="flex flex-col">
          <h6 className="footer-title">Quick Links</h6>
          <a className="link link-hover">Home</a>
          <a className="link link-hover">Upcoming Exams</a>
          <a className="link link-hover">Practice Tests</a>
          <a className="link link-hover">Results</a>
        </div>

        {/* Section 3: Support/Policies */}
        <div className="flex flex-col">
          <h6 className="footer-title">Support</h6>
          <a className="link link-hover">Help Center</a>
          <a className="link link-hover">Exam Guidelines</a>
          <a className="link link-hover">Refund Policy</a>
          <a className="link link-hover">Terms & Conditions</a>
        </div>

        {/* Section 4: Newsletter */}
        <div>
          <h6 className="footer-title">Stay Updated</h6>
          <p className="text-sm text-gray-600 mb-2">
            Get updates about upcoming exams, mock tests, and results directly
            to your inbox.
          </p>
          <div className="join">
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered join-item w-full"
            />
            <button className="btn btn-primary join-item">Subscribe</button>
          </div>
        </div>
      </div>

      
    </footer>
  );
};

export default Footer;
