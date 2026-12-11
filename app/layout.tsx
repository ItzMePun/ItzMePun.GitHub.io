import type { Metadata } from "next";
import NavBar from "@/app/ui/nav/navbar";
import ClassicOnly from "@/app/ui/nav/classic-only";
import "./globals.css";

import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: "Pun Phanasomburna",
		template: "%s | Pun Phanasomburna",
	},
	description: "Portfolio of Pun Phanasomburna, Electronic and Computer Engineering student at the University of Nottingham: projects, experience and contact.",
	openGraph: {
		type: "website",
		siteName: "Pun Phanasomburna",
		url: SITE_URL,
	},
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* Apply a saved Desk OS theme before first paint, so dark mode doesn't flash light. */}
				<script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('desk-theme');if(t==='light'||t==='dark')document.documentElement.dataset.deskTheme=t}catch(e){}" }} />
			</head>
			<body
				className={`antialiased`}
			>
				<ClassicOnly><NavBar /></ClassicOnly>
				{children}
			</body>
		</html>
	);
}
