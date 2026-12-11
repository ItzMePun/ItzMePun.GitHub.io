"use client";
// Sends visitors without the archive password back to the Desk OS. Hides the page only; see archive.ts.
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { ARCHIVE_KEY } from "./archive";

const unlocked = () => sessionStorage.getItem(ARCHIVE_KEY) === "1";

export default function ClassicGate({ children }: { children: ReactNode }) {
	const open = useSyncExternalStore(() => () => {}, unlocked, () => false);
	useEffect(() => {
		if (!unlocked()) window.location.replace("/");
	}, []);
	return open ? children : null;
}
