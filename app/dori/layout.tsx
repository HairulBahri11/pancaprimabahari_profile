import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

export default function DoriLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${jakarta.variable} dori-lp`}>{children}</div>;
}
