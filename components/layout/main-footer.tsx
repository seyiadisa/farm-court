import { CallIcon, Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import Socials from "./socials";

import imgMasterCard from "@/assets/images/mastercard.png";
import imgVerve from "@/assets/images/verve.png";
import imgPaypal from "@/assets/images/paypal.png";
import imgAmazonPay from "@/assets/images/amazon.png";
import Image from "next/image";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
] as const;

const accountLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Recently Viewed", href: "/recently-viewed" },
  { label: "My Wishlist", href: "/wishlist" },
  { label: "View Cart", href: "/cart" },
] as const;

const paymentMethods = [
  {
    name: "MasterCard",
    img: imgMasterCard,
  },
  {
    name: "Verve",
    img: imgVerve,
  },
  {
    name: "PayPal",
    img: imgPaypal,
  },
  {
    name: "Amazon Pay",
    img: imgAmazonPay,
  },
];

export default function MainFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <section className="bg-main text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-8 py-12 md:grid-cols-2 md:gap-12 md:px-6 lg:grid-cols-4 xl:grid-cols-5 xl:py-20 xl:pb-40">
          <div className="space-y-4">
            <h2 className="text-h5-bold text-white">Company</h2>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-grey-300 text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-h5-bold text-white">Account</h2>
            <ul className="space-y-3">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-grey-300 text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-h5-bold text-white">Get in Touch</h2>
            <div className="space-y-3">
              <a
                href="tel:+12255550118"
                className="hover:text-grey-200 flex items-center gap-2 text-white transition-colors"
              >
                <HugeiconsIcon icon={CallIcon} className="size-5" />
                (225) 555- 0118
              </a>

              <a
                href="mailto:support@company.com"
                className="hover:text-grey-200 flex items-center gap-2 text-white transition-colors"
              >
                <HugeiconsIcon icon={Mail01Icon} className="size-5" />
                support@company.com
              </a>
            </div>

            <Socials />
          </div>

          <div className="space-y-4">
            <h2 className="text-h5-bold text-white">Payment</h2>
            <ul className="space-y-3">
              {paymentMethods.map((method) => (
                <li key={method.name} className="hove-grey-200">
                  {method.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-h5-bold text-white">Download App</h2>
            <div className="space-y-4">
              <a
                href="#"
                className="text-main flex max-w-52 items-center gap-3 rounded-xl bg-white px-4 py-3 transition-opacity hover:opacity-90"
                aria-label="Download on Google Play"
              >
                <svg
                  width="25"
                  height="28"
                  viewBox="0 0 25 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_2655_45602)">
                    <path
                      d="M11.6771 13.3487L0.105469 25.6316C0.235417 26.0981 0.468937 26.5284 0.788178 26.8895C1.10742 27.2507 1.50393 27.533 1.9474 27.7151C2.39087 27.8972 2.86956 27.9741 3.34687 27.94C3.82419 27.9059 4.28749 27.7617 4.70137 27.5184L17.7216 20.0055L11.6771 13.3487Z"
                      fill="#EA4335"
                    />
                    <path
                      d="M23.3782 11.2607L17.7479 7.99335L11.4102 13.628L17.7736 19.9878L23.3611 16.7555C23.8561 16.4929 24.2707 16.098 24.56 15.6137C24.8493 15.1294 25.0022 14.5741 25.0022 14.0081C25.0022 13.442 24.8493 12.8867 24.56 12.4024C24.2707 11.9181 23.8561 11.5232 23.3611 11.2606L23.3782 11.2607Z"
                      fill="#FBBC04"
                    />
                    <path
                      d="M0.103548 2.32379C0.0336042 2.58577 -0.00121365 2.85609 3.22885e-05 3.12748V24.8277C0.000757467 25.099 0.0355419 25.3691 0.103548 25.6315L12.0718 13.6631L0.103548 2.32379Z"
                      fill="#4285F4"
                    />
                    <path
                      d="M11.7633 13.9776L17.7475 7.99346L4.74453 0.445533C4.25531 0.15525 3.69888 0.00152196 3.13193 6.06802e-06C1.725 -0.00276425 0.488086 0.943299 0.105469 2.3151L11.7633 13.9776Z"
                      fill="#34A853"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_2655_45602">
                      <rect width="25" height="28" fill="white" />
                    </clipPath>
                  </defs>
                </svg>

                <span>
                  <span className="text-caption-regular block">Get it on</span>
                  <span className="text-body-1-medium block">Google Play</span>
                </span>
              </a>

              <a
                href="#"
                className="text-main flex max-w-52 items-center gap-3 rounded-xl bg-white px-4 py-3 transition-opacity hover:opacity-90"
                aria-label="Download on App Store"
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_2655_45611)">
                    <path
                      d="M6.132 0H21.868C25.2547 0 28 2.74531 28 6.132V21.868C28 25.2547 25.2547 28 21.868 28H6.132C2.74531 28 0 25.2547 0 21.868V6.132C0 2.74531 2.74531 0 6.132 0Z"
                      fill="url(#paint0_linear_2655_45611)"
                    />
                    <path
                      d="M8.97484 20.3229L8.97747 20.3238L8.02011 21.9819C7.67066 22.5872 6.89672 22.7946 6.29144 22.4451C5.68627 22.0957 5.47878 21.3218 5.82823 20.7165L6.53348 19.495L6.60119 19.3777C6.72205 19.204 7.02031 18.9041 7.61695 18.9606C7.61695 18.9606 9.021 19.1129 9.12261 19.8427C9.12261 19.8427 9.13639 20.0827 8.97484 20.3229ZM22.553 16.0879H19.5677C19.3644 16.0743 19.2757 16.0016 19.2407 15.9594L19.2385 15.9556L16.0429 10.4206L16.0387 10.4233L15.8471 10.1485C15.533 9.66817 15.0342 10.8967 15.0342 10.8967C14.4387 12.2656 15.1188 13.8219 15.3558 14.2923L19.7944 21.9803C20.1438 22.5855 20.9177 22.793 21.5231 22.4434C22.1283 22.0939 22.3358 21.32 21.9862 20.7147L20.8764 18.7923C20.8548 18.7457 20.8174 18.6193 21.045 18.6188H22.553C23.2519 18.6188 23.8185 18.0522 23.8185 17.3533C23.8185 16.6544 23.2519 16.0879 22.553 16.0879ZM16.7546 17.8081C16.7546 17.8081 16.9139 18.6187 16.2974 18.6187H5.26156C4.56266 18.6187 3.99609 18.0521 3.99609 17.3532C3.99609 16.6543 4.56266 16.0877 5.26156 16.0877H8.09875C8.55681 16.0612 8.66531 15.7968 8.66531 15.7968L8.66794 15.7981L12.3714 9.38347L12.3703 9.38325C12.4378 9.25933 12.3815 9.14219 12.3718 9.1237L11.1487 7.00522C10.7992 6.40005 11.0066 5.626 11.6119 5.27666C12.2172 4.9272 12.9911 5.13447 13.3405 5.73975L13.9078 6.72226L14.474 5.7415C14.8235 5.13633 15.5974 4.92884 16.2027 5.27841C16.808 5.62786 17.0153 6.40169 16.6659 7.00697L11.5123 15.9331C11.4898 15.9874 11.4829 16.0727 11.6506 16.0877H14.731L14.7317 16.1178C14.7317 16.1178 16.5121 16.1455 16.7546 17.8081Z"
                      fill="white"
                    />
                  </g>
                  <defs>
                    <linearGradient
                      id="paint0_linear_2655_45611"
                      x1="1400"
                      y1="0"
                      x2="1400"
                      y2="2800"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#17C9FB" />
                      <stop offset="1" stopColor="#1A74E8" />
                    </linearGradient>
                    <clipPath id="clip0_2655_45611">
                      <rect width="28" height="28" fill="white" />
                    </clipPath>
                  </defs>
                </svg>

                <span>
                  <span className="text-caption-regular block">
                    Download on the
                  </span>
                  <span className="text-body-1-medium block">App Store</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-5 md:flex-row md:justify-between md:px-6">
          <p>All Rights Reserved &copy; Ounje Oba {year}</p>

          <ul className="flex flex-wrap items-center gap-2 md:justify-end">
            {paymentMethods.map((method) => (
              <li
                key={`badge-${method.name}`}
                className="flex h-8 w-12 items-center justify-center rounded-xs bg-[#fff]"
              >
                <Image
                  src={method.img}
                  alt={`${method.name} logo`}
                  width={32}
                  height={20}
                  className="h-auto w-auto"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </footer>
  );
}
