const videoTimeFormatter = (time) => {
  const formattedSecondToMinute = Math.floor(time / 60);
  const second = Math.floor(time % 60);
  if (formattedSecondToMinute >= 60) {
    const hour = Math.floor(formattedSecondToMinute / 60);
    const minute = Math.floor((formattedSecondToMinute - hour * 60) % 60);
    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
  }
  return `${String(formattedSecondToMinute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
};

export default videoTimeFormatter;
