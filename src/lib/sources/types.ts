import type { ComponentType } from "react";

export type Category = {
	description: string;
	id: number;
	name: string;
	slug: string;
};

export type Post<TContent> = {
	categorySlug: string;
	content: TContent;
	excerpt: string;
	posted: string;
	slug: string;
	source: Source<TContent>;
	title: string;
};

export type Source<TContent> = {
	Component: ComponentType<{ content: TContent }>;
	getCategories: () => Category[] | Promise<Category[]>;
	getPosts: () => Promise<Post<TContent>[]>;
};
