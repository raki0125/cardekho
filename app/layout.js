import "./globals.css";

export const metadata = {
  title: "CarDekho AI – Smart Car Recommendation & Search Consultant",
  description: "Struggling to buy a car? Describe your budget, lifestyle, and preferences, and let our AI consultant recommend the perfect match from our verified showroom database.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}

