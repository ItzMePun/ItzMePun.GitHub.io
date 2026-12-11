// The classic site sits behind a password. GitHub Pages is static, so this only hides it: anyone who reads the
// page's JavaScript or knows the URL can still get in. Never use it to protect anything private.
// To change the password: node -e "console.log(require('crypto').createHash('sha256').update('NEW').digest('hex'))"
export const ARCHIVE_HASH = "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8";
export const ARCHIVE_KEY = "classic-unlocked";
export const ARCHIVE_URL = "/classic/";

export async function sha256(text: string): Promise<string> {
	const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
	return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
