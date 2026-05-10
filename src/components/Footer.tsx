import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-4 px-8 flex flex-col md:flex-row items-center justify-between border-t-[2.5px] border-[#FFE17C] text-xs font-medium">
      <div>© 2025 AIBO Network</div>
      <div className="flex items-center gap-4 mt-2 md:mt-0">
        <a href="#" className="hover:text-[#FFE17C]">Privacy</a>
        <span className="opacity-30">·</span>
        <a href="#" className="hover:text-[#FFE17C]">Terms</a>
      </div>
    </footer>
  );
};

export default Footer;
