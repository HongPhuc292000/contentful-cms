import { createClient } from "contentful";

export const contentfulClient = createClient({
  space: process.env.SPACE_CONTENTFUL || "",
  accessToken: process.env.SPACE_CONTENTFUL_ACCESS_TOKEN || "",
});
