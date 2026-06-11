import { JSX } from "react/jsx-runtime";
import Link from "next/link";


interface NavLink {
  href: string;
  label: string;
}

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar(): JSX.Element {
  return (
    <nav className="navbar">
      <h1 className="logo">ENAA</h1>
      <ul className="nav-links">
        {navLinks.map((link: NavLink) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}