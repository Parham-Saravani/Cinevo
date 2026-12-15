import { Swiper, SwiperSlide } from "swiper/react";
import Card from "../Card/Card";
function Slider({ data }) {
  return (
    <Swiper grabCursor={true} slidesPerView={"auto"} spaceBetween={13}>
      {data.map((item) => {
        return (
          <SwiperSlide
            key={item.id}
            className="group rounded-xl overflow-hidden h-75! max-xl:h-70! max-lg:h-65! max-md:h-50! max-sm:h-45! w-53! max-xl:w-50! max-md:w-38! max-sm:w-32!"
          >
            <Card {...item} />;
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}

export default Slider;
