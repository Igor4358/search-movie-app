import './globals.css'

export const metadata = {
  title: 'Movie Search App',
  description: 'Search movies using OMDB API',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}