export default function Footer() {
  return (
    <footer className="bg-my-primary text-white mt-[4rem]  flex max-lg:flex-col  gap-[2rem] justify-between py-[3rem] px-[2rem] lg:px-[3rem] w-full">
      <section className="font-medium flex max-md:text-center max-md:justify-center">
        <div className="w-[22rem] md:space-y-[1.2rem] ">
          <h1 className="md:text-[2.4rem] md:leading-[2.8rem] text-[1.4rem]">
            All tech products. <br /> One place.
          </h1>
          <h2 className="text-sm text-[#919191]">
            Shop all gadget related to making your work life easy. 70% cash back
            guarantee!
          </h2>
        </div>
      </section>
      <section className="max-w-6xl grid grid-cols-1  md:grid-cols-3 gap-[2rem] md:gap-[2.8rem] place-items-center">
        {footerSections.map((section) => (
          <div key={section.title}>
            <h3 className="text-white font-medium mb-4 max-md:text-center">
              {section.title}
            </h3>
            <ul className="flex flex-col gap-y-2 max-md:items-center">
              {section.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : "_self"}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="hover:text-white transition-colors flex items-center gap-1"
                  >
                    {link.label}
                    {link.external && <span className="text-xs">↗</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </footer>
  );
}

const footerSections = [
  {
    title: "Products",
    links: [
      { label: "Hotdeals", href: "/hotdeals" },
      { label: "Discounts", href: "/discounts" },
      { label: "New Arrivals", href: "/new-arrivals" },
      { label: "Black Friday deals", href: "/black-friday" },
    ],
  },
  {
    title: "Socials",
    links: [
      { label: "Support", href: "/support" },
      { label: "Twitter", href: "https://twitter.com", external: true },
      { label: "Instagram", href: "https://instagram.com", external: true },
      { label: "Facebook", href: "https://facebook.com", external: true },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "News", href: "/news" },
      { label: "FAQ", href: "/faq" },
      { label: "About", href: "/about" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];
