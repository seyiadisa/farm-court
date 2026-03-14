import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordSuccessPage() {
  return (
    <div className="flex flex-col items-center py-4">
      <div>
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_183_11016)">
            <g clipPath="url(#clip1_183_11016)">
              <mask
                id="mask0_183_11016"
                style={{ maskType: "luminance" }}
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="200"
                height="200"
              >
                <path d="M200 0H0V200H200V0Z" fill="white" />
              </mask>
              <g mask="url(#mask0_183_11016)">
                <path
                  d="M121.153 92.1791V87.8501C121.153 87.8501 121.153 65.8337 100 65.8337C78.847 65.8337 78.847 87.8501 78.847 87.8501L78.6943 102.179"
                  stroke="#B9B9BC"
                  strokeWidth="8"
                  strokeMiterlimit="10"
                />
                <mask
                  id="mask1_183_11016"
                  style={{ maskType: "alpha" }}
                  maskUnits="userSpaceOnUse"
                  x="60"
                  y="87"
                  width="82"
                  height="74"
                >
                  <path
                    d="M141.667 87.3335V160.333H60V87.3335H141.667Z"
                    fill="#7FAF42"
                  />
                </mask>
                <g mask="url(#mask1_183_11016)">
                  <path
                    d="M73.5592 89.2078C73.5592 89.2078 71.1309 89.4414 71.1309 92.2838V108.418C71.1309 108.418 71.1309 113.346 71.9409 117.264C73.4859 124.737 80.5002 139.536 100 139.5V89.2078H73.5592Z"
                    fill="#8DBE41"
                  />
                  <path
                    d="M126.441 89.2078C126.441 89.2078 128.869 89.4414 128.869 92.2838V108.418C128.869 108.418 128.869 113.346 128.059 117.264C126.514 124.737 120.083 139.536 100 139.5V89.2078H126.441Z"
                    fill="#7FAF42"
                  />
                </g>
                <path
                  d="M87.0498 108.669L97.6258 118.454L116.188 101.043"
                  stroke="#FEFEFE"
                  strokeWidth="6"
                  strokeMiterlimit="10"
                />
              </g>
            </g>
          </g>
          <defs>
            <clipPath id="clip0_183_11016">
              <rect width="200" height="200" fill="white" />
            </clipPath>
            <clipPath id="clip1_183_11016">
              <rect width="200" height="200" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </div>
      <h1 className="text-h6-bold text-center">Success</h1>
      <p className="pt-2 pb-8">You have successfully reset your password.</p>
      <Button asChild>
        <Link href="/">Go to homepage</Link>
      </Button>
    </div>
  );
}
