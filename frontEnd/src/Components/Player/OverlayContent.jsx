import React from "react";
import Button from "./Button";
import { FaPause, FaPlay } from "react-icons/fa";
import { MdForward10, MdReplay10 } from "react-icons/md";

function OverlayContent({
  overlayTimer,
  isPlaying,
  loading,
  videoRef,
  videoTime,
}) {
  return (
    <main className="flex justify-center items-center gap-8">
      {!loading && (
        <Button
          iconClass={"size-10 max-sm:size-8"}
          Icon={MdReplay10}
          onSmash={() => (videoRef.current.currentTime -= 10)}
          disabled={!videoTime}
        />
      )}
      {loading ? (
        <div className="w-12 h-12 rounded-full border-5 border-white/20 border-t-white! animate-spin" />
      ) : isPlaying ? (
        <Button
          iconClass={"size-10 max-sm:size-8"}
          Icon={FaPause}
          disabled={!videoTime}
          onSmash={() => {
            videoRef.current.pause();
            clearTimeout(overlayTimer.current);
          }}
        />
      ) : (
        <Button
          iconClass={"size-10 max-sm:size-8"}
          Icon={FaPlay}
          disabled={!videoTime}
          onSmash={() => {
            videoRef.current.play();
          }}
        />
      )}
      {!loading && (
        <Button
          iconClass={"size-10 max-sm:size-8"}
          Icon={MdForward10}
          onSmash={() => (videoRef.current.currentTime += 10)}
          disabled={!videoTime}
        />
      )}
    </main>
  );
}

export default OverlayContent;
