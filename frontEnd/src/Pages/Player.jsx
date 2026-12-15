import { useRef, useState } from "react";
import { FaPause } from "react-icons/fa";
import { FaPlay } from "react-icons/fa";
import { MdReplay10, MdForward10 } from "react-icons/md";
import { FaArrowLeft } from "react-icons/fa6";
import { useLocation } from "react-router";
import { BsFullscreen } from "react-icons/bs";
import { BsFullscreenExit } from "react-icons/bs";
import { PiSpeakerHighDuotone } from "react-icons/pi";
import TimeFormatter from "../Utilities/TimeFormatter/TimeFormatter";
const createTitleFromSlug = (title) => {
  const generatedTitle = title
    .split("-")
    .map((item) => item[0].toUpperCase() + item.slice(1))
    .join(" ");
  return generatedTitle;
};

function Player() {
  const test = useLocation();
  const slug = test.pathname.split("/")[2];
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullScreen, setisFullScreen] = useState(false);
  const videoRef = useRef(null);
  const [videoTime, setVideoTime] = useState({});

  return (
    <div className="w-full group h-screen bg-black relative">
      <video
        onLoadedMetadata={(event) => {
          console.log(event);

          setVideoTime({
            currentTime: event.target.currentTime,
            duration: event.target.duration,
          });
        }}
        ref={videoRef}
        className="w-full h-full"
        src="/TheDarkKnight.mp4"
      ></video>

      <div
        className={`${!isPlaying && "opacity-100"} group-hover:opacity-100 opacity-100 transition-opacity duration-300 absolute inset-0 bg-black/30 flex flex-col justify-between px-7 pt-10 pb-5`}
      >
        <header className="w-full flex items-center">
          <button>
            <FaArrowLeft size={30} color="#fff" />
          </button>
          <h2 className="text-text-primary ml-7 font-bold text-[33px]">
            {createTitleFromSlug(slug)}
          </h2>
        </header>
        <main className="flex justify-center items-center gap-8">
          <button>
            <MdReplay10 size={60} color="#fff" />
          </button>
          {isPlaying ? (
            <button
              onClick={() => {
                videoRef.current.pause();
                setIsPlaying(false);
              }}
            >
              <FaPause size={60} color="#fff" />
            </button>
          ) : (
            <button
              onClick={() => {
                videoRef.current.play();
                setIsPlaying(true);
              }}
            >
              <FaPlay size={60} color="#fff" />
            </button>
          )}

          <button>
            <MdForward10 size={60} color="#fff" />
          </button>
        </main>

        <footer className="flex gap-4 items-center">
          {isPlaying ? (
            <button
              onClick={() => {
                videoRef.current.pause();
                setIsPlaying(false);
              }}
            >
              <FaPause size={20} color="#fff" />
            </button>
          ) : (
            <button
              onClick={() => {
                videoRef.current.play();
                setIsPlaying(true);
              }}
            >
              <FaPlay size={20} color="#fff" />
            </button>
          )}
          <p className="text-text-primary">
            {TimeFormatter(videoRef.currentTime)}
          </p>
          <div
            t
            className="w-full bg-gray-800 rounded-xl min-h-1.5 relative before:absolute before:bg-white before:w-3 before:h-3 before:rounded-full before:top-0 before:bottom-0 before:my-auto"
          />
          <p className="text-text-primary">
            {TimeFormatter(videoRef.duration)}
          </p>

          <div className="relative group">
            <button className="bg-amber-300">
              <PiSpeakerHighDuotone size={20} color="#fff" />
            </button>
            <div className="absolute bg-amber-50 w-50 bottom-10 right-0 rounded-full px-2 group-focus:opacity-100 opacity-0">
              <input type="range" className="w-full h-2" />
            </div>
          </div>

          {isFullScreen ? (
            <button
              onClick={() => {
                setisFullScreen(false);
                document.exitFullscreen();
              }}
            >
              <BsFullscreenExit size={20} color="#fff" />
            </button>
          ) : (
            <button
              onClick={() => {
                setisFullScreen(true);
                document.documentElement.requestFullscreen();
              }}
            >
              <BsFullscreen size={20} color="#fff" />
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}

export default Player;
