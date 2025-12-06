import Image from "next/image";

type PageTitleProps = {
  children: React.ReactNode;
  className?: string;
  imgSrc: string;
  imgAlt: string;
};

export default function PageTitle({
  children,
  className,
  imgSrc,
  imgAlt,
}: PageTitleProps) {
  const isSvg = imgSrc?.endsWith('.svg');
  
  return (
    <div className="max-w-[95rem] w-full mx-auto">
      <h1 className={className}>{children}</h1>
      {imgSrc && (
        isSvg ? (
        <img
            src={imgSrc}
            alt={imgAlt}
            className="py-6 md:py-12 h-full w-full object-contain"
          />
        ) : (
          <Image
          src={imgSrc}
          alt={imgAlt}
          className="py-6 md:py-12 h-full w-full"
            width={1520}
            height={200}
            sizes="100vw"
            priority
        />
        )
      )}
    </div>
  );
}
