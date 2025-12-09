import { createFileRoute, redirect } from "@tanstack/react-router";

import { allPosts } from "content-collections";

import { Mdx } from "@/components/mdx-components";
import { useLoaded, formatDate } from "@/lib/utils";
import { GlassPill } from "@/content/sea-glass/GlassPill";

export const Route = createFileRoute("/posts/$slug")({
  beforeLoad: () => ({
    allPosts,
  }),
  loader: async ({ params, context: { allPosts } }) => {
    const slug = params.slug;
    const post = allPosts.find((post) => post.slug === slug);
    if (!post) {
      throw redirect({
        to: "/posts",
      });
    }

    return { post };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { post } = Route.useLoaderData();
  // const ref = useLoaded();

  return (
    <main className="mx-auto max-w-2xl p-4">
      <article>
        <header className="flex flex-col">
          <h1 className="mt-3 text-4xl font-bold text-zinc-800">
            {post.title}
          </h1>
          <time
            dateTime="2022-09-05"
            className="order-first flex items-center text-zinc-400"
          >
            <span className="h-4 w-0.5 rounded-full bg-zinc-200"></span>
            <span className="ml-3">{formatDate(post.postDate)}</span>
          </time>
        </header>

        <div className="prose prose-zinc mt-10">
          <Mdx code={post.mdx} />
        </div>
      </article>
    </main>
  );
}
