import { useState } from "react";
import Header from "../Header/Header";
import { FaPlay } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import { LuImageOff } from "react-icons/lu";
import { useNavigate } from "react-router";

function Hero({
  loading,
  title,
  banner,
  slug,
  type,
  poster,
  bannerDescription,
}) {
  const [bannerLoading, setBannerLoading] = useState(true);
  const [posterLoading, setPosterLoading] = useState(true);
  const [posterError, setPosterError] = useState(false);
  const navigate = useNavigate();
  return (
    <header className="animate-fadeIn">
      <section className="absolute z-10 left-0 right-0">
        <Header />
      </section>

      <section
        className="relative h-220 max-xl:h-160 max-lg:h-140 max-md:h-100 max-sm:h-90
        after:absolute after:content-['']
        after:inset-[0_0_-11px_0]
        max-sm:after:inset-[0_0_0_0]
        after:z-0
        after:bg-[linear-gradient(180deg,var(--color-bg-primary),transparent,var(--color-bg-primary)),linear-gradient(270deg,var(--color-bg-primary),transparent,var(--color-bg-primary))]"
      >
        <img
          onLoad={() => setBannerLoading(false)}
          src={banner}
          className={`blur-xs max-sm:blur-none w-full h-full object-cover ${bannerLoading ? "animate-pulse bg-gray-900" : ""}`}
          alt=""
          loading="lazy"
        />

        <div className="container mx-auto">
          <div className="top-20 max-xl:top-20 max-lg:top-80 max-md:top-60 max-sm:top-40 max-sm:w-[95%] absolute flex max-sm:flex-col items-center z-10 bottom-0 my-auto h-fit">
            <div
              className={`max-sm:mb-6 relative h-107 max-xl:h-90 max-lg:h-70 max-md:h-55 w-80 max-xl:w-67 max-md:w-50 max-sm:w-45 rounded-xl`}
            >
              {posterError ? (
                <div className="flex bg-gray-900 h-full w-full flex-col items-center justify-center rounded-xl border border-input-border bg-card">
                  <LuImageOff className="size-12 text-text-secondary" />

                  <p className="mt-3 text-sm font-medium text-text-primary">
                    Unable to load poster
                  </p>

                  <span className="mt-1 text-xs text-text-secondary">
                    Image unavailable
                  </span>
                </div>
              ) : (
                <img
                  src={poster}
                  onLoad={() => setPosterLoading(false)}
                  onError={() => setPosterError(true)}
                  className={`rounded-xl w-full h-full block transition-opacity opacity-0 ${posterLoading ? "animate-pulse bg-gray-900 " : "opacity-100"}`}
                  loading="lazy"
                  alt=""
                />
              )}
              <div className="absolute top-0 w-full h-full bg-black/20 z-10 rounded-xl"></div>
            </div>
            <div className="ml-9 w-fit max-sm:ml-0 max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:items-center">
              {loading ? (
                <div className="bg-gray-900 animate-pulse w-100 max-md:w-80 h-15 max-sm:h-10 rounded-xl"></div>
              ) : (
                <h1 className="text-white text-6xl max-md:text-5xl max-sm:text-4xl font-bold max-sm:text-center">
                  {title}
                </h1>
              )}
              {loading ? (
                <div className="mt-6 max-sm:hidden">
                  <div className="rounded-md bg-gray-900 animate-pulse h-3.5 w-120 max-md:w-80"></div>
                  <div className="rounded-md mt-2 bg-gray-900 animate-pulse h-3.5 w-100 max-md:w-70"></div>
                  <div className="rounded-md mt-2 bg-gray-900 animate-pulse h-3.5 w-80 max-md:w-60"></div>
                </div>
              ) : (
                <p className="mt-6 text-white w-140 max-lg:w-full max-md:w-90 max-sm:hidden max-md:line-clamp-3">
                  {bannerDescription}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-3 max-sm:items-center max-sm:justify-start">
                <button
                  onClick={() => {
                    if (type === "movie") {
                      navigate(`/player/${slug}`, {
                        state: { banner: banner },
                      });
                    } else {
                      document
                        .querySelector("#seasons")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="flex gap-2 items-center justify-center bg-cta-primary hover:bg-cta-hover text-text-primary font-semibold w-45 max-lg:w-40 max-sm:basis-30 max-sm:text-[10px] text-sm py-3 transition-colors duration-300 cursor-pointer rounded-xl"
                >
                  <FaPlay className="size-6 max-sm:size-4 fill-current" />
                  Play Now
                </button>
                <button className="max-sm:ml-0 flex items-center justify-center text-text-primary border-white/20 hover:border-input-border/50 hover:bg-input-border/50 transition-colors duration-300 ml-4 rounded-xl w-45 max-lg:w-40 max-sm:basis-30 max-sm:text-[9px] py-3 text-sm border-2  cursor-pointer">
                  <FaPlus className="size-6 max-sm:size-4 fill-current" />
                  Add To Watchlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}

export default Hero;
