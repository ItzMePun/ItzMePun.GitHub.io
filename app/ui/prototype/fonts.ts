// PROTOTYPE fonts: one family per variant so each direction can be judged on its own type.
import { Newsreader, Inter_Tight, IBM_Plex_Mono, VT323, Source_Serif_4 } from "next/font/google";

export const studioSans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"] });
// Not Fraunces: Google serves it from fonts.gstatic.com/l/font?kit= URLs, which `next dev` (Turbopack) cannot load.
export const gardenSerif = Newsreader({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"] });
export const gardenBody = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"] });
export const deskPixel = VT323({ subsets: ["latin"], weight: ["400"] });
export const plainMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "600"] });
