import type { Metadata, Viewport } from "next";
import "../design-system/css/tokens.css";
import "../design-system/css/components.css";
import "./app.css";
import { BookingProvider } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Ripple Swim Club — swim classes for kids",
  description: "Pick a season, a time and a group, then pay. No phone calls needed.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d4f7a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <BookingProvider>
          <div className="app">{children}</div>
        </BookingProvider>
      </body>
    </html>
  );
}
