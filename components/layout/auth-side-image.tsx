interface AuthSideImageProps {
  src?: string;
  alt?: string;
  overlayClassName?: string;
}

export function AuthSideImage({
  src = '/auth-side.jpg',
  alt = 'Farm Court',
  overlayClassName,
}: AuthSideImageProps) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {overlayClassName && (
        <div className={`absolute inset-0 ${overlayClassName}`} />
      )}
    </div>
  );
}
