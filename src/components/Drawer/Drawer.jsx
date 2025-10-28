import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedSection, setDrawerOpen } from "../../redux/reducer";
import "./drawer.css";
const Drawer = () => {
  const dispatch = useDispatch();
  const selectedSection = useSelector((state) => state.app.selectedSection);

  const theme = useSelector((state) => state.app.theme);
  return (
    <div className={`drawer ${theme === "Dark" ? "dark-mode" : "light-mode"}`}>
      <div
        className={
          selectedSection === "Home"
            ? "active_item"
            : `section_item ${
                theme === "Dark" ? "dark-mode-text" : "light-mode-text"
              } `
        }
        onClick={() => {
          dispatch(setSelectedSection({ selectedSection: "Home" }));
          dispatch(setDrawerOpen({ drawerOpen: false }));
        }}
      >
        Home
      </div>
      <div
        className={
          selectedSection === "Experience"
            ? "active_item"
            : `section_item ${
                theme === "Dark" ? "dark-mode-text" : "light-mode-text"
              } `
        }
        onClick={() => {
          dispatch(setSelectedSection({ selectedSection: "Experience" }));
          dispatch(setDrawerOpen({ drawerOpen: false }));
        }}
      >
        Experience
      </div>
      <a
        className={
          selectedSection === "Personal Projects"
            ? "active_item"
            : `section_item ${
                theme === "Dark" ? "dark-mode-text" : "light-mode-text"
              } `
        }
        onClick={() => {
          dispatch(
            setSelectedSection({ selectedSection: "Personal Projects" }),
          );
          dispatch(setDrawerOpen({ drawerOpen: false }));
        }}
      >
        Personal Projects
      </a>
    </div>
  );
};

export default Drawer;
