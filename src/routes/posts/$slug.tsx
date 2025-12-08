import { createFileRoute, redirect } from "@tanstack/react-router";

import { allPosts } from "content-collections";

import { Mdx } from "@/components/mdx-components";
import { useLoaded, formatDate } from "@/utils";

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
      <h1 className="mb-8 text-5xl font-bold">{post.title}</h1>
      <div className="mb-6 text-xs tracking-wider text-zinc-500 uppercase">
        <span className="font-semibold">{post.category}</span>
        <span className="text-zinc-400"> / {formatDate(post.postDate)}</span>
      </div>
      <Mdx code={post.mdx} />
    </main>
  );
}
