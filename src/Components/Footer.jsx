// const Footer = () => {
//   return (
//     <div>
//       <footer className="section-container footer sm:footer-horizontal text-base-content p-10">
//         <aside>
//           <img src="/logo.png" alt="" className="w-16 h-16" />
//           <p className="my-5 md:w-40">
//             FoodApp
//             <br />
//             Providing reliable Food since 1992
//           </p>
//         </aside>
//         <nav>
//           <h6 className="footer-title">Services</h6>
//           <a className="link link-hover">Branding</a>
//           <a className="link link-hover">Design</a>
//           <a className="link link-hover">Marketing</a>
//           <a className="link link-hover">Advertisement</a>
//         </nav>
//         <nav>
//           <h6 className="footer-title">Company</h6>
//           <a className="link link-hover">About us</a>
//           <a className="link link-hover">Contact</a>
//           <a className="link link-hover">Jobs</a>
//           <a className="link link-hover">Press kit</a>
//         </nav>
//         <nav>
//           <h6 className="footer-title">Legal</h6>
//           <a className="link link-hover">Terms of use</a>
//           <a className="link link-hover">Privacy policy</a>
//           <a className="link link-hover">Cookie policy</a>
//         </nav>
//       </footer>
//       <hr className="border-base-300" />

//       <footer className="section-container flex flex-col justify-between md:flex-row-reverse p-2">
//         <nav className="flex justify-center gap-4 py-1">
//           <a>
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               className="fill-current">
//               <path
//                 d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
//             </svg>
//           </a>
//           <a>
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               className="fill-current">
//               <path
//                 d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
//             </svg>
//           </a>
//           <a>
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="24"
//               height="24"
//               viewBox="0 0 24 24"
//               className="fill-current">
//               <path
//                 d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
//             </svg>
//           </a>
//         </nav>
//         <aside className="grid-flow-col ">
//           <p className=" text-center text-sm">Copyright @Foodapp {new Date().getFullYear()} - All right reserved</p>
//         </aside>
//       </footer>
//     </div>
//   )
// }
// export default Footer

import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content ">
      {/* Top Footer */}
      <div className="section-container footer sm:footer-horizontal p-10">
        {/* Logo */}
        <aside>
          <img src="/logo.png" alt="FoodApp Logo" className="w-25 h-15" />
          <p className="mt-4 max-w-xs">
            <span className="text-xl font-bold text-green-600">FoodApp</span>
            <br />
            Fresh, healthy, and delicious meals delivered to your doorstep.
          </p>
        </aside>

        {/* Quick Links */}
        <nav  className="w-full flex flex-col items-center ">
          <h6 className="footer-title">Quick Links</h6>
          <a className="link link-hover">Home</a>
          <a className="link link-hover">Menu</a>
          <a className="link link-hover">Offers</a>
          <a className="link link-hover">Track Order</a>
        </nav>

        {/* Customer Support */}
        <nav className="w-full flex flex-col items-center ">
          <h6 className="footer-title text-center">Customer Support</h6>
          <a className="link link-hover">Help Center</a>
          <a className="link link-hover">Contact Us</a>
          <a className="link link-hover">FAQs</a>
          <a className="link link-hover">Refund Policy</a>
        </nav>

        {/* Company */}
        <nav className="w-full flex flex-col items-center ">
          <h6 className="footer-title ">Company</h6>
          <a className="link link-hover">About Us</a>
          <a className="link link-hover">Careers</a>
          <a className="link link-hover">Privacy Policy</a>
          <a className="link link-hover">Terms & Conditions</a>
        </nav>

        {/* Contact */}
        <nav className="w-full flex flex-col items-center ">
          <h6 className="footer-title">Contact</h6>
          <p>📍 Bhopal, Madhya Pradesh</p>
          <p>📞 +91 XXXXXXXXXX</p>
          <p>✉️ support@foodapp.com</p>
          <p>🕒 Mon - Sun: 8:00 AM - 11:00 PM</p>
        </nav>
      </div>

      <hr className="border-base-300" />

      {/* Bottom Footer */}
      <div className="section-container flex flex-col-reverse items-center justify-between gap-4 py-4 md:flex-row">
        <p className="text-sm text-center">
          © {new Date().getFullYear()} FoodApp. All Rights Reserved.
        </p>

        <div className="flex gap-5 text-xl">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-600"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-pink-500"
          >
            <FaInstagram />
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-sky-500"
          >
            <FaTwitter />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-700"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;