import { MdBrokenImage } from "react-icons/md";
function ContentCardEmpty() {
  return (
    <div className="flex h-75 max-sm:h-56 max-md:h-60 max-lg:h-65 max-2xl:h-65 w-full flex-col items-center justify-center gap-2 bg-gray-900 px-4 text-center">
      <MdBrokenImage className="size-10 text-gray-500" />
      <p className="text-sm font-medium text-text-primary">
        Image not available
      </p>

      <p className="text-xs text-text-secondary">Failed to load poster</p>
    </div>
  );
}

export default ContentCardEmpty;
