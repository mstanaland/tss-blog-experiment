import { createFileRoute, redirect } from "@tanstack/react-router";
import { useMDXComponent } from "@content-collections/mdx/react";

import { allPosts } from "content-collections";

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

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
      <MDXContent content={post.mdx} />
    </div>
  );
}

function MDXContent({ content }: { content: string }) {
  const Component = useMDXComponent(content);
  return (
    <div>
      <Component />
    </div>
  );
}
