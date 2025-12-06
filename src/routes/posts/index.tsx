import { createFileRoute, Link } from "@tanstack/react-router";
import { allPosts } from "content-collections";

export const Route = createFileRoute("/posts/")({
  component: RouteComponent,
});

function RouteComponent() {
  const sortedPosts = [...allPosts].sort(
    (a, b) => b.postDate.getTime() - a.postDate.getTime(),
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-5 text-2xl font-bold">These are some posts</div>

      {sortedPosts.map((post, index) => (
        <div key={index} className="mb-5">
          <Link
            to="/posts/$slug"
            params={{ slug: post.slug }}
            className="flex items-center gap-2"
          >
            {post.thumbnail ? (
              <img
                width={100}
                height={100}
                src={post.thumbnail}
                alt={post.title}
              />
            ) : null}
            <div>
              <h2 className="font-semibold">{post.title}</h2>
              <p>{post.summary}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
