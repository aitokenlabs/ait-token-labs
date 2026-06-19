import { createMetadata } from "@/lib/metadata";
import { ContactPageClient } from "./contact-client";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact AIT Token Labs — email, Telegram, X (Twitter), and GitHub. Partnerships, support, and media inquiries welcome.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
