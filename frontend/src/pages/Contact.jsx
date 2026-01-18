import React from "react";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";

const Contact = () => {
  return (
    <section className="bg-black min-h-screen">
      
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-16 border-b border-white/10">
        <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-4">
          Get in Touch
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold text-white">
          We’d Love to <span className="text-gray-400">Hear From You</span>
        </h1>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-6 bg-gradient-to-tr from-white/10 to-transparent blur-3xl rounded-full"></div>
          <img
            src={assets.contactUs}
            alt="Contact"
            className="relative w-full max-w-[520px] rounded-2xl shadow-2xl"
          />
        </div>

        {/* Contact Info */}
        <div className="space-y-10 order-1 lg:order-2">
          
          <div>
            <h3 className="text-xl font-medium text-white mb-3">
              Our Studio
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              54709 Willms Station <br />
              Suite 350, Washington, USA
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium text-white mb-3">
              Contact Details
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Phone: (415) 555-0132 <br />
              Email: veloria@yourbrand.com
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium text-white mb-3">
              Careers
            </h3>
            <p className="text-sm text-gray-400 max-w-md leading-relaxed mb-6">
              We’re always looking for passionate individuals to join our team
              and help shape the future of modern commerce.
            </p>
            <button className="px-8 py-3 border border-white/30 rounded-full text-sm text-gray-300 hover:bg-white hover:text-black transition">
              View Open Roles
            </button>
          </div>

        </div>
      </div>

      {/* Newsletter */}
      <NewsLetterBox />
    </section>
  );
};

export default Contact;
