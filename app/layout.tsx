import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "envs-cli — Encrypted Vault for Your .env Files",
  description:
    "Stop losing .env files. Encrypt, sync, and share environment variables across machines with one command. AES-256 encryption, Git sync, open source.",
  keywords:
    "env vault, dotenv sync, encrypted env files, env file manager, sync environment variables, envs cli",
  openGraph: {
    title: "envs-cli — Encrypted Vault for Your .env Files",
    description:
      "Stop losing .env files. Encrypt, sync, and share environment variables across machines with one command.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "envs-cli — Encrypted Vault for Your .env Files",
    description:
      "Stop losing .env files. Encrypt, sync, and share environment variables across machines with one command.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
