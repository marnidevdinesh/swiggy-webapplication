import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import { createBrowserRouter ,RouterProvider,Outlet} from "react-router";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Error from "./Components/Error";
import Resmenu from "./Components/Resmenu";
import { Provider } from "react-redux";
import appStore from "./utilits/appstore";
import Cart from "./Components/Cart";



const Applayout = () => {
  return (
    <Provider store={appStore}>
    <div className="app">
      <Header />
     <Outlet/>
    </div>
    </Provider>
  );
};

const app=createBrowserRouter([
  {
    path:"/",
    element:<Applayout/>,
    errorElement:<Error/>,
    children:[
      {
        path:"/",
        element:<Body/>,
      },
      {
        path:"/about",
        element:<About/>
      },
      {
        path:"/contact",
        element:<Contact/>,
      },
      {
        path:"/restaurant/:resid",
        element:<Resmenu/>,
      },
      {
        path:"/cart",
        element:<Cart/>,
      }
    ],
  },
 
]
)

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(

<RouterProvider router={app}/>
);
