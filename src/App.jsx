import React, { useEffect } from "react";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import { Footer } from "./components/Footer/Footer";
import Drawer from "./components/Drawer/Drawer";
import { setWindowWidth } from "./redux/reducer";
import { useSelector, useDispatch } from "react-redux";
import ProfessionalProjects from "./components/Projects/Experience";
import PersonalProjects from "./components/Projects/PersonalProjects";
import Experience from "./components/Projects/Experience";

const App = () => {

  const dispatch = useDispatch()

  const windowWidth = useSelector((state) => state.app.windowWidth)
  const drawerOpen = useSelector((state) => state.app.drawerOpen)

  const selectedSection = useSelector((state) => state.app.selectedSection);

  useEffect(() => {
    const handleResize = () => {
      dispatch(setWindowWidth({windowWidth: window.innerWidth}))
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("load", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize);
       window.removeEventListener("load", handleResize);
    };
  }, []);

  const activeSection = () => {
    switch(selectedSection){
      case "Home":
        return <Home />
      
      case "Experience":
        return <Experience />

      case "Personal Projects":
        return <PersonalProjects />
    }
  }
  return (
    <div data-theme="dark">
      <Header />
      {windowWidth < 900 && drawerOpen && <Drawer />}
      {activeSection()}
      <Footer />
    </div>
  );
};

export default App;
