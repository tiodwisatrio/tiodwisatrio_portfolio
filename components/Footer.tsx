"use client";
import { socialMedia } from "@/data";
import { FaGithub, FaInstagram, FaWhatsapp, FaLinkedinIn } from "react-icons/fa6";

const socialIcons = {
  GitHub: FaGithub,
  Instagram: FaInstagram,
  WhatsApp: FaWhatsapp,
  LinkedIn: FaLinkedinIn,
};

const Footer = () => {
  return (
    <footer className="w-full pt-10 md:pt-20 pb-10" id="contact">
      <div className="flex mt-16 space-y-5 md:flex-row flex-col justify-between items-center">
        <p className="md:text-base text-sm md:font-normal font-light">
          &copy; {new Date().getFullYear()} Tio Dwi Satrio. All rights reserved.
        </p>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia &&
            Array.isArray(socialMedia) &&
            socialMedia.length > 0 &&
            socialMedia.map((info) => {
              const Icon = socialIcons[info.name as keyof typeof socialIcons];
              return (
              <a
                key={info.id}
                href={info.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={info.name}
                title={info.name}
                className="footer-social w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300 text-white transition-colors hover:text-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </a>
              );
            })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
