import { getAllPosts } from "@/lib/post.service";
import Link from "next/link";
import Image from "next/image";

export default async function HomePage() {
  const posts = await getAllPosts();

  return (
    <main className="container mx-auto min-h-screen max-w-3xl p-8">
      <h1 className="text-4xl font-bold mb-8">Posts</h1>

      <ul className="flex flex-col gap-y-6">
        {posts.map((post) => {
          const cover = (post?.fields?.coverImage as any)?.fields?.file
            ?.url as string;

          return (
            <li key={post.fields.slug as string}>
              <Link
                href={`/posts/${post.fields.slug}`}
                className="flex gap-4 items-start group"
              >
                {/* Thumbnail */}
                {cover && (
                  <div className="relative w-28 h-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
                    <Image
                      src={`https:${cover}`}
                      alt={post.fields.title as string}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex flex-col">
                  <h2 className="text-xl font-semibold group-hover:underline">
                    {post.fields.title as string}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {new Date(
                      post.fields.publishedDate as string
                    ).toLocaleDateString()}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
