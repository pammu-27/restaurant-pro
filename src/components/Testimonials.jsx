import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Testimonials() {
  return (

    <section className="py-20 bg-gray-100">

      <h2 className="text-5xl text-center font-bold mb-10">
        Customer Reviews
      </h2>

      <div className="max-w-4xl mx-auto">

        <Swiper spaceBetween={30} slidesPerView={1}>

          <SwiperSlide>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              ⭐⭐⭐⭐⭐
              <p className="mt-4">
                Amazing food and excellent service.
              </p>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              ⭐⭐⭐⭐⭐
              <p className="mt-4">
                Best restaurant experience ever.
              </p>
            </div>
          </SwiperSlide>

        </Swiper>

      </div>

    </section>
  );
}