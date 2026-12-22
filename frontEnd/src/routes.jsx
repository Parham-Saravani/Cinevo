import { createBrowserRouter } from "react-router";
import Home from "./Pages/Home";
import Auth from "./Pages/Auth";
import Movies from "./Pages/Movies";
import Series from "./Pages/Series";
import Genre from "./Pages/Genre";
import Search from "./Pages/Search";
import NotFound from "./Pages/NotFound";
import Movie from "./Pages/Movie";
import Serie from "./Pages/Serie";
import Player from "./Pages/Player";
import ErrorPage from "./Pages/ErrorPage";
import PrivateRoute from "./Components/PrivateRoute";
import AdminRoute from "./Components/AdminRoute";
import DashboardLayout from "./Components/Layouts/DashboardLayout";

import UserDashboard from "./Components/Dashboard/DashboardHome/UserDashboard";
import UserFavorites from "./Components/Dashboard/UserLayouts/UserFavorites";
import UserWatchList from "./Components/Dashboard/UserLayouts/UserWatchList";
import UserSetting from "./Components/Dashboard/UserLayouts/UserSetting";

import AdminDashboard from "./Components/Dashboard/DashboardHome/AdminDashboard";
import AdminSeries from "./Components/Dashboard/AdminLayouts/AdminSeries";
import AdminMovies from "./Components/Dashboard/AdminLayouts/AdminMovies";
import AdminSetting from "./Components/Dashboard/AdminLayouts/AdminSetting";
import AdminComments from "./Components/Dashboard/AdminLayouts/AdminComments";
import AdminUsers from "./Components/Dashboard/AdminLayouts/AdminUsers";

import { baseUrl } from "./Utilities/constants";
import takeUserContent from "./Utilities/takeUserContent";



const router = createBrowserRouter([
  {
    index: true,
    element: <Home />,
  },
  { path: "/auth", element: <Auth /> },
  {
    path: "/movies",
    element: <Movies />,
    loader: async () => {
      try {
        const movies = fetch(`${baseUrl}/api/movies`).then((data) =>
          data.json(),
        );
        const genres = fetch(`${baseUrl}/api/movies/genre`).then((data) =>
          data.json(),
        );
        const years = fetch(`${baseUrl}/api/movies/year`).then((data) =>
          data.json(),
        );

        return { movies, genres, years };
      } catch (error) {
        return undefined;
      }
    },
  },
  {
    path: "/series",
    element: <Series />,
    loader: async () => {
      try {
        const series = fetch(`${baseUrl}/api/series`).then((data) =>
          data.json(),
        );
        const genres = fetch(`${baseUrl}/api/series/genre`).then((data) =>
          data.json(),
        );
        const years = fetch(`${baseUrl}/api/series/year`).then((data) =>
          data.json(),
        );

        return { series, genres, years };
      } catch (error) {
        return undefined;
      }
    },
  },
  {
    path: "/serie/:slug",
    element: <Serie />,
  },
  {
    path: "/movie/:slug",
    element: <Movie />,
  },
  { path: "/genre", element: <Genre /> },
  {
    path: "/search",
    element: <Search />,
    handle: { from: "hide-header-searchBox" },
  },
  { path: "/error", element: <ErrorPage /> },
  { path: "/player/:slug?", element: <Player /> },
  {
    element: <PrivateRoute />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <UserDashboard />,
            loader: async () => {
              return await Promise.all([
                takeUserContent("/api/discover/watchlist"),
                takeUserContent("/api/discover/favorites"),
              ]);
            },
          },
          {
            path: "watchlist",
            element: <UserWatchList />,
            loader: async () => {
              return await takeUserContent("/api/discover/watchlist");
            },
          },
          {
            path: "favorites",
            element: <UserFavorites />,
            loader: async () => {
              return await takeUserContent("/api/discover/favorites");
            },
          },
          { path: "settings", element: <UserSetting /> },
        ],
      },
    ],
  },
  {
    element: <AdminRoute />,
    children: [
      {
        path: "/admin",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboard />,
            loader: async () => {
              try {
                const response = fetch(
                  `${baseUrl}/api/discover/dashboard/home`,
                );
                return response;
              } catch (error) {
                console.log(error);
              }
            },
          },
          {
            path: "movies",
            element: <AdminMovies />,
            loader: async () => {
              try {
                const response = fetch(`${baseUrl}/api/movies`).then((res) =>
                  res.json(),
                );
                return response;
              } catch (error) {
                return undefined;
              }
            },
          },
          {
            path: "series",
            element: <AdminSeries />,
            loader: async () => {
              try {
                const response = fetch(`${baseUrl}/api/series`).then((res) =>
                  res.json(),
                );
                return response;
              } catch (error) {
                return undefined;
              }
            },
          },
          { path: "users", element: <AdminUsers /> },
          {
            path: "comments",
            element: <AdminComments />,
            loader: async () => {
              try {
                const response = fetch(`${baseUrl}/api/comment`);
                return response
              } catch (error) {}
            },
          },
          { path: "settings", element: <AdminSetting /> },
        ],
      },
    ],
  },
  { path: "/*", element: <NotFound /> },
]);

export default router;
