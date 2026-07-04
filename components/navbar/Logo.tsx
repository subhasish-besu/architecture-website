import Link from "next/link";
import { SITE } from "@/constants/site";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-2xl font-bold text-gray-900"
    >
      {SITE.companyName}
    </Link>
  );
}