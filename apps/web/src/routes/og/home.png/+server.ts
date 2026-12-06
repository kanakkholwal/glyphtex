import { OgSoftFocus } from "@glyphtex/ui/og-soft-focus";
import css from "@glyphtex/ui/app.css?inline";
import { render } from "svelte/server";
import { googleFonts } from "takumi-js/helpers";
import { ImageResponse } from "takumi-js/response";
import appHtml from "../../../app.html?raw";
import { OG_HEIGHT, OG_WIDTH } from "$lib/seo/og";
import type { RequestHandler } from "./$types";

// Prerendered at build time so the Worker never runs the renderer (DESIGN.md, Social cards).
export const prerender = true;

const path = appHtml.match(/d="(M149[^"]+)"/)?.[1];
if (!path) throw new Error("og: G mark path not found in src/app.html");
const logo = `data:image/svg+xml;utf8,${encodeURIComponent(
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="#0d0d0e"/><svg x="24" y="20" width="48" height="56" viewBox="0 0 312 360"><path fill="#ffffff" d="${path}"/></svg></svg>`
)}`;

const fonts = googleFonts({ families: [{ name: "Geist", weight: [400, 600] }] });

export const GET: RequestHandler = async () => {
	const { head, body } = render(OgSoftFocus, {
		props: { name: "GlyphTeX", tagline: "Write LaTeX on your machine.", logo }
	});
	return new ImageResponse(head + body, {
		width: OG_WIDTH,
		height: OG_HEIGHT,
		css,
		fonts: await fonts
	});
};
