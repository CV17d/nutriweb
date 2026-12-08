import Image, { type ImageProps } from 'next/image';

/**
 * Solo se optimizan las imágenes de Supabase Storage (permitidas en next.config.ts)
 * y las locales. Cualquier otra URL externa se muestra tal cual para no romper el render.
 */
function canOptimize(src: string): boolean {
  if (src.startsWith('/')) return true;
  try {
    const url = new URL(src);
    return (
      url.protocol === 'https:' &&
      url.hostname.endsWith('.supabase.co') &&
      url.pathname.startsWith('/storage/v1/object/public/')
    );
  } catch {
    return false;
  }
}

type RemoteImageProps = Omit<ImageProps, 'src'> & { src: string };

export default function RemoteImage({ src, alt, unoptimized, ...props }: RemoteImageProps) {
  return <Image src={src} alt={alt} unoptimized={unoptimized ?? !canOptimize(src)} {...props} />;
}
