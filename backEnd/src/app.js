import express from "express";
import cors from "cors";
import moviesRouter from "./routers/movies.route.js";
import seriesRouter from "./routers/series.route.js";
import discoverRouter from "./routers/discover.route.js";
import bannerRouter from "./routers/banner.route.js";
import commentRouter from "./routers/comment.route.js";
import userRouter from "./routers/user.route.js";

const app = express();
app.use(cors());
app.use(express.json());

const finalMovies = [
  {
    title: "The Godfather",
    poster: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
  },
  {
    title: "Les Misérables",
    poster: "/tY3CoBNTCpvJayVRLqIIGDa4Ep8.jpg",
  },
  { title: "The Matrix", poster: "/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg" },
  { title: "Forrest Gump", poster: "/Cw4hIUIAmSYfK9QfaUW5igp9La.jpg" },
  { title: "Inception", poster: "/ljsZTbVsrQSqZgWeep2B1QiDKuh.jpg" },
  {
    title: "Top Gun: Maverick",
    poster: "/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg",
  },
  {
    title: "The Dark Knight",
    poster: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    title: "Léon: The Professional",
    poster: "/bxB2q91nKYp8JNzqE7t7TWBVupB.jpg",
  },
  {
    title: "The Hateful Eight",
    poster: "/jIywvdPjia2t3eKYbjVTcwBQlG8.jpg",
  },
  {
    title: "The Passion of the Christ",
    poster: "/v9f9MMrq2nGQrN7cHnQRmEq9lSE.jpg",
  },
  { title: "Gladiator", poster: "/aDb548BOkFfI4nFm0kx8A3Ezh7H.jpg" },
  { title: "City of God", poster: "/k7eYdWvhYQyRQoU2TB2A2Xu2TfD.jpg" },
  {
    title: "Schindler's List",
    poster: "/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
  },
  {
    title: "The Wolf of Wall Street",
    poster: "/kW9LmvYHAaS9iA0tHmZVq8hQYoq.jpg",
  },
];

const fianlSeries = [
  { title: "The Boys", poster: "/in1R2dDc421JxsoRWaIIAqVI2KE.jpg" },
  { title: "Dark Shadows", poster: "/eRtnI7qTJIiPUmlY3J8TTM3jlT7.jpg" },
  { title: "Black Mirror", poster: "/seN6rRfN0I6n8iDXjlSMk1QjNcq.jpg" },
  { title: "The Witcher", poster: "/AoGsDM02UVt0npBA8OvpDcZbaMi.jpg" },
  { title: "Dexter", poster: "/i8ORB1biusVy703lGxUi5Rle6zA.jpg" },
  {
    title: "Better Call Saul",
    poster: "/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg",
  },
  {
    title: "Superman & Lois",
    poster: "/vlv1gn98GqMnKHLSh0dNciqGfBl.jpg",
  },
  { title: "Breaking Bad", poster: "/anFx9aTOOYqgS3v7x3R84Kz67ly.jpg" },
  {
    title: "Game of Thrones",
    poster: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
  },
  {
    title: "Stranger Things",
    poster: "/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
  },
  { title: "Money Heist", poster: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg" },
  { title: "The Flash", poster: "/yZevl2vHQgmosfwUdVNzviIfaWS.jpg" },
  { title: "Wednesday", poster: "/9PFonBhy4cQy7Jz20NpMygczOkv.jpg" },
  { title: "Squid Game", poster: "/1QdXdRYfktUSONkl1oD5gc6Be0s.jpg" },
  { title: "Severance", poster: "/pPHpeI2X1qEd1CS1SeyrdhZ4qnT.jpg" },
  {
    title: "Peaky Blinders",
    poster: "/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg",
  },
  {
    title: "The White Lotus",
    poster: "/gbSaK9v1CbcYH1ISgbM7XObD2dW.jpg",
  },
  {
    title: "House of the Dragon",
    poster: "/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg",
  },
  { title: "Prison Break", poster: "/wnmNPaLvhnMeOqnWlhNkYCZxtda.jpg" },
  { title: "Sherlock", poster: "/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg" },
  {
    title: "Lord of Mysteries",
    poster: "/c8fHePq3yTn3WvZd4hupkHwsjm5.jpg",
  },
  { title: "Supernatural", poster: "/8iixmfGx5EIFPdpNvB2JvI3VIqX.jpg" },
  {
    title: "Dexter: Resurrection",
    poster: "/o2Oyi3boT100bY5kCP4MBiTeetO.jpg",
  },
  {
    title: "SAKAMOTO DAYS",
    poster: "/wRpCqsJFyKNuh5FMegNPrhzp2NF.jpg",
  },
  {
    title: "The Last of Us",
    poster: "/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg",
  },
  {
    title: "House of Cards",
    poster: "/hKWxWjFwnMvkWQawbhvC0Y7ygQ8.jpg",
  },
  {
    title: "The Walking Dead",
    poster: "/ng3cMtxYKt1OSQYqFlnKWnVsqNO.jpg",
  },
  { title: "Vikings", poster: "/bQLrHIRNEkE3PdIWQrZHynQZazu.jpg" },
];

app.use("/api/movies", moviesRouter);
app.use("/api/series", seriesRouter);
app.use("/api/discover", discoverRouter);
app.use("/api/banners", bannerRouter);
app.use("/api/comment", commentRouter);
app.use("/api/user", userRouter);
export default app;
