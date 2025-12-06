import PageTitle from "@/components/PageTitle";
import Link from "next/link";

import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata({
  title: "Page not found",
  description: "The page you're looking for does not exist.",
  url: "/404",
  imageAlt: "Page not found",
  noindex: true,
});

export default function NotFound() {
  return (
    <main className="flex flex-col min-h-screen max-w-[95rem] w-full mx-auto px-4 lg:pt-0 sm:pt-4 xs:pt-2 lg:pb-4 md:pb-4 sm:pb-2 xs:pb-2">
      <div>
        <PageTitle
          className="sr-only"
          imgSrc="/images/titles/NotFound.svg"
          imgAlt="The words 'Not Found' in bold uppercase lettering"
        >
          Not Found
        </PageTitle>
        <h2>
          The page you&apos;re looking for does not exist. Click{" "}
          <Link className="font-semibold" href="/">
            here to return home
          </Link>
        </h2>
      </div>
    </main>
  );
}
