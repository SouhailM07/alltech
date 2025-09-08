export default function Footer() {
  return (
    <footer className="bg-my-primary text-white mt-[4rem] flex justify-between py-[3rem] px-[3rem] w-full">
      <section className="font-medium flex ">
        <div className="w-[22rem] space-y-[1.2rem]">
          <h1 className="text-[2.4rem] leading-[2.8rem]">
            All tech products. <br /> One place.
          </h1>
          <h2 className="text-sm text-[#919191]">
            Shop all gadget related to making your work life easy. 70% cash back
            guarantee!
          </h2>
        </div>
      </section>
      <section className="max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[2.8rem] place-items-center">
        {footerSections.map((section) => (
          <div key={section.title}>
            <h3 className="text-white font-medium mb-4">{section.title}</h3>
            <ul className="space-y-2 ">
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
