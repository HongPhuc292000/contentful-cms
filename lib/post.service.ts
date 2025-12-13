import { contentfulClient } from "./contentful";

export async function getAllPosts() {
  const res = await contentfulClient.getEntries({
    content_type: "blogPost",
    order: ["-fields.publishedDate"],
  });

  return res.items;
}

export async function getPostBySlug(slug: string) {
  const res = await contentfulClient.getEntries({
    content_type: "blogPost",
    "fields.slug": slug,
    limit: 1,
  });

  return res.items[0];
}
