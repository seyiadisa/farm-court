import MainHeader from "@/components/layout/main-header";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/compact-logo.png";

export default function CompactNavLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MainHeader showSpecialOffers={true} showWishlist={true}>
        <Link href="/" className="shrink-0">
          <Image
            src={logo}
            alt="Farm Court logo"
            width={44}
            height={48}
            priority
          />
        </Link>
      </MainHeader>
      {children}
    </>
  );
}
