const Footer = () => {
  return (
    <>
      <footer className="mt-16 border-t border-[#f3f3f3] bg-white py-12 pb-6">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr]">
          <div>
            <div className="mb-[14px] flex items-center gap-0.5 text-[22px] font-extrabold text-[#252525]">
              Co
              <span className="-mx-0.5 inline-block -translate-y-1.5 text-xl text-[#509e2f]">
                🌱
              </span>
              kpal
            </div>
            <p className="max-w-[260px] text-[13px] leading-[1.7] text-[#a1a1a1]">
              Cookpal is a recipe website with a wide variety of delicious
              recipes, easy-to-use search function, join our community and
              let&apos;s cook together.
            </p>
          </div>
          <div>
            <h2 className="mb-[18px] text-sm font-bold text-[#252525]">
              Company
            </h2>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Explore
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Meet us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Activity
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-[18px] text-sm font-bold text-[#252525]">
              Resources
            </h2>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Site Claims
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[13px] text-[#a1a1a1] hover:text-[#509e2f]"
                >
                  Insights
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="mb-[14px] flex items-center gap-0.5 text-[22px] font-extrabold text-[#252525]">
              Co
              <span className="-mx-0.5 inline-block -translate-y-1.5 text-xl text-[#509e2f]">
                🌱
              </span>
              kpal
            </div>
            <p className="max-w-[260px] text-[13px] leading-[1.7] text-[#a1a1a1]">
              Join our mailing list to receive the latest recipes, testimonials
              &amp; announcements.
            </p>
            <form
              className="mt-4 flex max-w-[300px]"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your Email"
                className="min-w-0 flex-1 rounded-l-lg border border-[#f3f3f3] bg-[#f3f3f3] px-3.5 py-2.5 text-[13px] outline-none focus:border-[#509e2f]"
              />
              <button
                type="submit"
                className="whitespace-nowrap rounded-r-lg bg-[#509e2f] px-[18px] text-[13px] font-bold text-white"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-4">
          <a
            href="#"
            aria-label="Instagram"
            className="flex size-9 items-center justify-center rounded-full bg-[#f3f3f3]"
          >
            <svg className="size-4 fill-[#252525]" viewBox="0 0 24 24">
              <path d="M12 2c2.7 0 3.05.01 4.12.06 1.06.05 1.79.22 2.43.46.66.26 1.22.6 1.77 1.15.55.55.9 1.11 1.15 1.77.24.64.41 1.37.46 2.43.05 1.07.06 1.42.06 4.13s-.01 3.06-.06 4.13c-.05 1.06-.22 1.79-.46 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.24-1.37.41-2.43.46-1.07.05-1.42.06-4.13.06s-3.06-.01-4.13-.06c-1.06-.05-1.79-.22-2.43-.46a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.24-.64-.41-1.37-.46-2.43C2.01 15.06 2 14.7 2 12s.01-3.06.06-4.13c.05-1.06.22-1.79.46-2.43.26-.66.6-1.22 1.15-1.77A4.9 4.9 0 0 1 5.44 2.52c.64-.24 1.37-.41 2.43-.46C8.94 2.01 9.3 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-8.4a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z" />
            </svg>
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="flex size-9 items-center justify-center rounded-full bg-[#f3f3f3]"
          >
            <svg className="size-4 fill-[#252525]" viewBox="0 0 24 24">
              <path d="M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.3 1.7-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.6 3.3 4a4.1 4.1 0 0 1-1.9.1c.5 1.6 2 2.8 3.8 2.9A8.2 8.2 0 0 1 2 18.6a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z" />
            </svg>
          </a>
          <a
            href="#"
            aria-label="Email"
            className="flex size-9 items-center justify-center rounded-full bg-[#f3f3f3]"
          >
            <svg className="size-4 fill-[#252525]" viewBox="0 0 24 24">
              <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v.01L12 13l8-6.99V6H4zm16 12V8.24l-7.4 6.47a1 1 0 0 1-1.2 0L4 8.24V18h16z" />
            </svg>
          </a>
          <a
            href="#"
            aria-label="Facebook"
            className="flex size-9 items-center justify-center rounded-full bg-[#f3f3f3]"
          >
            <svg className="size-4 fill-[#252525]" viewBox="0 0 24 24">
              <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.25-1.5 1.55-1.5H17V3.7C16.7 3.65 15.7 3.6 14.5 3.6c-2.5 0-4.2 1.5-4.2 4.3v2h-2.8v3.1h2.8v8h3.2z" />
            </svg>
          </a>
        </div>
      </footer>
    </>
  );
};

export default Footer;
