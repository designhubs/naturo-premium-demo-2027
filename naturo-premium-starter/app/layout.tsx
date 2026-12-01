import './globals.css';import type {Metadata} from 'next';import {Header,Footer} from '@/components/Store';
export const metadata:Metadata={title:'Naturo | Back to Nature',description:'Premium natural products storefront demo'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="bn"><body><Header/>{children}<Footer/></body></html>}
