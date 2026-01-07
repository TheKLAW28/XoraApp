import clsx from "clsx";
import { useEffect, useState } from "react";
import { Link as LinkScroll } from "react-scroll";
// Note: We'll assume you have a utility for class management,
// a common one is 'clsx' or 'classnames'. If not, we'll use string interpolation.

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 32);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, {});

  const NavLink = ({ title }) => (
    <LinkScroll
      onClick={() => setIsOpen(false)}
      className="base-bold text-p4 uppercase transition-colors duration-500 cursor-pointer hover:text-p1 max-lg:my-4 max-lg:h5"
      smooth={true}
      duration={500}
      to={title}
      offset={-100}
      spy
      activeClass="nav-active"
    >
      {title}
    </LinkScroll>
  );

  // --- FIX APPLIED HERE ---
  // Define classes conditionally based on the isOpen state
  const mobileNavClasses = [
    "w-full max-lg:fixed max-lg:top-0 max-lg:left-0 max-lg:w-full max-lg:bg-s2",
    "max-lg:transition-all max-lg:duration-500 max-lg:ease-in-out",

    // Classes for OPEN state: visible, full screen
    isOpen
      ? "max-lg:opacity-100 max-lg:visible"
      : // Classes for CLOSED state: hidden, invisible, moved off-screen (if needed)
        "max-lg:opacity-0 max-lg:invisible max-lg:pointer-events-none",
  ].join(" ");

  return (
    <header
      className={clsx(
        "fixed left-0 top-0 z-50 w-full py-10 transition-all duration-500 max-lg:py-4",
        hasScrolled && "py-2 bg-black-100 backdrop-blur-[8px]"
      )}
    >
      <div className="container flex h-14 items-center max-lg:px-5">
        <a href="/" className="lg:hidden flex-1 cursor-pointer z-2">
          <img src="/images/xora.svg" width={115} height={55} alt="logo" />
        </a>

        {/* Apply the conditional class string */}
        <div className={mobileNavClasses}>
          <div className=" max-lg:relative  max-lg:flex max-lg:flex-col max-lg:min-h-screen sidebar-before max-md:px-4">
            <nav className="max-lg:relative  max-lg:z-2 max-lg:my-auto">
              <ul className="flex max-lg:block max-lg:px-12">
                {/* Nav Links */}
                <li className="nav-li ">
                  <NavLink title="features" />
                  <div className="dot" />
                  <NavLink title="pricing" />
                </li>

                {/* Logo */}
                <li className="nav-logo">
                  <LinkScroll
                    to="hero"
                    offset={-250}
                    spy
                    smooth
                    className="max-lg:hidden transition-transform duration-500 cursor-pointer"
                  >
                    <img
                      src="/images/xora.svg"
                      width={160}
                      height={55}
                      alt="logo"
                    />
                  </LinkScroll>
                </li>

                {/* Nav Links */}
                <li className="nav-li">
                  <NavLink title="FAQ" />
                  {/* Title capitalized for consistency */}
                  <div className="dot" />
                  <NavLink title="download" />
                </li>
              </ul>
            </nav>
            <div className="lg:hidden block absolute top-1/2 left-0 w-[960px] h-[380px] translate-x-[-290px] -translate-y-1/2 rotate-90">
              <img
                src="/images/bg-outlines.svg"
                width={960}
                height={380}
                className="relative z-2"
                alt=""
              />
              <img
                src="/images/bg-outlines-fill.png"
                width={960}
                height={380}
                className="absolute inset-0 mix-blend-soft-light opacity-5"
                alt=""
              />
            </div>
          </div>
        </div>

        {/* Toggle Button (Click logic is correct) */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="lg:hidden size-10 border-2 border-s4/25 rounded-full flex justify-center items-center cursor-pointer z-50" // Added z-50 to keep it above the menu
        >
          <img
            src={`/images/${isOpen ? "close" : "magic"}.svg`}
            className="cursor-pointer size-1/2 object-contain"
            alt={isOpen ? "Close Menu" : "Open Menu"}
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
