import Image from "next/image";
import NewsletterSignUp from "./NewsletterSignUp";
import PopularArticles from "./PopularArticles";
import { Button } from "./ui/button";
import magazineCover from "@/public/images/homepage/magazine-cover.jpg";

export default function Sidebar() {
  return (
    <aside>
      <h3 className="uppercase font-semibold mb-2">Print magazine</h3>
      <p className="text-5xl font-semibold">03/2022</p>
      <div className="w-full pt-8 pb-4 rounded-[10px] overflow-hidden">
      <Image
          className="w-full h-auto rounded-[10px]"
        src={magazineCover}
        alt="A rust-colored magazine cover, showing a sculpture of a man, the words ' MAGAZINE' on the top left and '03/2022' on the bottom right, a gold badge just above with 'EXCLUSIVE JAKOB GRONBERG INTERVIEW' printed on it, and an arrow pointing in the bottom right corner"
          width={320}
          height={400}
          sizes="(max-width: 1024px) 100vw, 320px"
          loading="lazy"
      />
      </div>
      <Button className="w-full rounded-[20px]">Order</Button>
      <PopularArticles />
      <div className="bg-[#f8f8f8] p-[1.88rem] mt-16">
        <h3 className="uppercase font-semibold mb-2">Newsletter</h3>
        <p className="heading3-title mb-4">Design News to your Inbox</p>
        <NewsletterSignUp />
      </div>
    </aside>
  );
}
