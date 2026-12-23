import Link from "next/link";
import {
  FaLeaf,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import Container from "@/components/ui/Container";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/batches", label: "Harvest Batches" },
  { href: "/ai-assistant", label: "AI Assistant" },
  { href: "/about", label: "About" },
];

const categories = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];

const socials = [FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn];

export default function Footer() {
  return (
    <footer className="mt-20 bg-primary-dark text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <FaLeaf /> KrishiHaat
          </Link>
          <p className="mt-4 text-sm text-white/80">
            Pre-order the harvest, straight from the farmer. Fair price, fresh
            produce, full trust.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-accent hover:text-ink"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Crop Categories</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {categories.map((c) => (
              <li key={c}>
                <Link
                  href={`/batches?category=${encodeURIComponent(c)}`}
                  className="hover:text-accent"
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Contact Support</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <a
                href="mailto:itonmoy92@gmail.com"
                className="hover:text-accent"
              >
                itonmoy92@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+8801575690399" className="hover:text-accent">
                +880 1575-690399
              </a>
            </li>
            <li>Dhaka, Bangladesh</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-4 text-center text-sm text-white/70">
        © {new Date().getFullYear()} KrishiHaat. All rights reserved.
      </div>
    </footer>
  );
}
