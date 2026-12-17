import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Love Ski Gudauri" };

// This page has no locale to read, so it speaks them all.
const HOME = [
  ["en", "Back to the main page"],
  ["ka", "მთავარ გვერდზე დაბრუნება"],
  ["ru", "Вернуться на главную"],
  ["he", "חזרה לעמוד הראשי"],
];

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="lost">
          <h1>This run is closed.</h1>
          <p>We could not find the page you asked for.</p>
          <ul>
            {HOME.map(([lang, label]) => (
              <li key={lang}>
                <a className="link" href={`/${lang}`} lang={lang}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
