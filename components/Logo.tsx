import Link from "next/link";
import Image from "next/image";

export const Logo = () => {
  return (
    <Link href="/" className="mr-6 flex items-center space-x-2">
      <Image src="/logo/logo.png" alt="Logo" width={80} height={80} />
    </Link>
  );
};
