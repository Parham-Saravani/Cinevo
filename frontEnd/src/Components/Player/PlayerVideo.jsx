function PlayerVideo({
  setLoading,
  setShowOverlay,
  setVideoTime,
  videoRef,
  videoTime,
  banner,
  setIsPlaying,
}) {
  return (
    <video
      onPlay={() => {
        setIsPlaying(true);
        setShowOverlay(false);
      }}
      onPause={() => {
        setIsPlaying(false);
        setShowOverlay(true);
      }}
      onCanPlay={() => setLoading(false)}
      onEnded={() => setIsPlaying(false)}
      onWaiting={() => {
        setLoading(true);
      }}
      onStalled={() => {
        setLoading(false);
      }}
      onTimeUpdate={(event) =>
        setVideoTime({
          currentTime: event.target.currentTime,
          duration: videoTime.duration,
        })
      }
      onLoadedMetadata={(event) => {
        setVideoTime({
          currentTime: event.target.currentTime,
          duration: event.target.duration,
        });
      }}
      ref={videoRef}
      className="w-full h-full"
      poster={banner}
    ></video>
  );
}

export default PlayerVideo;
