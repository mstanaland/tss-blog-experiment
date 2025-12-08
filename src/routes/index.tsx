import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { useLoaded } from "@/utils";

export const Route = createFileRoute("/")({ component: App });

function App() {
  const ref = useLoaded();

  return (
    <main ref={ref} className="mx-auto max-w-2xl p-4">
      {/* <img
        src="https://thatmichael.com/wp-content/uploads/2017/01/L1000112-Edit-tm.jpg"
        className="aspect-video object-cover w-full bg-zinc-200 rounded-lg mb-8"
      /> */}
      <h1 className="mb-8 text-4xl font-bold text-zinc-800">
        👋 Hey, I’m Michael
      </h1>
      <p className="text-md leading-relaxed">
        Frontend/design engineer working to make{" "}
        <a
          href="https://www.recreation.gov"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-900 underline underline-offset-2"
        >
          recreation.gov
        </a>{" "}
        a little better each day. Big fan of coffee, my pup Edie, gaming, and my
        little hometown of Newburyport. Blah blah blah maybe someday I'll write
        more about that. Until then, here are some of my latest posts. If you're
        interested in what I've been working on,
      </p>

      <h2 className="mt-10 mb-3 border-b border-slate-300 pb-2 text-lg font-semibold text-zinc-800">
        Latest Posts
      </h2>

      <div className="mb-6 flex flex-col space-y-4">
        <Reveal revealOrder={1} className="col-span-2 row-span-2">
          <a href="/posts/glass-pill" className="grid grid-flow-col gap-x-4">
            <video
              src="/content/sea-glass.mp4"
              poster="/content/sea-glass-thumb.jpg"
              className="aspect-3/2 w-56 rounded-lg object-cover"
              loop={true}
              autoPlay={true}
              muted={true}
            />
            {/* <img
              src="/content/liquagel-thumb.jpg"
              alt="Michael"
              className="rounded-lg object-cover w-56 aspect-3/2"
            /> */}
            <div>
              <div className="text-md font-medium">
                Title goes here and stuff and junk
              </div>
              <div className="text-zinc-500">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, quos.
              </div>
            </div>
          </a>
        </Reveal>

        <Reveal revealOrder={2} className="col-span-2 row-span-2">
          <a href="#" className="grid grid-flow-col gap-x-4">
            <img
              src="/content/liquagel-thumb.jpg"
              alt="Michael"
              className="aspect-3/2 w-56 rounded-lg object-cover"
            />
            <div>
              <div className="text-md font-medium">
                Title goes here and stuff and junk
              </div>
              <div className="text-zinc-500">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, quos.
              </div>
            </div>
          </a>
        </Reveal>

        <Reveal revealOrder={3} className="col-span-2 row-span-2">
          <a href="#" className="grid grid-flow-col gap-x-4">
            <img
              src="/content/liquagel-thumb.jpg"
              alt="Michael"
              className="aspect-3/2 w-56 rounded-lg object-cover"
            />
            <div>
              <div className="text-md font-medium">
                Title goes here and stuff and junk
              </div>
              <div className="text-zinc-500">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, quos.
              </div>
            </div>
          </a>
        </Reveal>
      </div>
    </main>
  );
}

// <h2 className="text-zinc-800 text-lg font-semibold mt-10 mb-3 border-b border-slate-300 pb-2 reveal-slide-up">
//         Latest Posts
//       </h2>

//       <div className="grid grid-cols-3 gap-3">
//         <Reveal revealOrder={0} className="row-span-2 col-span-2">
//           <img
//             src="/content/liquagel-thumb.jpg"
//             alt="Michael"
//             className="rounded-lg object-cover w-full h-full"
//           />
//           {/* <h2 className="text-sm font-medium my-3">
//             Title goes here and stuff and junk
//           </h2> */}
//         </Reveal>

//         <Reveal revealOrder={1}>
//           <img
//             src="/content/square.webp"
//             alt="Michael"
//             className="rounded-lg object-cover w-full h-full"
//           />
//           {/* <h2 className="text-sm font-medium my-3">
//             Title goes here and stuff and junk
//           </h2> */}
//         </Reveal>

//         <Reveal revealOrder={2}>
//           <img
//             src="/content/square.webp"
//             alt="Michael"
//             className="rounded-lg object-cover w-full h-full"
//           />
//           {/* <h2 className="text-sm font-medium my-3">
//             Title goes here and stuff and junk
//           </h2> */}
//         </Reveal>

//         <Reveal revealOrder={6}>
//           <img
//             src="/content/square.webp"
//             alt="Michael"
//             className="rounded-lg object-cover  w-full h-full"
//           />
//           {/* <h2 className="text-sm font-medium my-3">
//             Title goes here and stuff and junk
//           </h2> */}
//         </Reveal>

//         <Reveal revealOrder={5}>
//           <img
//             src="/content/square.webp"
//             alt="Michael"
//             className="rounded-lg object-cover w-full h-full"
//           />
//           {/* <h2 className="text-sm font-medium my-3">
//             Title goes here and stuff and junk
//           </h2> */}
//         </Reveal>

//         <Reveal revealOrder={4}>
//           <img
//             src="/content/square.webp"
//             alt="Michael"
//             className="rounded-lg object-cover w-full h-full"
//           />
//           {/* <h2 className="text-sm font-medium my-3">
//             Title goes here and stuff and junk
//           </h2> */}
//         </Reveal>
//       </div>
