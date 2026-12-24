import { Gloock, Hanken_Grotesk } from "next/font/google";

const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const fontClasses = `${display.variable} ${body.variable}`;
