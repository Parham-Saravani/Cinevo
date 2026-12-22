import { useEffect, useRef, useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { useLocation, useMatches, useNavigate } from "react-router";
import Hls from "hls.js";
import OverlayHeader from "../Components/Player/OverlayHeader";
import OverlayFooter from "../Components/Player/OverlayFooter";
import OverlayContent from "../Components/Player/OverlayContent";
import PlayerVideo from "../Components/Player/PlayerVideo";
import defaultBanner from "/auth-background.png";

function Player() {
  const navigate = useNavigate();
  const test = useLocation();
  const slug = test.pathname.split("/")[2];
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const videoRef = useRef(null);
  const [videoTime, setVideoTime] = useState(null);
  const [showSoundIndicator, setShowSoundIndicator] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const [audioValue, setAudioValue] = useState(0.5);
  const overlayTimer = useRef(null);
  const [loading, setLoading] = useState(true);
  const playerRef = useRef();
  const hls = new Hls();
  const {
    state: { banner },
  } = useLocation();
  
  useEffect(() => {
    if (Hls.isSupported()) {
      hls.loadSource(
        "https://stream.mux.com/73CQw7UK00lca71qsDFh01vkPZVqXf00rtmN9zf3eyMpzQ.m3u8",
      );
      hls.attachMedia(videoRef.current);
    }

    return () => hls.destroy();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const code = event.code;
      switch (code) {
        case "KeyM":
          if (audioValue === 0) {
            console.log("no mute");
            setAudioValue(0.5);
            videoRef.current.volume = 0.5;
          } else {
            console.log("mute");
            setAudioValue(0);
            videoRef.current.volume = 0;
          }
          break;
        case "Space":
          if (!isPlaying) {
            videoRef.current.play();
          } else {
            videoRef.current.pause();
          }
          break;
        case "ArrowRight":
          videoRef.current.currentTime += 10;
          break;
        case "ArrowLeft":
          videoRef.current.currentTime -= 10;
          break;
        case "KeyF":
          if (!isFullScreen) {
            setIsFullScreen(true);
            playerRef.current.requestFullscreen();
          } else {
            setIsFullScreen(false);
            document.exitFullscreen();
          }
          break;
      }
    };

    window.addEventListener("keyup", handleKeyDown);
    return () => {
      window.removeEventListener("keyup", handleKeyDown);
    };
  }, [isPlaying, audioValue, isFullScreen]);

  if (!slug) {
    return (
      <div className="w-full h-screen flex justify-center flex-col gap-3 items-center bg-black text-white">
        <h2 className="text-2xl max-sm:text-xl font-bold">
          Oops! Content Not Found
        </h2>

        <button
          onClick={() => navigate("/", { replace: true })}
          className="flex items-center px-2 py-3 gap-2 rounded-xl bg-cta-primary hover:bg-cta-primary/70 cursor-pointer transition-colors duration-300"
        >
          <FaArrowLeft className="text-inherit size-5" />
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div
      ref={playerRef}
      onKeyDown={(event) => {
        console.log(event);
      }}
      onMouseMove={() => {
        clearTimeout(overlayTimer.current);
        if (isPlaying) {
          setShowOverlay(true);
          overlayTimer.current = setTimeout(() => {
            setShowOverlay(false);
          }, 2000);
        }
      }}
      onClick={() => setShowSoundIndicator(false)}
      className="w-full group h-screen bg-black relative"
    >
      <PlayerVideo
        setIsPlaying={setIsPlaying}
        banner={banner || defaultBanner}
        videoRef={videoRef}
        videoTime={videoTime}
        setLoading={setLoading}
        setShowOverlay={setShowOverlay}
        setVideoTime={setVideoTime}
      />

      <div
        className={`${showOverlay ? "opacity-100" : "opacity-0 pointer-events-none"}  transition-opacity duration-300 absolute inset-0 bg-black/30 flex flex-col justify-between px-7 pt-10 pb-5`}
      >
        <OverlayHeader slug={slug} />

        <OverlayContent
          overlayTimer={overlayTimer}
          isPlaying={isPlaying}
          loading={loading}
          videoRef={videoRef}
          videoTime={videoTime}
        />

        <OverlayFooter
          playerRef={playerRef}
          loading={loading}
          isPlaying={isPlaying}
          isFullScreen={isFullScreen}
          overlayTimer={overlayTimer}
          videoRef={videoRef}
          videoTime={videoTime}
          showSoundIndicator={showSoundIndicator}
          audioValue={audioValue}
          setIsFullScreen={setIsFullScreen}
          setShowSoundIndicator={setShowSoundIndicator}
          setAudioValue={setAudioValue}
        />
      </div>
    </div>
  );
}

export default Player;
