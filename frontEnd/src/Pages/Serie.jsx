import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import Hero from "../Components/Hero/Hero";
import Footer from "../Components/Footer/Footer";
import SerieDetail from "../Components/Detail/SerieDetail";
import { baseUrl } from "../Utilities/constants";
import getCookie from "../Utilities/Cookie/getCookie";

function Serie() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);
  const [serie, setSerie] = useState(null);
  const [error, setError] = useState(false);
  const [similarContent, setSimilarContent] = useState(null);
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
    const token = getCookie("auth-token");
    if (token) {
      setIsLogin(true);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.title = `${slug
      .split("-")
      .map((item) => item[0].toLocaleUpperCase() + item.slice(1))
      .join(" ")} | Cinevo`;

    (async () => {
      try {
        const response = await Promise.all([
          fetch(`${baseUrl}/api/series/${slug}`),
          fetch(`${baseUrl}/api/discover/similar/${slug}`),
          fetch(`${baseUrl}/api/comment/${slug}`),
        ]);
        // response.forEach((item) => {
        //   if (!item.ok) throw Error();
        // });
        const [detail, similarData, comments] = await Promise.all(
          response.map((res) => res.json()),
        );
        console.log(detail);
        
        if (detail.message === "NOT_FOUND") throw Error();
        setSimilarContent([...similarData]);
        setSerie({ ...detail });
        if (comments.message === "NO_COMMENT_FOUND") {
          setTotalComments([]);
        } else {
          setTotalComments(comments.comments);
        }
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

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
      <Hero
        loading={loading}
        title={serie?.title}
        poster={serie?.poster}
        banner={serie?.banner}
        type={"series"}
        bannerDescription={serie?.bannerDescription}
      />

      <SerieDetail
        isLogin={isLogin}
        loading={loading}
        typeHandler={typeHandler}
        onStatusChange={onStatusChange}
        newCommentMessage={newCommentMessage}
        newCommentSpoil={newCommentSpoil}
        onSmash={removeSpilerCover}
        totalComments={totalComments}
        similarContent={similarContent}
        {...serie}
      />

      <Footer />
    </>
  );
}

export default Serie;
