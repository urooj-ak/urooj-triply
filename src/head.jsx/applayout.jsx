import { Headers } from "./ui.jsx/header";
import { Footers } from "./ui.jsx/footer";
import { Outlet } from "react-router-dom";


export const AppLayout=()=>{
    return(
    <>
    <Headers />
    <Outlet/>
    <Footers/>
    </>
    );
};