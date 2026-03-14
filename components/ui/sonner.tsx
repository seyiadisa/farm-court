"use client";
import { toast as sonnerToast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { MultiplicationSignIcon } from "@hugeicons/core-free-icons";
import { cn } from "@/lib/utils";

const ICONS = {
  success: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 1.25C5.125 1.25 1.25 5.125 1.25 10C1.25 14.875 5.125 18.75 10 18.75C14.875 18.75 18.75 14.875 18.75 10C18.75 5.125 14.875 1.25 10 1.25ZM8.75 13.75L5.375 10.375L6.5 9.375L8.75 11.625L13.75 6.75L14.875 7.75L8.75 13.75Z"
        fill="#24A148"
      />
    </svg>
  ),
  info: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 1.25C5.16751 1.25 1.25 5.16751 1.25 10C1.25 14.8325 5.16751 18.75 10 18.75C14.8325 18.75 18.75 14.8325 18.75 10C18.75 7.67936 17.8281 5.45376 16.1872 3.81282C14.5462 2.17187 12.3206 1.25 10 1.25ZM10 4.375C10.5178 4.375 10.9375 4.79473 10.9375 5.3125C10.9375 5.83027 10.5178 6.25 10 6.25C9.48223 6.25 9.0625 5.83027 9.0625 5.3125C9.0625 4.79473 9.48223 4.375 10 4.375ZM12.5 15.0748H7.5V13.6748H9.3V9.44981H8.125V8.0498H10.7063V13.6748H12.5V15.0748Z"
        fill="#773F8E"
      />
    </svg>
  ),
  warning: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 1.25C5.25 1.25 1.25 5.25 1.25 10C1.25 14.75 5.25 18.75 10 18.75C14.75 18.75 18.75 14.875 18.75 10C18.75 5.125 14.875 1.25 10 1.25ZM9.375 5H10.625V11.25H9.375V5ZM10 15.25C9.5 15.25 9 14.75 9 14.25C9 13.75 9.375 13.25 10 13.25C10.5 13.25 11 13.75 11 14.25C11 14.75 10.5 15.25 10 15.25Z"
        fill="#F1C21B"
      />
    </svg>
  ),
  error: (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 1.25C5.125 1.25 1.25 5.125 1.25 10C1.25 14.875 5.125 18.75 10 18.75C14.875 18.75 18.75 14.875 18.75 10C18.75 5.125 14.875 1.25 10 1.25ZM13.375 14.375L5.625 6.625L6.625 5.625L14.375 13.375L13.375 14.375Z"
        fill="#DA1E28"
      />
    </svg>
  ),
};

const STYLES = {
  success: "border-success bg-[#DEFBE6]",
  info: "border-primary-500 bg-[#EDF5FF]",
  error: "border-error bg-[#FFF1F1]",
  warning: "border-warning bg-[#FFF8E1]",
};

type ToastParams = {
  title: string;
  description: string;
  multiline?: boolean;
};

const toast = {
  success(params: ToastParams) {
    return sonnerToast.custom((id) => (
      <Toast
        id={id}
        title={params.title}
        description={params.description}
        icon={ICONS.success}
        styles={STYLES.success}
        multiline={params.multiline}
      />
    ));
  },
  info(params: ToastParams) {
    return sonnerToast.custom((id) => (
      <Toast
        id={id}
        title={params.title}
        description={params.description}
        icon={ICONS.info}
        styles={STYLES.info}
        multiline={params.multiline}
      />
    ));
  },
  warning(params: ToastParams) {
    return sonnerToast.custom((id) => (
      <Toast
        id={id}
        title={params.title}
        description={params.description}
        icon={ICONS.warning}
        styles={STYLES.warning}
        multiline={params.multiline}
      />
    ));
  },

  error(params: ToastParams) {
    return sonnerToast.custom((id) => (
      <Toast
        id={id}
        title={params.title}
        description={params.description}
        icon={ICONS.error}
        styles={STYLES.error}
        multiline={params.multiline}
      />
    ));
  },
};

function Toast({
  id,
  title,
  description,
  icon,
  styles,
  multiline = true,
}: {
  id: string | number;
  title: string;
  description: string;
  icon: React.ReactNode;
  styles: string;
  multiline?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex w-full gap-4 border border-l-3 px-5 py-4",
        styles,
        multiline ? "items-start" : "items-center"
      )}
    >
      <div className="mt-1">{icon}</div>
      <div
        className={cn(
          "*:text-body-3-regular flex flex-1 gap-1.5",
          multiline ? "flex-col" : "flex-row items-center"
        )}
      >
        <p className="font-semibold!">{title}</p>
        <p>{description}</p>
      </div>
      <button
        type="button"
        className="mt-1"
        onClick={() => sonnerToast.dismiss(id)}
      >
        <HugeiconsIcon
          icon={MultiplicationSignIcon}
          className="hover:text-main/80 size-5"
        />
      </button>
    </div>
  );
}

export { toast };
