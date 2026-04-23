import type { Metadata } from "next";
import { SpartanFullPageNav } from "@/components/SpartanFullPageNav";

export const metadata: Metadata = {
  title: {
    default: "Spartan - Home One",
    template: "%s | Spartan",
  },
  description:
    "Join The Spartan Fitness — personalized training, equipment, and community.",
  icons: {
    icon: "/images/favicon.png",
  },
};

/** Same order as the original HTML; AOS must run before custom.js (which calls AOS.init). */
const SPARTAN_SCRIPT_SRCS = [
  "/js/jquery-3.6.2.min.js",
  "/js/popper.min.js",
  "/js/bootstrap.min.js",
  "/js/owl.carousel.min.js",
  "/js/aos.min.js",
  "/js/custom.js",
] as const;

const SPARTAN_LOADER = `(function(){
var s=${JSON.stringify([...SPARTAN_SCRIPT_SRCS])};
function L(i){
  if(i>=s.length)return;
  var e=document.createElement("script");
  e.src=s[i];
  e.async=false;
  e.onload=function(){L(i+1)};
  e.onerror=function(){L(i+1)};
  document.body.appendChild(e);
}
L(0);
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SpartanFullPageNav />
        {children}
        <script dangerouslySetInnerHTML={{ __html: SPARTAN_LOADER }} />
      </body>
    </html>
  );
}
