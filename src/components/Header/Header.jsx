import React from "react";
import { MdOutlineDarkMode } from "react-icons/md";
import { MdOutlineLightMode } from "react-icons/md";
import { MdOutlineFileDownload } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { Button } from "antd";
import { useSelector, useDispatch } from "react-redux";
import {
  setDrawerOpen,
  setSelectedSection,
  setTheme,
} from "../../redux/reducer";
import cvFile from "../../assets/Sanjay_Saravanan.pdf";

import "./Header.css";

const Header = () => {
  const selectedSection = useSelector((state) => state.app.selectedSection);
  const theme = useSelector((state) => state.app.theme);

  const dispatch = useDispatch();

  const windowWidth = useSelector((state) => state.app.windowWidth);
  const drawerOpen = useSelector((state) => state.app.drawerOpen);
  return (
    <header className={`${theme === "Dark" ? "header dark-mode" : "header  light-mode"}`}>
      <div className="logo">
        {windowWidth < 900 ? (
          <GiHamburgerMenu
            size={30}
            className="hamburger"
            color={theme == "Dark" ? "white" : "black"}
            onClick={() => dispatch(setDrawerOpen({ drawerOpen: !drawerOpen }))}
          />
        ) : (
          <img
            src={theme === "Light" ? "/Logo.png" : "/logo_dark.png"}
            alt="Sanjay Logo"
            className="logo"
          ></img>
        )}
      </div>
      {windowWidth > 900 && (
        <div className="section">
          <div>
            <a
              className={
                selectedSection === "Home"
                  ? `active_item `
                  : `section_item ${
                      theme === "Dark" ? "dark-mode-text" : "light-mode-text"
                    } `
              }
              onClick={() =>
                dispatch(setSelectedSection({ selectedSection: "Home" }))
              }
            >
              Home
            </a>
            <a
              className={
                selectedSection === "Experience"
                  ? `active_item `
                  : `section_item ${
                      theme === "Dark" ? "dark-mode-text" : "light-mode-text"
                    } `
              }
              onClick={() =>
                dispatch(setSelectedSection({ selectedSection: "Experience" }))
              }
            >
              Experience
            </a>
            <a
              className={
                selectedSection === "Personal Projects"
                  ? `active_item `
                  : `section_item ${
                      theme === "Dark" ? "dark-mode-text" : "light-mode-text"
                    } `
              }
              onClick={() =>
                dispatch(setSelectedSection({ selectedSection: "Personal Projects" }))
              }
            >
              Personal Projects
            </a>
          </div>
        </div>
      )}

      <div className="resume">
        <div className="resume_container">
          {theme === "Light" ? (
            <MdOutlineDarkMode
              size={25}
              className="lightDarkMode"
              color={theme == "Dark" ? "rgb(34, 186, 151)" : "black"}
              onClick={() => dispatch(setTheme({ theme: "Dark" }))}
            />
          ) : (
            <MdOutlineLightMode
              size={25}
              className="lightDarkMode"
              color={theme == "Dark" ? "rgb(34, 186, 151)" : "black"}
              onClick={() => dispatch(setTheme({ theme: "Light" }))}
            />
          )}

          <a href={cvFile} download="Sanjay_Saravanan.pdf">
            <Button
              size="large"
              variant="outlined"
              icon={<MdOutlineFileDownload />}
              className="downloadBtn"
              iconPosition="end"
              style={{
                border: theme === "Dark" ? "1px solid rgb(34, 186, 151)" : "1px solid black",
                color: theme === "Dark" ? "rgb(34, 186, 151)" : "#000",
                backgroundColor: theme === "Dark" ? "#060e36" : "#fff",
                cursor: "pointer !important",  
              }}
            >
              Download CV
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
