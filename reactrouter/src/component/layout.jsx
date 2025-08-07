import React from "react";
import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import { Outlet } from "react-router-dom";
function Layout(params) {
    return(
        <div>
            <Header/> 
            <Outlet/>
            <Footer/>
        </div>
        
        
    );
}
export default Layout;