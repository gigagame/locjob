import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOCJOB — Offres d'emploi au Maroc",
  description: "Trouvez les opportunités professionnelles au Maroc avec LOCJOB.",
  applicationName: "LOCJOB"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
