import sanitizeHtml from "sanitize-html";

const LINK_PROTOCOLS = ["http:", "https:", "mailto:"];

// The tags the rich text editor in cv-backend can produce.
export function cleanHtml(html: string | null) {
	return sanitizeHtml(html ?? "", {
		allowedTags: ["p", "br", "strong", "b", "em", "i", "u", "s", "sub", "sup", "a"],
		allowedAttributes: { a: ["href", "target", "rel"] },
		allowedSchemes: ["http", "https", "mailto"],
		allowProtocolRelative: false,
	});
}

export function safeUrl(url: string | null) {
	return url && URL.canParse(url) && LINK_PROTOCOLS.includes(new URL(url).protocol) ? url : undefined;
}
