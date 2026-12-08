import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    heading: "Technology",
    links: [
      { name: "Overview", href: "/technology" },
      { name: "YieldBoost", href: "/technology/yieldboost" },
      { name: "Magnet", href: "/technology/magnet" },
      { name: "Lab data", href: "/outputs" },
    ],
  },
  {
    heading: "Products",
    links: [
      { name: "Specialty chemicals", href: "/specialty-chemicals" },
      { name: "Sustainable aviation fuel", href: "/pathways/p2jet" },
      { name: "FuelMax", href: "/pathways/p2fuel" },
      { name: "NovaNaph", href: "/pathways/p2naphtha" },
      { name: "Marine fuel", href: "/pathways/p2marine" },
    ],
  },
  {
    heading: "Company",
    links: [
      { name: "About and team", href: "/about" },
      { name: "Why CarbonM", href: "/why-us" },
      { name: "Impact", href: "/impact" },
      { name: "Resources", href: "/resources" },
      { name: "News", href: "/news" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="cm-foot">
      <div className="cm-wrap cm-foot-grid">
        <div className="cm-foot-brand">
          <Link href="/" className="cm-brand">
            <Image src="/carbonm-logo.png" alt="CarbonM FuelMax Technology" width={40} height={40} />
            <span>
              CarbonM<small>FuelMax Technology Pvt Ltd</small>
            </span>
          </Link>
          <p>Plastic waste, rebuilt as specialty chemicals and sustainable aviation fuel.</p>
          <address className="cm-foot-contact">
            <a href="mailto:shashwatsharma@carbonmfuel.com">shashwatsharma@carbonmfuel.com</a>
            <a href="tel:+919373059882">+91 9373059882</a>
            <span>
              W-54, Rakesh Kapoor Innovation Centre, BITS Pilani, Pilani Campus, Rajasthan 333031
            </span>
          </address>
        </div>
        {columns.map((c) => (
          <nav key={c.heading} aria-label={c.heading}>
            <h4>{c.heading}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="cm-wrap cm-foot-base">
        <p style={{ margin: 0 }}>© 2025 CarbonM FuelMax Technology Pvt Ltd. All rights reserved.</p>
        <p style={{ margin: 0 }}>Hyderabad and Pilani, India</p>
      </div>
    </footer>
  );
}
