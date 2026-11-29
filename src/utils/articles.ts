import type { CollectionEntry } from "astro:content";

export type ArticleEntry = CollectionEntry<"articles">;

export function sortArticlesByDate(articles: ArticleEntry[]): ArticleEntry[] {
	return [...articles].sort((a, b) => {
		const dateDifference =
			b.data.publishDate.valueOf() - a.data.publishDate.valueOf();
		if (dateDifference !== 0) return dateDifference;
		return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
	});
}

export function categorySlug(category: string): string {
	return category
		.normalize("NFKD")
		.toLowerCase()
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "");
}

export function articlePath(id: string): string {
	return `/artikel/${id}/`;
}

export function categoryPath(category: string): string {
	return `/kategori/${categorySlug(category)}/`;
}
