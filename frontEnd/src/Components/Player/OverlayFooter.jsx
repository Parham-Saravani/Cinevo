import React from "react";
import Button from "./Button";
import { FaPause, FaPlay } from "react-icons/fa";
import videoTimeFormatter from "../../Utilities/videoTimeFormatter";
import { LuVolume1, LuVolume2, LuVolumeX } from "react-icons/lu";
import { BsFullscreen, BsFullscreenExit } from "react-icons/bs";

function OverlayFooter({
  loading,
  isPlaying,
  playerRef,
  isFullScreen,
  videoRef,
  videoTime,
  showSoundIndicator,
  audioValue,
  setShowSoundIndicator,
  overlayTimer,
  setAudioValue,
  setIsFullScreen,
}) {
  return (
    <footer className="flex gap-3 items-center">
      {loading ? null : isPlaying ? (
        <Button
          iconClass={"size-5 max-sm:size-4.5"}
          Icon={FaPause}
          disabled={!videoTime}
          onClick={() => {
            videoRef.current.pause();
            clearTimeout(overlayTimer.current);
          }}
        />
      ) : (
        <Button
          iconClass={"size-5 max-sm:size-4.5"}
          Icon={FaPlay}
          disabled={!videoTime}
          onSmash={() => {
            videoRef.current.play();
          }}
        />
      )}
      <p
        className={`text-text-primary text-[14px] max-sm:text-xs ${videoTime ? "w-fit" : "w-14"} mx-1 flex justify-center items-center`}
      >
        {videoTime ? videoTimeFormatter(videoTime.currentTime) : "--:--"}
      </p>
      <input
        value={videoTime?.currentTime || 0}
        onChange={(event) =>
          (videoRef.current.currentTime = event.target.value)
        }
        type="range"
        className="w-full h-1.5 accent-[#7C4DFF]"
        min={0}
        max={videoTime?.duration}
      />
      <p
        className={`text-text-primary text-[14px] max-sm:text-xs ${videoTime ? "w-fit" : "w-14"} mx-1 flex justify-center items-center`}
      >
        {videoTime ? videoTimeFormatter(videoTime.duration) : "--:--"}
      </p>

      <div className="relative flex justify-center items-center mr-2">
        <Button
          Icon={() =>
            audioValue === 0 ? (
              <LuVolumeX className="size-6.5 max-sm:size-5" color="#fff" />
            ) : audioValue <= 0.5 ? (
              <LuVolume1 className="size-6.5 max-sm:size-5" color="#fff" />
            ) : (
              <LuVolume2 className="size-6.5 max-sm:size-5" color="#fff" />
            )
          }
          iconClass={"size-6.5 max-sm:size-4.5"}
          onSmash={(event) => {
            event.stopPropagation();
            setShowSoundIndicator((prev) => !prev);
          }}
        />
        <div
          onClick={(event) => event.stopPropagation()}
          className={`absolute bg-white/60 flex justify-center items-center w-50 bottom-10 right-0 transition-opacity duration-300 rounded-lg px-2 py-3 ${showSoundIndicator ? "opacity-100" : "opacity-0"}`}
        >
          <input
            value={audioValue * 100}
            onChange={(event) => {
              const volNum = event.target.value / 100;
              setAudioValue(event.target.value / 100);
              videoRef.current.volume = volNum;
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
        <Button
          Icon={BsFullscreenExit}
          iconClass={"size-5.5 max-sm:size-4.5"}
          onSmash={() => {
            setIsFullScreen(false);
            document.exitFullscreen();
          }}
        />
      ) : (
        <Button
          Icon={BsFullscreen}
          iconClass={"size-5.5 max-sm:size-4.5"}
          onSmash={() => {
            setIsFullScreen(true);
            playerRef.current.requestFullscreen();
          }}
        />
      )}
    </footer>
  );
}

export default OverlayFooter;
