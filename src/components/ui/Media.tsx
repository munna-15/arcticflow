import { getImage } from "@/lib/images";
import { Picture } from "./Picture";

/** Pass position + ratio + radius via className, e.g. "relative aspect-[4/3] rounded-brand". Server component. */
export function Media({
  name,
  className = "relative aspect-[4/3] rounded-brand",
  sizes,
  priority,
  imgClassName,
}: {
  name: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <Picture image={getImage(name)} sizes={sizes} priority={priority} className={imgClassName} />
    </div>
  );
}
