import {LOGO_URL} from "../utilits/links"
import { useState } from "react";
import { Link } from "react-router-dom";
import Useonline from "../utilits/Useonline";
import { useSelector } from "react-redux";

const Header = () => {
    const[loginele,setlogin]=useState("login")
    const online=Useonline();
    const cartItems = useSelector((store) => store.cart.items);
    return (
        <div className="flex justify-between shadow-lg bg-pink-50">
            <div className="w-40">
                <img
                    className="logo"
                    src={LOGO_URL}
                    alt=""
                />
            </div>
            <div className="flex items-center">
                <ul className="flex p-10">
                    <li className="px-8">
                        onlinestatus:{online?"online✅":"not🔴"}
                    </li>
                    <li className="px-7">
                    <Link to="./">home</Link></li>
                    <li className="px-7">
                      <Link to="./about"> About Us</Link> </li>
                    <li className="px-7">
                    <Link to="./contact"> contact</Link></li>
                    <li className="px-7">
                        <Link to="/cart">Cart-({cartItems.length})</Link> </li>
                    <li className="px-7">
                        <button className="login_btn" onClick={()=>{
                            // {console.log("login")}
                           loginele=="login"?setlogin("logout"):setlogin("login")
                            
                        }}>{loginele}</button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Header;
