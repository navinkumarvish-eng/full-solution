import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  MapPin,
  Phone,
  Bell,
  ChevronDown,
} from 'lucide-react';

import { COMPANY, NAV_LINKS } from '@/lib/constants';

export function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = (href) => {
    setOpen(false);

    if (typeof window === 'undefined' || !href) return;

    const target = document.querySelector(href);
    if (!target) {
      window.location.hash = href;
      return;
    }

    const offset = 88;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

    setTimeout(() => {
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.pushState(null, '', href);
    }, 80);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full bg-white">

      {/* =====================================================
          TOP NOTICE BAR
      ===================================================== */}
      <div className="flex min-h-[40px] w-full items-center bg-[#007733] text-white">

  {/* Fixed Notice */}
  <div className="z-10 flex shrink-0 items-center gap-2 bg-[#007733] px-4 text-sm font-bold sm:px-6">
    <Bell className="h-4 w-4 text-white" />

    <span>Notice:</span>
  </div>

  {/* Scrolling Announcement */}
  <div className="min-w-0 flex-1 overflow-hidden">
    <marquee
      behavior="scroll"
      direction="left"
      scrollamount="5"
      className="text-sm font-medium text-white"
    >
      <span className="mr-2 text-[#9CFFCB]">●</span>

      All plans include 1st month free (full access) after ₹99 registration payment.

      <span className="mx-5 text-[#9CFFCB]">•</span>

      Our plan starts at a minimum of 5 users.

      <span className="mx-5 text-[#9CFFCB]">•</span>

      Get started today with complete business management.
    </marquee>
  </div>

</div>


      {/* =====================================================
          CONTACT / INFO BAR
      ===================================================== */}
      <div className="bg-[#002044] text-white">
        <div className="mx-auto flex min-h-[44px] max-w-7xl items-center justify-between px-4 sm:px-5 lg:px-8">

          {/* Location */}
          <div className="flex min-w-0 items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#00a859]" />

            <span className="truncate text-xs font-medium text-white/85 sm:text-sm">
              Phase 2, Amara, Upasana Nagar, Akhari, Varanasi (U.P) 221106
            </span>
          </div>


          {/* Contact */}
          <div className="hidden items-center gap-5 md:flex">

            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#00c878]"
            >
              <Phone className="h-3.5 w-3.5 text-[#00a859]" />
              {COMPANY.phone}
            </a>

            <span className="h-5 w-px bg-white/20" />

            <a
              href={`mailto:${COMPANY.email}`}
              className="text-sm font-medium text-white/80 transition hover:text-white"
            >
              {COMPANY.email}
            </a>

          </div>

        </div>
      </div>


      {/* =====================================================
          MAIN NAVBAR
      ===================================================== */}
      <nav className="border-b border-slate-200 bg-white shadow-[0_4px_20px_rgba(0,32,68,0.08)]">

        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-4 sm:px-5 lg:px-8">

          {/* =================================================
              LOGO
          ================================================= */}
          <a
            href="#home"
            onClick={() => setOpen(false)}
            aria-label="FULL Solution Home"
            className="group flex shrink-0 items-center"
          >
            <img
              src="/logo.png"
              alt="FULL Solution"
              className="
                h-30
                w-auto
                max-w-[165px]
                object-contain
                transition-all
                duration-300
                group-hover:scale-[1.03]

                sm:h-11
                sm:max-w-[185px]

                md:h-12
                md:max-w-[205px]

                lg:h-[304px]
                lg:max-w-[225px]
              "
            />
          </a>


          {/* =================================================
              DESKTOP NAVIGATION
          ================================================= */}
          <div className="hidden items-center gap-1 lg:flex">

            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(link.href);
                }}
                className="
                  group
                  relative
                  rounded-lg
                  px-3.5
                  py-3
                  text-sm
                  font-semibold
                  text-[#263238]
                  transition-all
                  duration-300
                  hover:bg-[#eaf7f0]
                  hover:text-[#007733]
                  xl:px-4
                "
              >
                {link.label}

                {/* Active/Hover line */}
                <span
                  className="
                    absolute
                    bottom-1.5
                    left-1/2
                    h-[3px]
                    w-0
                    -translate-x-1/2
                    rounded-full
                    bg-[#007733]
                    transition-all
                    duration-300
                    group-hover:w-6
                  "
                />
              </a>
            ))}

          </div>


          {/* =================================================
              DESKTOP CTA
          ================================================= */}
          <div className="hidden lg:flex">

            <a
              href="#contact"
              className="
                group
                inline-flex
                items-center
                gap-2
                rounded-md
                bg-[#007733]
                px-5
                py-3
                text-sm
                font-bold
                uppercase
                tracking-wide
                text-white
                shadow-[0_7px_18px_rgba(0,119,51,0.20)]
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:bg-[#005c28]
                hover:shadow-[0_10px_25px_rgba(0,119,51,0.30)]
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


          {/* =================================================
              MOBILE MENU BUTTON
          ================================================= */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-lg
              border
              border-[#002044]/15
              bg-[#002044]/[0.03]
              text-[#002044]
              transition-all
              duration-300
              hover:border-[#007733]/40
              hover:bg-[#eaf7f0]
              active:scale-95
              lg:hidden
            "
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

        </div>


        {/* =====================================================
            MOBILE MENU
        ===================================================== */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{
                height: 0,
                opacity: 0,
              }}
              animate={{
                height: 'auto',
                opacity: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
                ease: 'easeInOut',
              }}
              className="
                overflow-hidden
                border-t
                border-slate-200
                bg-white
                lg:hidden
              "
            >

              <div className="mx-auto max-w-7xl px-4 pb-5 pt-3 sm:px-6">

                {/* Mobile Links */}
                <div className="flex flex-col gap-1">

                  {NAV_LINKS.map((link, index) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        handleNavClick(link.href);
                      }}
                      initial={{
                        opacity: 0,
                        x: -15,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: index * 0.04,
                      }}
                      className="
                        flex
                        min-h-[50px]
                        items-center
                        justify-between
                        rounded-lg
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        text-[#263238]
                        transition-all
                        hover:bg-[#eaf7f0]
                        hover:text-[#007733]
                      "
                    >
                      <span>
                        {link.label}
                      </span>

                      <ArrowRight
                        className="
                          h-4
                          w-4
                          text-[#007733]
                        "
                      />
                    </motion.a>
                  ))}

                </div>


                {/* Mobile CTA */}
                <motion.a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick('#contact');
                  }}
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: NAV_LINKS.length * 0.04,
                  }}
                  className="
                    mt-3
                    flex
                    min-h-[52px]
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-lg
                    bg-[#007733]
                    px-5
                    py-3
                    text-sm
                    font-bold
                    uppercase
                    tracking-wide
                    text-white
                    shadow-lg
                    shadow-[#007733]/20
                  "
                >
                  Book Free Demo

                  <ArrowRight className="h-4 w-4" />
                </motion.a>


                {/* Mobile Contact Info */}
                <div className="mt-4 border-t border-slate-100 pt-4">

                  <div className="flex flex-col items-center gap-2 text-center">

                    <a
                      href={`tel:${COMPANY.phone}`}
                      className="
                        flex
                        items-center
                        gap-2
                        text-xs
                        font-semibold
                        text-[#002044]
                      "
                    >
                      <Phone className="h-3.5 w-3.5 text-[#007733]" />

                      {COMPANY.phone}
                    </a>

                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="
                        break-all
                        text-xs
                        text-slate-500
                      "
                    >
                      {COMPANY.email}
                    </a>

                  </div>

                </div>

              </div>

            </motion.div>
          )}
          
        </AnimatePresence>

      </nav>


      {/* =====================================================
          BOTTOM BRAND LINE
      ===================================================== */}
      <div className="h-1 w-full bg-gradient-to-r from-[#007733] via-[#00a859] to-[#002044]" />

    </header>
    
  );
}