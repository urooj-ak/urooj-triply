import { createBrowserRouter, RouterProvider} from "react-router-dom";
import { AppLayout } from "./head.jsx/applayout";
import{Home} from "./components/home";
import{About} from "./components/about";
import{Contact} from "./components/contact";
import{Country} from "./components/country";
import { ErrorPage } from "./head.jsx/ui.jsx/error";
import "./App.css";

const router= createBrowserRouter([
  {
    path:"/",
    element:<AppLayout/>,
    errorElement:<ErrorPage/>,
    children:[
    {
    path:"/",
    element:<Home/>
  },
  {
    path:"about",
    element:<About/>
  },
  {
    path:"contact",
    element:<Contact/>
  },
 
],
  },
]);



const App=()=>{
  return (
  <RouterProvider router={router}/>

  );
  
}; 
export default App;