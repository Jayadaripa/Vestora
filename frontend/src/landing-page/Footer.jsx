import React from "react";
import logo from "../assets/verodha-logo-transparent.png";

const Footer = () => {
  const productLinks = [
    "Stocks",
    "Mutual Funds",
    "IPOs",
    "Futures & Options",
    "Trading API",
  ];

  const companyLinks = [
    "About Verodha",
    "Careers",
    "Press & Media",
    "Blog",
    "Contact",
  ];

  const supportLinks = [
    "Help Center",
    "Contact Support",
    "System Status",
    "Developer Docs",
    "FAQs",
  ];

  const legalLinks = [
    "Privacy Policy",
    "Terms of Service",
    "Risk Disclosure",
    "Security",
    "Disclosures",
  ];

  return (
    <footer className="border-t border-white/5 bg-[#0d111b]">

      {/* Main Footer */}
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-12 lg:px-20">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div className="max-w-sm">

            <a
              href="/"
              className="inline-flex items-center gap-3"
            >
              <img
                src={logo}
                alt="Verodha"
                className="h-10 w-10 object-contain"
              />

              <span className="text-2xl font-bold tracking-tight text-white">
                Verodha
              </span>
            </a>

            <p className="mt-5 text-sm leading-6 text-[#737e90]">
              A modern trading platform designed to make investing
              simpler, smarter and more accessible.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-3">

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-xs font-bold text-[#8c95a5] transition hover:border-[#00d09c]/40 hover:text-[#00d09c]"
              >
                in
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-xs font-bold text-[#8c95a5] transition hover:border-[#00d09c]/40 hover:text-[#00d09c]"
              >
                X
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-xs font-bold text-[#8c95a5] transition hover:border-[#00d09c]/40 hover:text-[#00d09c]"
              >
                ◎
              </a>

              <a
                href="#"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-xs font-bold text-[#8c95a5] transition hover:border-[#00d09c]/40 hover:text-[#00d09c]"
              >
                GH
              </a>

            </div>

          </div>

          {/* Products */}
          <FooterColumn
            title="Products"
            links={productLinks}
          />

          {/* Company */}
          <FooterColumn
            title="Company"
            links={companyLinks}
          />

          {/* Support */}
          <FooterColumn
            title="Support"
            links={supportLinks}
          />

          {/* Legal */}
          <FooterColumn
            title="Legal"
            links={legalLinks}
          />

        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-white/5" />

        {/* Newsletter */}
        <div className="flex flex-col gap-6 rounded-2xl border border-white/5 bg-[#101620] p-6 md:flex-row md:items-center md:justify-between">

          <div>
            <h3 className="font-semibold text-white">
              Stay ahead of the market
            </h3>

            <p className="mt-1 text-sm text-[#697385]">
              Get market insights and platform updates in your inbox.
            </p>
          </div>

          <div className="flex w-full max-w-md gap-2">

            <input
              type="email"
              placeholder="Your email"
              className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#080b11] px-4 py-3 text-sm text-white outline-none placeholder:text-[#596476] focus:border-[#00d09c]/40"
            />

            <button className="rounded-lg bg-[#00d09c] px-5 py-3 text-sm font-bold text-[#06100d] transition hover:bg-[#00e6ad]">
              Subscribe
            </button>

          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-10 space-y-3 text-[11px] leading-5 text-[#515c6e]">

          <p>
            <span className="font-semibold text-[#697385]">
              Risk Disclaimer:
            </span>{" "}
            Investments in securities market are subject to market risks.
            Read all related documents carefully before investing.
          </p>

          <p>
            Verodha is a portfolio project created for educational and
            demonstration purposes. It is not a real brokerage platform
            and does not execute actual financial transactions.
          </p>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/5 pt-6 text-xs text-[#515c6e] md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} Verodha. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <a
              href="#"
              className="transition hover:text-[#00d09c]"
            >
              Privacy
            </a>

            <a
              href="#"
              className="transition hover:text-[#00d09c]"
            >
              Terms
            </a>

            <a
              href="#"
              className="transition hover:text-[#00d09c]"
            >
              Cookies
            </a>

            <span>
              Made with React + Tailwind
            </span>
          </div>

        </div>

      </div>

    </footer>
  );
};


/* Reusable footer column */
const FooterColumn = ({ title, links }) => {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">
        {title}
      </h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm text-[#697385] transition hover:text-[#00d09c]"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Footer;