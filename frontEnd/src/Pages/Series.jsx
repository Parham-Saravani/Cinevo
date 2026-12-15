import { Suspense, useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import ContentFilters from "../Components/ContentFilters/ContentFilters";
import Card from "../Components/Card/Card";
import ListCard from "../Components/Card/ListCard";
import LoadingCard from "../Components/Loader/LoadingCard";
import {
  useSearchParams,
  useNavigate,
  useLoaderData,
  Await,
} from "react-router";
import filtering from "../Utilities/Filtering/Filtering";

function Series() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [error, setError] = useState(false);
  const [layout, setLayout] = useState("grid");
  const [loading, setLoading] = useState(true);
  const [currentYear, setCurrentYear] = useState("All");
  const [currentGenre, setCurrentGenre] = useState("All");
  const [isClear, setIsClear] = useState(false);
  const data = useLoaderData();

  useEffect(() => {
    document.title = "Series | Cinevo";
    setSearchParams({});
  }, []);
  useEffect(() => {}, [layout]);
  useEffect(() => {
    setCurrentYear("All");
    setCurrentGenre("All");
  }, [isClear]);

  useEffect(() => {
    if (searchParams.size) {
      (async () => {
        const data = await filtering(setLoading, "series", searchParams);
        totalData = data;
      })();
    }
  }, [searchParams]);

  const changeLayout = (value) => {
    setLayout(value);
  };

  if (error) {
    return navigate("/error", {
      state: {
        hideStatusCode: true,
        title: "Connection Failed",
        desc: "Cinevo couldn't connect to the server. Please check your internet connection and make sure your VPN is enabled if you're accessing the service from a restricted region.",
      },
    });
  }
  return (
    <>
      <header>
        <Header />
      </header>

      <main className="mt-10 max-sm:mt-5 text-text-primary">
        <ContentFilters
          onClearSmash={setIsClear}
          currentYear={currentYear}
          currentGenre={currentGenre}
          setCurrentYear={setCurrentYear}
          setCurrentGenre={setCurrentGenre}
          setSearchParams={setSearchParams}
          searchParams={searchParams}
          changeLayout={changeLayout}
          layout={layout}
          years={data.years}
          genres={data.genres}
        />

        <section className="mt-7 pb-5 container mx-auto">
          <div
            className={`grid ${layout === "grid" ? "grid-cols-8 max-2xl:grid-cols-7 max-xl:grid-cols-6 max-lg:grid-cols-5 max-md:grid-cols-4 max-sm:grid-cols-3" : "grid-cols-1"} gap-5`}
          >
            <Suspense
              fallback={Array.from({ length: 8 }).map((_, index) => {
                return <LoadingCard key={index} />;
              })}
            >
              <Await resolve={data.series}>
                {(resolvedSeries) =>
                  resolvedSeries.map((item, index) => {
                    return layout === "list" ? (
                      <ListCard key={item._id} {...item} />
                    ) : (
                      <div
                        key={index}
                        className="group rounded-xl overflow-hidden max-sm:h-50 max-2xl:h-62 h-70"
                      >
                        <Card {...item} />
                      </div>
                    );
                  })
                }
              </Await>
            </Suspense>
          </div>
        </section>

        {/* <Pagination data={totalData} setData={setSeries} itemPerPage={21} /> */}
      </main>

    </>
  );
}

export default Series;
