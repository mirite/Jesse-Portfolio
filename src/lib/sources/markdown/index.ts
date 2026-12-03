import type { Root } from "mdast";

import type { Source } from "../types";
import MdPost from "./MDPost";
import { getLocalPosts } from "./posts";

const source: Source<Root> = {
	Component: MdPost,
	getCategories: () => {
		return [];
	},
	async getPosts() {
		return (await getLocalPosts()).map((p) => ({ ...p, source: this }));
	},
};

export default source;
