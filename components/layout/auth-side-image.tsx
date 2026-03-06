import Image from 'next/image';

import image from '@/assets/images/auth-image.jpg';

export function AuthSideImage() {
  return (
    <div className="h-full w-full overflow-hidden p-8">
      <div className="relative h-full w-full">
        <Image
          src={image}
          alt="Farm Court"
          className="absolute inset-0 h-full w-full rounded-3xl object-cover"
        />
        <div
          style={{
            background:
              'linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.32) 100%)',
          }}
          className="text-base-white border-primary-200 absolute right-4 bottom-5 left-4 z-10 rounded-xl border p-6 backdrop-blur-2xl"
        >
          <p className="mb-7">
            “Yorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            libero et velit interdum, ac aliquet odio mattis. Class aptent
            taciti ad litora torqt per conubia nostra, per inceptos himenaeos.
          </p>
          <p className="text-h6-semibold mb-1">Justin Olusegun</p>
          <p>Housewife</p>
        </div>
      </div>
    </div>
  );
}
