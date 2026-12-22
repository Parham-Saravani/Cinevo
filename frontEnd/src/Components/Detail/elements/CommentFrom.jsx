import { useEffect, useState, useTransition } from "react";
import { FaUser } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import getCookie from "../../../Utilities/Cookie/getCookie";
import LoginToComment from "./LoginToComment";
import { baseUrl } from "../../../Utilities/constants";
import { useParams } from "react-router";

function CommentFrom({ setOptimisticComments, setTotalComments }) {
  const [newCommentMessage, setNewCommentMessage] = useState("");
  const [newCommentSpoil, setNewCommentSpoil] = useState(false);
  const [error, setError] = useState(false);
  const [formUsername, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const { slug } = useParams();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const token = getCookie("auth-token");
    (async () => {
      if (token) {
        try {
          const response = await fetch(`${baseUrl}/api/user/me`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ token }),
          });
          if (!response.ok) {
            throw Error();
          }
          const data = await response.json();
          setUsername(data.username);
          setEmail(data.email);
        } catch (error) {
          setError(true);
        }
      } else {
        setError(true);
      }
    })();
  }, []);

  if (error) {
    return <LoginToComment />;
  }

  return (
    <div className="bg-linear-to-br from-cta-primary/10 via-transparent to-cta-primary/10 px-3 py-4 border border-white/10 rounded-xl">
      <form className="grid grid-cols-3 max-lg:grid-cols-5 max-md:grid-cols-3 gap-4 text-sm max-lg:text-xs max-md:text-sm">
        <div className="col-span-1 max-lg:col-span-2 max-md:col-span-3 -mt-2 grid grid-cols-1">
          <div className="col-span-1 mt-2 flex items-center bg-input-bg/50 text-text-secondary border-2 border-input-border/50 rounded-xl px-3 py-3">
            <FaUser className="fill-current size-5" />

            <input
              className="w-full ml-3 outline-hidden comments-user-username cursor-default"
              value={formUsername}
              type="text"
              disabled={true}
              readOnly
            />
          </div>
          <div className="col-span-1 mt-2 flex items-center bg-input-bg/50 text-text-secondary border-2 border-input-border/50 rounded-xl px-3 py-3">
            <MdOutlineEmail className="size-6 fill-current" />
            <input
              className="w-full ml-3 outline-hidden comments-user-email cursor-default"
              value={email}
              type="text"
              disabled={true}
              readOnly
            />
          </div>
          <div className="col-span-1 mt-2 flex items-center justify-between bg-input-bg/50 text-text-secondary border-2 border-input-border/50 rounded-xl px-3 py-3">
            <p>Spoil</p>
            <label
              htmlFor="spoil-checkbox"
              className={`bg-bg-primary w-10 h-5 rounded-full cursor-pointer relative transition-colors duration-300 before:absolute before:transition-normal before:duration-300 before:left-1  before:top-0 before:bottom-0 before:my-auto before:w-4 before:h-4 before:rounded-full before:bg-input-border spoil-label ${newCommentSpoil ? "spoil-active" : ""}`}
            >
              <input
                onChange={(event) => setNewCommentSpoil((prev) => !prev)}
                checked={newCommentSpoil}
                id="spoil-checkbox"
                className="w-full"
                type="checkbox"
                hidden
              />
            </label>
          </div>
        </div>

        <div className="col-span-2 max-lg:col-span-3 max-md:col-span-3 h-50 relative text-text-secondary hover:border-input-border-hover focus-within:border-input-border-focus focus-within:shadow-[0_0_20px_rgba(139,92,246,.2)] transition-normal duration-300  bg-input-bg/50 px-3 py-3 rounded-xl border-2 border-input-border/50">
          <textarea
            onInput={(event) => setNewCommentMessage(event.target.value)}
            value={newCommentMessage}
            className="w-full h-full outline-hidden resize-none placeholder:text-text-secondary custom-scroll comment-input"
            placeholder="Share your thoughts about this series..."
          ></textarea>
          <button
            disabled={!newCommentMessage}
            onClick={(event) => {
              event.preventDefault();
              startTransition(async () => {
                const token = getCookie("auth-token");

                setOptimisticComments({
                  author: formUsername,
                  createdAt: Date.now(),
                  isSpoil: newCommentSpoil,
                  text: newCommentMessage,
                  _id: Math.floor(Math.random() * 10000000),
                });

                const newComment = {
                  slug,
                  message: newCommentMessage,
                  isSpoil: newCommentSpoil,
                  token,
                };
                console.log(newComment);

                const response = await fetch(`${baseUrl}/api/comment`, {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify(newComment),
                });

                const { message } = await response.json();
                if (message === "MESSAGE_SUBMITED") {
                  const newComments = await fetch(
                    `${baseUrl}/api/comment/${slug}`,
                  );
                  const { comments } = await newComments.json();
                  console.log("comments ==> ", comments);

                  setTotalComments(comments);
                }
                setNewCommentMessage("");
                setNewCommentSpoil(false);
              });
            }}
            className={`flex justify-center items-center absolute right-7 bottom-2  ${isPending ? "bg-cta-primary/50" : "bg-cta-primary"} hover:bg-cta-hover cursor-pointer rounded-xl text-text-primary transition-colors duration-300 w-30 h-10 submit-comment disabled:bg-cta-primary/50 disabled:cursor-not-allowed`}
          >
            {isPending ? (
              <div className="rounded-full aspect-square w-3 h-3 animate-loader"></div>
            ) : (
              "Submit"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CommentFrom;
