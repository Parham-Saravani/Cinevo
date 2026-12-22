import { useNavigate } from "react-router";
import Button from "./Button";
import { FaArrowLeft } from "react-icons/fa";

const createTitleFromSlug = (title) => {
  const generatedTitle = title
    .split("-")
    .map((item) => item[0].toUpperCase() + item.slice(1))
    .join(" ");
  return generatedTitle;
};

function OverlayHeader({ slug }) {
  const navigate = useNavigate();
  return (
    <header className="w-full flex items-center">
      <Button onSmash={() => navigate(-1)} Icon={FaArrowLeft} />
      <h2 className="text-text-primary ml-7 max-xl:text-3xl max-md:text-2xl max-sm:text-2xl font-bold text-[33px]">
        {createTitleFromSlug(slug)}
      </h2>
    </header>
  );
}

export default OverlayHeader;
