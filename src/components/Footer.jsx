import {
  Phone,
  Mail,
  Globe,
  ArrowRight,
  MapPin,
  Building2,
  CheckCircle2,
} from 'lucide-react';

import { COMPANY, NAV_LINKS } from '@/lib/constants';

const PRODUCT_LINKS = [
  { label: 'Real Estate CRM', href: '#features' },
  { label: 'Project Management', href: '#modules' },
  { label: 'Inventory Management', href: '#modules' },
  { label: 'Customer Management', href: '#modules' },
  { label: 'Associate Management', href: '#modules' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#001A36] text-white">

      {/* =====================================================
          REAL ESTATE BACKGROUND IMAGE
      ===================================================== */}
      <div
        className="
          absolute
          inset-0
          bg-[url('/real-estate-footer.jpg')]
          bg-cover
          bg-center
          bg-no-repeat
          opacity-20
        "
      />

      {/* =====================================================
          DARK OVERLAY
      ===================================================== */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-[#001A36]/95
          via-[#002044]/95
          to-[#003b29]/90
        "
      />

      {/* =====================================================
          GREEN / BLUE GLOW
      ===================================================== */}
      <div
        className="
          absolute
          -left-32
          top-20
          h-72
          w-72
          rounded-full
          bg-[#007733]/20
          blur-[100px]
        "
      />

      <div
        className="
          absolute
          -right-32
          bottom-10
          h-80
          w-80
          rounded-full
          bg-[#0875b9]/20
          blur-[110px]
        "
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}
      <div className="relative z-10">

        <div className="container-x mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-5">

          {/* =================================================
              TOP CTA / BRAND BANNER
          ================================================= */}
          <div
            className="
              mb-14
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/[0.06]
              p-6
              backdrop-blur-xl
              sm:p-8
              lg:p-5
            "
          >
            <div
              className="
                flex
                flex-col
                gap-7
                lg:flex-row
                lg:items-center
                lg:justify-between
              "
            >

              {/* Left */}
              <div className="max-w-2xl">

                <div className="mb-4 flex items-center gap-2">

                  <span
                    className="
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-xl
                      bg-[#007733]
                      shadow-[0_0_25px_rgba(0,119,51,0.25)]
                    "
                  >
                    <Building2 className="h-4 w-4 text-white" />
                  </span>

                  <span
                    className="
                      text-xs
                      font-bold
                      uppercase
                      tracking-[0.18em]
                      text-[#55d98a]
                    "
                  >
                    Complete Business Solution
                  </span>

                </div>

                <h2
                  className="
                    text-2xl
                    font-extrabold
                    leading-tight
                    text-white
                    sm:text-3xl
                    lg:text-4xl
                  "
                >
                  Manage Your Real Estate Business
                  <span className="text-[#38c978]"> Smarter.</span>
                </h2>

                <p
                  className="
                    mt-3
                    max-w-xl
                    text-sm
                    leading-6
                    text-slate-300
                    sm:text-base
                  "
                >
                  Manage leads, projects, inventory, customers, associates
                  and business operations from one powerful platform.
                </p>

              </div>


              {/* CTA */}
              <div className="shrink-0">

                <a
                  href="#contact"
                  className="
                    group
                    inline-flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#007733]
                    px-6
                    py-3.5
                    text-sm
                    font-bold
                    text-white
                    shadow-[0_12px_30px_rgba(0,119,51,0.25)]
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-[#008f3f]
                    hover:shadow-[0_15px_35px_rgba(0,119,51,0.35)]
                    sm:w-auto
                  "
                >
                  Book Free Demo

                  <ArrowRight
                    className="
                      h-4
                      w-4
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />
                </a>

              </div>

            </div>
          </div>


          {/* =================================================
              MAIN FOOTER GRID
          ================================================= */}
          <div
            className="
              grid
              grid-cols-1
              gap-10
              sm:grid-cols-2
              lg:grid-cols-12
              lg:gap-8
            "
          >

            {/* =================================================
                BRAND
            ================================================= */}
            <div className="sm:col-span-2 lg:col-span-4">

              <a
                href="#home"
                className="group inline-flex items-center"
              >
                <img
                  src="/footerlogo.png"
                  alt="FULL Solution"
                  className="
                    h-24
                    w-auto
                    max-w-[235px]
                    object-contain
                    object-left
                    transition-all
                    duration-300
                    group-hover:scale-[1.03]
                  "
                />
                
              </a>


              <p>
              
                {COMPANY.name} — {COMPANY.tagline}
              </p>


              <p
                className="
                  mt-4
                  max-w-sm
                  text-sm
                  font-semibold
                  leading-6
                  text-[#55d98a]
                "
              >
                {COMPANY.positioning}
              </p>


              {/* Features */}
              <div className="mt-6 space-y-2.5">

                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-[#38c978]" />
                  Complete Business Management
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-[#38c978]" />
                  Smart Real Estate CRM
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-[#38c978]" />
                  Simple. Powerful. Scalable.
                </div>

              </div>

            </div>


            {/* =================================================
                QUICK LINKS
            ================================================= */}
            <div className="lg:col-span-2">

              <p
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-white
                "
              >
                Quick Links
              </p>

              <ul className="mt-5 space-y-3">

                {NAV_LINKS.map((link) => (
                  <li key={link.href}>

                    <a
                      href={link.href}
                      className="
                        group
                        inline-flex
                        items-center
                        gap-1.5
                        text-sm
                        text-slate-300
                        transition-all
                        duration-200
                        hover:translate-x-1
                        hover:text-[#55d98a]
                      "
                    >
                      <span
                        className="
                          h-1
                          w-1
                          rounded-full
                          bg-[#007733]
                          opacity-0
                          transition
                          group-hover:opacity-100
                        "
                      />

                      {link.label}

                    </a>

                  </li>
                ))}

              </ul>

            </div>


            {/* =================================================
                PRODUCT
            ================================================= */}
            <div className="lg:col-span-3">

              <p
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-white
                "
              >
                Product
              </p>

              <ul className="mt-5 space-y-3">

                {PRODUCT_LINKS.map((link) => (
                  <li key={link.label}>

                    <a
                      href={link.href}
                      className="
                        group
                        inline-flex
                        items-center
                        gap-1.5
                        text-sm
                        text-slate-300
                        transition-all
                        duration-200
                        hover:translate-x-1
                        hover:text-[#55d98a]
                      "
                    >
                      <span
                        className="
                          h-1
                          w-1
                          rounded-full
                          bg-[#007733]
                          opacity-0
                          transition
                          group-hover:opacity-100
                        "
                      />

                      {link.label}

                    </a>

                  </li>
                ))}

              </ul>

            </div>


            {/* =================================================
                CONTACT
            ================================================= */}
            <div className="sm:col-span-2 lg:col-span-3">

              <p
                className="
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.15em]
                  text-white
                "
              >
                Contact
              </p>


              <ul className="mt-5 space-y-4">

                {/* Phone */}
                <li>

                  <a
                    href={`tel:${COMPANY.phoneIntl}`}
                    className="
                      group
                      flex
                      items-start
                      gap-3
                      text-sm
                      text-slate-300
                      transition
                      hover:text-white
                    "
                  >
                    <span
                      className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        bg-[#007733]/15
                        text-[#55d98a]
                        transition
                        group-hover:bg-[#007733]
                        group-hover:text-white
                      "
                    >
                      <Phone className="h-4 w-4" />
                    </span>

                    <span className="pt-1.5">
                      {COMPANY.phone}
                    </span>

                  </a>

                </li>


                {/* Email */}
                <li>

                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="
                      group
                      flex
                      items-start
                      gap-3
                      text-sm
                      text-slate-300
                      transition
                      hover:text-white
                    "
                  >
                    <span
                      className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        bg-[#007733]/15
                        text-[#55d98a]
                        transition
                        group-hover:bg-[#007733]
                        group-hover:text-white
                      "
                    >
                      <Mail className="h-4 w-4" />
                    </span>

                    <span className="break-all pt-1.5">
                      {COMPANY.email}
                    </span>

                  </a>

                </li>


                {/* Website */}
                <li>

                  <a
                    href={COMPANY.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group
                      flex
                      items-start
                      gap-3
                      text-sm
                      text-slate-300
                      transition
                      hover:text-white
                    "
                  >
                    <span
                      className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        bg-[#007733]/15
                        text-[#55d98a]
                        transition
                        group-hover:bg-[#007733]
                        group-hover:text-white
                      "
                    >
                      <Globe className="h-4 w-4" />
                    </span>

                    <span className="break-all pt-1.5">
                      {COMPANY.website}
                    </span>

                  </a>

                </li>

              </ul>


              {/* Address */}
              <div className="mt-5 flex items-start gap-3">

                <span
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-[#007733]/15
                    text-[#55d98a]
                  "
                >
                  <MapPin className="h-4 w-4" />
                </span>

                <p className="pt-1 text-xs leading-5 text-slate-400">
                  Serving businesses with smart digital solutions.
                </p>

              </div>

            </div>

          </div>


          {/* =================================================
              BOTTOM BAR
          ================================================= */}
          <div
            className="
              mt-12
              flex
              flex-col
              gap-5
              border-t
              border-white/10
              pt-6
              sm:mt-14
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >

            <p
              className="
                text-center
                text-xs
                text-slate-400
                sm:text-left
              "
            >
              © 2026 {COMPANY.name}. All Rights Reserved.
            </p>


            <div
              className="
                flex
                flex-wrap
                items-center
                justify-center
                gap-x-4
                gap-y-2
                text-xs
                text-slate-400
                sm:justify-end
              "
            >

              <a
                href="#terms"
                className="transition hover:text-[#55d98a]"
              >
                Terms &amp; Conditions
              </a>

              <span className="text-slate-600">
                |
              </span>

              <a
                href="#privacy"
                className="transition hover:text-[#55d98a]"
              >
                Privacy Policy
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}