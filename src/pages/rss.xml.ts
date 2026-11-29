import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { articlePath, sortArticlesByDate } from "../utils/articles";

export const GET: APIRoute = async (context) => {
	if (!context.site) {
		throw new Error("Set SITE_URL in astro.config.mjs to generate the RSS feed.");
	}

	const articles = sortArticlesByDate(
		await getCollection("articles", ({ data }) => !data.draft),
	);

	return rss({
		title: "CETAKIN — Artikel & Panduan",
		description:
			"Panduan dan wawasan tentang sablon, percetakan, bahan, dan persiapan cetak.",
		site: context.site,
		customData: "<language>id-ID</language>",
		items: articles.map((article) => ({
			title: article.data.title,
			description: article.data.description,
			pubDate: article.data.publishDate,
			link: articlePath(article.id),
			categories: [article.data.category, ...article.data.tags],
		})),
	});
};
