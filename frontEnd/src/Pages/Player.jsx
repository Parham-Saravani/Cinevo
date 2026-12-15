import { useEffect, useRef, useState } from "react";
import { FaPause } from "react-icons/fa";
import { FaPlay } from "react-icons/fa";
import { MdReplay10, MdForward10 } from "react-icons/md";
import { FaArrowLeft } from "react-icons/fa6";
import { useLocation } from "react-router";
import { BsFullscreen } from "react-icons/bs";
import { BsFullscreenExit } from "react-icons/bs";
import { LuVolumeX, LuVolume1, LuVolume2, LuVolume } from "react-icons/lu";
import videoTimeFormatter from "../Utilities/videoTimeFormatter";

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
  const isPlaying = useRef(false);
  const isFullScreen = useRef(false);
  const videoRef = useRef(null);
  const videoTime = useRef(null);
  const [showSoundIndicator, setShowSoundIndicator] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const audioValue = useRef(0.5);
  const overlayTimer = useRef(null);

  useEffect(() => {
    console.log("re-Render");
  }, []);
  useEffect(() => {
    const handleKeyDown = (event) => {
      const code = event.code;

      switch (code) {
        case "KeyM":
          if (audioValue.current === 0) {
            audioValue.current = 0.5;
            videoRef.current.volume = 0.5;
          } else {
            audioValue.current = 0;
            videoRef.current.volume = 0;
          }
          break;
        case "Space":
          if (!isPlaying.current) {
            videoRef.current.play();
            isPlaying.current = true;
            setShowOverlay(false);
          } else {
            videoRef.current.pause();
            isPlaying.current = false;
            setShowOverlay(true);
          }
          break;
        case "ArrowRight":
          videoRef.current.currentTime += 10;
          break;
        case "ArrowLeft":
          videoRef.current.currentTime -= 10;
          break;
        case "KeyF":
          if (!isFullScreen.current) {
            isFullScreen.current = true;
            document.documentElement.requestFullscreen();
          } else {
            isFullScreen.current = false;
            document.exitFullscreen();
          }
          break;
      }

      console.log(code);
    };

    window.addEventListener("keyup", handleKeyDown);
    return () => {
      window.removeEventListener("keyup", handleKeyDown);
    };
  }, []);
  return (
    <div
      onKeyDown={(event) => {
        console.log(event);
      }}
      onMouseMove={() => {
        clearTimeout(overlayTimer.current);
        if (isPlaying.current) {
          setShowOverlay(true);
          overlayTimer.current = setTimeout(() => {
            setShowOverlay(false);
          }, 2000);
        }
      }}
      onClick={() => setShowSoundIndicator(false)}
      className="w-full group h-screen bg-black relative"
    >
      <video
        onPlay={() => setShowOverlay(false)}
        onPause={() => setShowOverlay(true)}
        onTimeUpdate={(event) =>
          videoTime.current = ({
            currentTime: event.target.currentTime,
            duration: videoTime.current.duration,
          })
        }
        onLoadedMetadata={(event) => {
          videoTime.current = {
            currentTime: event.target.currentTime,
            duration: event.target.duration,
          };
        }}
        ref={videoRef}
        className="w-full h-full"
        src="/TheDarkKnight.mp4"
      >
      </video>

      <div
        className={`${showOverlay ? "opacity-100" : "opacity-0 pointer-events-none"}  transition-opacity duration-300 absolute inset-0 bg-black/30 flex flex-col justify-between px-7 pt-10 pb-5`}
      >
        <header className="w-full flex items-center">
          <button className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none">
            <FaArrowLeft size={30} className="text-inherit" />
          </button>
          <h2 className="text-text-primary ml-7 font-bold text-[33px]">
            {createTitleFromSlug(slug)}
          </h2>
        </header>
        <main className="flex justify-center items-center gap-8">
          <button
            className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
            onClick={() => (videoRef.current.currentTime -= 10)}
            disabled={!videoTime}
          >
            <MdReplay10 size={60} className="text-inherit" />
          </button>
          {isPlaying.current ? (
            <button
              className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
              disabled={!videoTime}
              onClick={() => {
                videoRef.current.pause();
                clearTimeout(overlayTimer.current);
                isPlaying.current = false;
              }}
            >
              <FaPause size={60} className="text-inherit" />
            </button>
          ) : (
            <button
              className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
              disabled={!videoTime}
              onClick={() => {
                videoRef.current.play();
                isPlaying.current = true;
              }}
            >
              <FaPlay size={60} className="text-inherit" />
            </button>
          )}

          <button
            className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
            onClick={() => (videoRef.current.currentTime += 10)}
            disabled={!videoTime}
          >
            <MdForward10 size={60} className="text-inherit" />
          </button>
        </main>

        <footer className="flex gap-3 items-center">
          {isPlaying.current ? (
            <button
              className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
              disabled={!videoTime}
              onClick={() => {
                videoRef.current.pause();
                clearTimeout(overlayTimer.current);
                isPlaying.current = false;
              }}
            >
              <FaPause size={20} color="#fff" />
            </button>
          ) : (
            <button
              className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
              disabled={!videoTime}
              onClick={() => {
                videoRef.current.play();
                isPlaying.current = true;
              }}
            >
              <FaPlay size={20} color="#fff" />
            </button>
          )}
          <p
            className={`text-text-primary text-[14px] ${videoTime.current ? "w-fit" : "w-14"} mx-1 flex justify-center items-center`}
          >
            {videoTime.current
              ? videoTimeFormatter(videoTime.current.currentTime)
              : "--:--"}
          </p>
          <input
            value={videoTime?.current?.currentTime}
            onChange={(event) =>
              (videoRef.current.currentTime = event.target.value)
            }
            type="range"
            className="w-full h-1.5 accent-[#7C4DFF]"
            min={0}
            max={videoTime.current?.duration}
          />
          <p
            className={`text-text-primary text-[14px] ${videoTime.current ? "w-fit" : "w-14"} mx-1 flex justify-center items-center`}
          >
            {videoTime.current
              ? videoTimeFormatter(videoTime.current.duration)
              : "--:--"}
          </p>

          <div className="relative flex justify-center items-center mr-2">
            <button
              onClick={(event) => {
                event.stopPropagation();
                setShowSoundIndicator((prev) => !prev);
              }}
            >
              {audioValue.current === 0 ? (
                <LuVolumeX size={25} color="#fff" />
              ) : audioValue.current <= 0.3 ? (
                <LuVolume1 size={25} color="#fff" />
              ) : audioValue.current <= 0.6 ? (
                <LuVolume2 size={25} color="#fff" />
              ) : (
                <LuVolume size={25} color="#fff" />
              )}
            </button>
            <div
              onClick={(event) => event.stopPropagation()}
              className={`absolute bg-white/60 flex justify-center items-center w-50 bottom-10 right-0 transition-opacity duration-300 rounded-lg px-2 py-3 ${showSoundIndicator ? "opacity-100" : "opacity-0"}`}
            >
              <input
                value={audioValue.current * 100}
                onChange={(event) => {
                  const volnum = event.target.value / 100;
                  console.log(volnum);
                  audioValue.current = event.target.value * 100;
                  videoRef.current.volume = volnum;
                }}
                type="range"
                max={100}
                min={0}
                step={0.1}
                className="w-full h-1.5 accent-[#7C4DFF]"
              />
            </div>
          </div>

          {isFullScreen ? (
            <button
              className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
              onClick={() => {
                isFullScreen.current = false;
                document.exitFullscreen();
              }}
            >
              <BsFullscreenExit size={20} color="#fff" />
            </button>
          ) : (
            <button
              className="cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
              onClick={() => {
                isFullScreen.current = true;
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
