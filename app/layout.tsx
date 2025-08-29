import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
export const metadata = { title:'INTRESMART GROUP — Designing the Future. Engineering the Impact.', description:'Full-cycle partner for Fintech, Automotive & Defense.' }
export default function RootLayout({children}:{children:React.ReactNode}){return(<html lang='en'><body className='min-h-screen bg-navy text-slate-100 selection:bg-teal-300/30 selection:text-white'><Navbar/><main>{children}</main><Footer/></body></html>)}
