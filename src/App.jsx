import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Categories from "./pages/Categories";
import Deals from "./pages/Deals";
import NewArrivals from "./pages/NewArrivals";
import NotFound from "./pages/NotFound";
import DynamicPage from "./pages/DynamicPage";
import CartItem from "./pages/Cart";
import Checkout from "./pages/Checkout";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/shop/:slug?",
          element: <Shop />,
        },
        {
          path: "/categories",
          element: <Categories />,
        },
        {
          path: "/deals",
          element: <Deals />,
        },
        {
          path: "/newarrivals",
          element: <NewArrivals />,
        },
        {
          path: "*",
          element: <NotFound />,
        },
        {
          path:"/overview/:id",
          element:<DynamicPage/>
        },
        {
          path:"/cart",
          element:<CartItem/>
        },
        {
          path:"/checkout",
          element:<Checkout/>
        }
      ],
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
