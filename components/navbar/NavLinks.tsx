import Link from "next/link";
import { NAV_ITEMS } from "@/constants/navigation";

export default function NavLinks() {
  return (
    <ul className="hidden md:flex items-center gap-8">
      {NAV_ITEMS.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="text-gray-700 transition hover:text-blue-600"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}