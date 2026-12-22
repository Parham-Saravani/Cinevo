import { Navigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import Hero from "../Components/Hero/Hero";
import Footer from "../Components/Footer/Footer";
import MovieDetail from "../Components/Detail/MovieDetail";
import { baseUrl } from "../Utilities/constants";
import { useNavigate } from "react-router";
import getCookie from "../Utilities/Cookie/getCookie";

function Movie() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [similarContent, setSimilarContent] = useState([]);
  const [totalComments, setTotalComments] = useState([]);
  const [newCommentMessage, setNewCommentMessage] = useState("");
  const [newCommentSpoil, setNewCommentSpoil] = useState(false);
  const [isLogin, setIsLogin] = useState(false);

  const removeSpilerCover = (_id) => {
    const newComments = totalComments.map((item) => {
      if (item._id === _id) {
        item.isSpoil = false;
      }
      return { ...item };
    });
    setTotalComments(newComments);
  };
  const typeHandler = (value) => {
    setNewCommentMessage(value);
  };
  const onStatusChange = (value) => {
    setNewCommentSpoil(value);
  };

  useEffect(() => {
    const controller = new AbortController();
    const token = getCookie("auth-token");
    if (token) {
      setIsLogin(true);
    }
    // window.scrollTo({ top: 0, behavior: "smooth" });
    // document.title = `${slug
    //   .split("-")
    //   .map((item) => item[0].toLocaleUpperCase() + item.slice(1))
    //   .join(" ")} | Cinevo`;

    (async () => {
      try {
        const response = await Promise.all([
          fetch(`${baseUrl}/api/movies/${slug}`, { signal: controller.signal }),
          fetch(`${baseUrl}/api/discover/similar/${slug}`, {
            signal: controller.signal,
          }),
          fetch(`${baseUrl}/api/comment/${slug}`, { signal: controller.signal }),
        ]);
        // response.forEach((item) => {
        //   if (!item.ok) throw Error();
        // });
        const [detail, similarData, comments] = await Promise.all(
          response.map((res) => res.json()),
        );

        if (detail.message === "NOT_FOUND") {
          navigate("/not-found", {
            state: {
              title: "Movie or Series Not Found",
              desc: "We couldn't find the movie or series you're looking for.It may have been removed, renamed, or the link may be incorrect.",
            },
          });
        }
        setSimilarContent([...similarData]);
        setMovie({ ...detail });

        if (comments.message === "NO_COMMENT_FOUND") {
          setTotalComments([]);
        } else {
          setTotalComments(comments.comments);
        }
      } catch (error) {
        setError(true);
        console.log(error);
      } finally {
        setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [slug]);

  if (error) {
    return <Navigate to={"/error"} />;
  }
  return (
    <>
      <Hero
        type={"movie"}
        slug={movie.slug}
        loading={loading}
        title={movie?.title}
        poster={movie?.poster}
        banner={movie?.banner}
        bannerDescription={movie?.bannerDescription}
      />
      <MovieDetail
        isLogin={isLogin}
        loading={loading}
        typeHandler={typeHandler}
        onStatusChange={onStatusChange}
        newCommentMessage={newCommentMessage}
        newCommentSpoil={newCommentSpoil}
        onSmash={removeSpilerCover}
        totalComments={totalComments}
        similarContent={similarContent}
        {...movie}
      />
      <Footer />
    </>
  );
}

export default Movie;
