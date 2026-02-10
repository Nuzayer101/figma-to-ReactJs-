import React from "react";

const Footer = () => {
  return (
    <footer className="w-full from-black via-[#020617] to-[#0b1b4d] text-gray-400 px-10 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        
        {/* Product */}
        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-2 text-sm">
            <li>Features</li>
            <li>Integrations</li>
            <li>Pricing & Plans</li>
            <li>Changelog</li>
            <li>Our method</li>
            <li>User policy</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>About us</li>
            <li>Diversity & Inclusion</li>
            <li>Blog</li>
            <li>Careers</li>
            <li>Financial statements</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li>Community</li>
            <li>Terms of service</li>
            <li>Report a vulnerability</li>
          </ul>
        </div>

        {/* Content Library */}
        <div>
          <h4 className="text-white font-semibold mb-4">Content Library</h4>
          <ul className="space-y-2 text-sm">
            <li>Templates</li>
            <li>Tutorials</li>
            <li>Knowledge base</li>
            <li>Learn</li>
            <li>Cookie manager</li>
          </ul>
        </div>

        {/* Brand / Social */}
        <div className="flex flex-col items-start md:items-end justify-between">
          <div className="flex items-center gap-2 text-white font-semibold">
            <div className="w-6 h-6 bg-indigo-500 rounded-md" />
            <span>Crip.com</span>
          </div>

          <div className="flex gap-4 mt-6 md:mt-0 text-indigo-400">
            <span className="cursor-pointer">X</span>
            <span className="cursor-pointer">M</span>
            <span className="cursor-pointer">◎</span>
            <span className="cursor-pointer">⌘</span>
          </div>

          <p className="text-xs mt-6 md:mt-0">© Crip.com · Terms</p>
        </div>
      </div>

      {/* Divider */}
      <div className="mt-12 border-t border-gray-700" />
    </footer>
  );
};

export default Footer;
