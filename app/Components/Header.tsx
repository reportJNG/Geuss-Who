"use client";

import { useContext } from "react";
import styles from "./Header.module.css";
import { ThemeContext } from "./ThemeProvider";
import { FiMoon, FiSun } from "react-icons/fi";
import Image from "next/image";

export default function Header() {
  const themeContext = useContext(ThemeContext);
  if (!themeContext) return null;

  const { theme, setTheme } = themeContext;

  return (
    <div className={styles.container}>
      
      <div className={styles.leftscreen}>
        {/* logo */}
        <Image alt="logo" width={100} height={60} src={'https://res.cloudinary.com/teepublic/image/private/s--f0aBiKgS--/t_Resized%20Artwork/c_fit,g_north_west,h_954,w_954/co_191919,e_outline:48/co_191919,e_outline:inner_fill:48/co_ffffff,e_outline:48/co_ffffff,e_outline:inner_fill:48/co_bbbbbb,e_outline:3:1000/c_mpad,g_center,h_1260,w_1260/b_rgb:eeeeee/c_limit,f_auto,h_630,q_auto:good:420,w_630/v1512791228/production/designs/2156237_1.jpg'} className={styles.logo}/>
      </div>

      
      

      {/* RIGHT BUTTONS */}
      
      
      <div className={styles.rightscreen}>
      <button className={styles.prof} onClick={()=>window.open('https://remalihamza.vercel.app/','_blank')}>
      <i className="fi fi-br-user"></i>
      </button>
      <button className={styles.git}  onClick={()=>window.open('https://github.com/reportJNG','_blank')}>  
      <i className="fi fi-brands-github"></i>
      </button>
       <button className={styles.insta} onClick={()=>window.open('https://www.instagram.com/re_hamza_0/','_blank')}>  
      <i className="fi fi-brands-instagram"></i>
      </button>

      <button
          className={theme === "light" ? "lightbtn" : "darkbtn"}
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? <FiMoon /> : <FiSun />}
        </button>
      </div>
    </div>
  );
}
