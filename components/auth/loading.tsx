import Image from "next/image";

export const Loading = () => {
  return (
    <div className="min-h-dvh w-full flex flex-col justify-center items-center">
      <Image
        src="/logo.svg"
        alt="Logo"
        width={120}
        height={120}
        className="animate-pulse duration-700"
        loading="eager"
      />
    </div>
  );
};
