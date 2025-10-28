import React from "react";
import { useSelector } from "react-redux";
import "./Footer.css";
export const Footer = () => {
  const theme = useSelector((state) => state.app.theme);
  return (
    <div>
      <footer className={theme === "Dark" ? "dark-mode" : "light-mode"}>
        <span
          className={theme === "Dark" ? "dark-mode-text" : "light-mode-text"}
        >
          Designed & Developed by
        </span>{" "}
        <span className="footer_name">Sanjay S</span>
      </footer>
    </div>
  );
};
