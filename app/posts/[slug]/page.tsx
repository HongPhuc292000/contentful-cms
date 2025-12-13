import { getPostBySlug } from "@/lib/post.service";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { Document } from "@contentful/rich-text-types";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostDetail({ params }: any) {
  const post = await getPostBySlug(params.slug);
  const postImageUrl = (post?.fields?.coverImage as any)?.fields?.file
    ?.url as string;

  if (!post) return notFound();

  return (
    <main className="container mx-auto min-h-screen max-w-3xl p-8 flex flex-col gap-4">
      <Link href="/" className="hover:underline">
        ← Back to posts
      </Link>
      {postImageUrl && (
        <Image
          src={`https:${postImageUrl}`}
          alt={postImageUrl}
          className="aspect-video rounded-xl"
          width={550}
          height={310}
          priority
        />
      )}

      <h1 className="text-4xl font-bold mb-8">{post.fields.title as string}</h1>
      <div className="prose">
        <p>
          Published:{" "}
          {new Date(post.fields.publishedDate as string).toLocaleDateString()}
        </p>
        {documentToReactComponents(post.fields.content as Document)}
      </div>
    </main>
  );
}
