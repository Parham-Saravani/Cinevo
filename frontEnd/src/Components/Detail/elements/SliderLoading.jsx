import { Swiper, SwiperSlide } from "swiper/react";
import LoadingCard from "../../Loader/LoadingCard";

function SimilarContentLoading() {
  return (
    <Swiper slidesPerView={"auto"} spaceBetween={13}>
      {Array.from({ length: 10 }).map((item) => {
        return (
          <SwiperSlide
            key={item}
            className="col-span-1 w-53! max-xl:h-70! max-xl:w-50! max-md:h-50! max-md:w-38! max-sm:w-20! h-75! max-sm:h-48!"
          >
            <LoadingCard />
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}

export default SimilarContentLoading;
