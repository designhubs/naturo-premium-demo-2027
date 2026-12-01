import './globals.css';import type {Metadata} from 'next';import {Header,Footer} from '@/components/Store';
export const metadata:Metadata={title:'DEV-SKF | Back to SKFIT',description:'Dev-SKFIT'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="bn"><body><Header/>{children}<Footer/></body></html>}
