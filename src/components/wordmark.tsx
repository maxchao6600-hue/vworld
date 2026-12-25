import Image from "next/image";

export function Wordmark() {
  return (
    <Image
      src="/images/logo-full.png"
      alt="VWORLD"
      width={231}
      height={42}
      loading="eager"
      unoptimized
      className="-ml-4 h-auto w-[136px] sm:-ml-5 sm:w-[174px]"
    />
  );
}
