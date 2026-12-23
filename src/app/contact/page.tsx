import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact — Tariq Jameel | Peshawar, Pakistan",
  description:
    "Contact Tariq Jameel — jameeltariq014@gmail.com, GitHub, LinkedIn. Based in Peshawar, Khyber Pakhtunkhwa, Pakistan. Available for freelance and engineering roles.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact />;
}
