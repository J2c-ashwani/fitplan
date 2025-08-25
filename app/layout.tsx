
import './globals.css'
export const metadata = { title: 'FitPlan India', description: 'Personalized Weight Loss Plans for Every Condition', alternates: { canonical: 'https://fitplanindia.com' } }
export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  )
}
