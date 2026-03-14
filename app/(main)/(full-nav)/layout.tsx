import MainHeader from "@/components/layout/main-header";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/logo.png";

export default function FullNavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MainHeader showWishlist={false} showSpecialOffers={false}>
        <Link href="/" className="shrink-0">
          <Image
            src={logo}
            alt="Farm Court logo"
            width={200}
            height={24}
            priority
          />
        </Link>
      </MainHeader>
      {children}
    </>
  );
}
