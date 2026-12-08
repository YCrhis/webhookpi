import type { Metadata } from "next";
import RegisterPage from "./RegisterForm";

export const metadata: Metadata = {
  title: "Create an Account",
  description:
    "Create your Webhook Inspector account and start receiving, testing, and debugging webhook requests with ease.",

  robots: {
    index: false,
    follow: false,
  },

  openGraph: {
    title: "Create Your Webhook Inspector Account",
    description:
      "Join Webhook Inspector and simplify your webhook testing and debugging workflow.",
    type: "website",
  },
};

export default function LoginPage() {
  return <RegisterPage />;
}