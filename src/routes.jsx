import App from "./App";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import PostDetails from "./components/PostDetails/PostDetails";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import CreatePost from "./components/CreatePost/CreatePost";
import EditPost from "./components/EditPost/EditPost";
import ErrorPage from "./components/ErrorPage/ErrorPage";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { path: "login", element: <Login /> },
      {
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <Home /> },
          {
            path: "/posts/:id",
            element: <PostDetails />,
          },
          {
            path: "/posts/new",
            element: <CreatePost />,
          },
          {
            path: "/posts/:id/edit",
            element: <EditPost />,
          },
        ],
      },
    ],
  },
];

export default routes;
