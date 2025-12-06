import Link from "next/link";
import { getPodcasts } from "@/app/functions/getPodcasts";
import Image from "next/image";

export default async function PodcastsList() {
  const data = await getPodcasts();

  return (
    <div className="flex flex-col max-w-[95rem] w-full mx-auto py-8">
      {data.map((podcasts, index) => (
        <div key={podcasts.id}>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] justify-between md:items-center gap-4 md:gap-8 lg:gap-12">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 md:gap-12 lg:gap-16">
              <Image
                className="w-full sm:w-[15rem] h-auto sm:h-[15rem] object-cover rounded-[20px]"
                src={podcasts.img}
                alt={podcasts.imgAlt}
                width={240}
                height={240}
                sizes="(max-width: 640px) 100vw, 240px"
                loading="lazy"
              />
              <h2 className="heading3-title">{podcasts.title}</h2>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row justify-around sm:justify-around md:justify-start lg:justify-center md:items-start lg:items-center gap-2 sm:gap-3 md:gap-2 lg:gap-3">
              <p className="text-sm sm:text-base">{podcasts.date}</p>
              <p className="text-sm sm:text-base">{podcasts.duration}</p>
              <Link className="flex gap-2 items-center" href={`podcasts/${podcasts.slug}`}>
                <span className="uppercase font-semibold text-sm sm:text-base">Listen</span>
                <img
                  src="/icons/ri_arrow-right-line.svg"
                  alt="An arrow pointing right"
                  className="w-4 h-4 sm:w-5 sm:h-5"
                />
              </Link>
            </div>
          </div>
          {index < data.length - 1 && (
            <div className="border border-black my-6 md:my-8" />
          )}
        </div>
      ))}
    </div>
  );
}
