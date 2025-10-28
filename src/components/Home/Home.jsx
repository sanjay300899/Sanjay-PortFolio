import React, { useState, useEffect } from "react";
import { MdWavingHand } from "react-icons/md";
import { SiMui } from "react-icons/si";
import { SiTensorflow } from "react-icons/si";
import { GiArtificialIntelligence } from "react-icons/gi";
import { Si365Datascience } from "react-icons/si";
import { Typewriter } from "react-simple-typewriter";
import { Button, Tabs } from "antd";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { TbBrandJavascript, TbSql } from "react-icons/tb";
import { RiReactjsFill } from "react-icons/ri";
import { SiRedux } from "react-icons/si";
import { FaPython } from "react-icons/fa";
import { SiDjango } from "react-icons/si";
import { GrMysql } from "react-icons/gr";
import { BiLogoPostgresql } from "react-icons/bi";
import { SiPytorch } from "react-icons/si";
import { SiAntdesign } from "react-icons/si";
import { useSelector } from "react-redux";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { RiInstagramFill } from "react-icons/ri";
import Card from "@mui/material/Card";
import "./Home.css";
import "../Footer/Footer.css"

const Home = () => {
  const colors = ["#eb4034", "#e3e64e", "#e64e81", "#4e53e6", "#49bf6a"];
  const theme = useSelector((state) => state.app.theme);

  const { TabPane } = Tabs;

  const [randomcolor, setRandomColor] = useState(0);
  const windowWidth = useSelector((state) => state.app.windowWidth);

  useEffect(() => {
    const interval = setInterval(() => {
      setRandomColor(colors[Math.floor(Math.random() * colors.length)]);
    }, 1100);

    return () => {
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  let skills = [
    {
      icon: <FaHtml5 color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon" />,
      name: "HTML5",
    },
    {
      icon: (
        <FaCss3Alt color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon" />
      ),
      name: "CSS3",
    },
    {
      icon: (
        <TbBrandJavascript
          color={theme === "Dark" ? "#fff" : "#0c4e85"}
          size={40}
          className="skillIcon"
        />
      ),
      name: "Javascript",
    },
    {
      icon: (
        <SiAntdesign color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon" />
      ),
      name: "Ant Design",
    },
    {
      icon: <SiMui color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon"/>,
      name: "Material UI",
    },
    {
      icon: <RiTailwindCssFill color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon"/>,
      name: 'Tailwind CSS'
    },
    {
      icon: (
        <RiReactjsFill
          color={theme === "Dark" ? "#fff" : "#0c4e85"}
          size={40}
          className="skillIcon"
        />
      ),
      name: "React.js",
    },
    {
      icon: <SiRedux color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon" />,
      name: "Redux.js",
    },
    {
      icon: (
        <FaPython color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon" />
      ),
      name: "Python",
    },
    {
      icon: (
        <SiDjango color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon" />
      ),
      name: "Django",
    },
    {
      icon: <GrMysql color={theme === "Dark" ? "#fff" : "#0c4e85"} size={40} className="skillIcon"/>,
      name: "MySQL",
    },
    {
      icon: (
        <BiLogoPostgresql
          color={theme === "Dark" ? "#fff" : "#0c4e85"}
          size={40}
          className="skillIcon"
        />
      ),
      name: "PostgreSql",
    },
  ];

  skills = [...skills, ...skills];

  const [activeKey, setActiveKey] = useState(1);


  const wordDescription = [
    {
      whatIDid: [
        "Spearheaded the end-to-end development of UniBack, a full-stack backup management solution for ...600+ network devices using React.js for the front end and Django for the back end",
        "Leveraged Ant Design to enforce UI consistency and reduce front-end development time by up to 30% through component reuse and design standardization",
        "Architected global state management with Redux Toolkit and optimized asynchronous API calls using Redux Thunk",
        "Developed backend APIs using Django Rest Framework and integrated Swagger for auto-generated documentation",
        "Engineered server-side pagination on key API endpoints, reducing average response times",
        "Developed a Python-based tool by converting an existing Bash script to simulate DDoS attacks for system performance evaluation"
      ],
      skills: [
        "HTML5",
        "CSS3",
        "Javascript",
        "Python",
        "React.js",
        "Redux.js",
        "Django",
        "Redux ToolKit",
        "Redux Thunk",
        "Ant Design (UI) Libray",
      ],
    },
    {
      content:
        "During my internship, I actively worked with monitoring tools including Grafana, Prometheus, and Telegraf, while enhancing my skills in web and backend development through training in HTML, CSS, JavaScript, Python, and Django.",
      whatIDid: [
       "Implemented key front-end components for an in-house inventory management system handling 200+ network devices, utilizing HTML, CSS, and JavaScript",
       "Architected the front-end by migrating from legacy code to React.js—reducing Time and integrated with Azure OAuth (PKCE) for SSO login",
      "Transitioned to Redux Toolkit for global state management, minimizing state-related bugs and enhancing overall reliability",
      "Collaborated with backend teams to implement business logic using Django function-based views, reducing execution time of critical operations by up to 30% and enhancing overall backend performance",
      "Automated 5+ routine tasks and built a Python-based certificate renewal system for network devices, reducing manualeffort by 60% and saving 2 hours per device, resulting in a 95% boost in operational efficiency",
      ],
      skills: ["HTML5", "CSS3", "Javascript", "Python", "React.js", "Redux.js"],
    },
    {
      content:
        "During my internship, I actively worked with monitoring tools including Grafana, Prometheus, and Telegraf, while enhancing my skills in web and backend development through training in HTML, CSS, JavaScript, Python, and Django.",
      whatIDid: [
        "Designed and implemented a custom Grafana dashboard for real-time server monitoring.",
        "Configured Prometheus and Telegraf to collect and visualize critical server metrics.",
        "Tracked and analyzed CPU utilization, memory usage, disk usage, and other performance parameters to ensure system reliability.",
        "Optimized dashboard layouts and alerts to provide actionable insights for the operations team.",
        "Collaborated with the team to identify performance bottlenecks and improve server efficiency.",
        "Developed Python scripts to automate routine tasks, improving efficiency and reducing manual effort.",
      ],
      skills: ["Python", "Grafana"],
    },
  ];


  return (
    <div className={`home ${theme === "Dark" ? "dark-mode" : "light-mode"}`}>
      <section className="hero">
        <div
          className={`greeting ${theme === "Dark" ? "dark-mode-text" : "light-mode-text"
            }`}
        >
          Hello{" "}
          <span style={{ margin: "5px" }}>
            <MdWavingHand size={25} color="orange" className="hand" />
          </span>
        </div>
        <div
          className={`name ${theme === "Dark" ? "dark-mode-text" : "light-mode-text-hero"
            }`}
        >
          I am Sanjay <span style={{ color: randomcolor }}>S</span>
        </div>
        <div className="designation">FULL STACK DEVELOPER (React.js and Django)</div>

        <div
          className={`typewriter ${theme === "Dark" ? "dark-mode-skills" : "light-mode-text-hero"
            }`}
        >
          <Typewriter
            words={[
              "HTML5",
              "CSS3",
              "TailWind CSS",
              "JavaScript",
              "React.js",
              "Redux.js",
              "Python",
              "Django",
              "SQL",
              "Django RestFramework"
            ]}
            loop={5}
            cursor
            cursorStyle="_"
            cursorBlinking
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={700}
          />
        </div>
        <Button
          className="connect"
          size="large"
          variant="outlined"
          style={{
            border:
              theme === "Dark"
                ? "1px solid rgb(34, 186, 151)"
                : "1px solid black",
            color: theme === "Dark" ? "rgba(190, 196, 195, 1)" : "#000",
            backgroundColor: theme === "Dark" ? "#0b1234ff" : "#fff",
          }}
        >
          Connect !
        </Button>
      </section>
      <section className="aboutMe">
        <img src="/AboutAvatar.png" alt="aboutme" className="aboutavatar"></img>
        <div className={`about_content`}>
          <h1
            className={`${theme === "Dark"
              ? "dark-mode-text-about"
              : "light-mode-text-about"
              }`}
          >
           ABOUT <span style={{ color: "rgb(16, 153, 149)"}}>ME</span>
          </h1>
          <p
            className={
              theme === "Dark"
                ? "dark-mode-text-about"
                : "light-mode-text-about"
            }
          >
          Results-driven Full Stack Developer with <span style={{ color: "#34d4e3" }}>4+ years</span> of experience designing and developing scalable web applications using <span style={{ color: "#34d4e3" }}>React.js</span> and <span style={{ color: "#34d4e3" }}>Django</span>. Skilled in building dynamic front-end interfaces and robust back-end systems with <span style={{ color: "#34d4e3" }}>Python</span>. Passionate about delivering seamless user experiences through clean, efficient, and maintainable code.
          </p>
        </div>
      </section>
      <section className={`skills`}>
        <h1
          className={
            theme === "Dark" ? "dark-mode-text-about" : "light-mode-text-about"
          }
        >
          MY <span style={{ color: "rgb(16, 153, 149)" }}>TECH </span>STACK
        </h1>
        <div className="skill_row_container">
          <div className="skill_row">
            {skills.map((skill, index) => {
              return (
                <div
                  key={index}
                  className="skill_col skillIcon"
                  style={{
                    color: theme === "Dark" ? "#fff" : "#0c4e85",
                    fontSize: 20,
                  }}
                >
                  {skill.icon}
                  <p >{skill.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="experience">
        <h1
          style={{ textAlign: "center" }}
          className={
            theme === "Dark" ? "dark-mode-text-about" : "light-mode-text-about"
          }
        >
          <span style={{ color: "rgb(16, 153, 149)" }}>EXPERIENCE</span> SO FAR
        </h1>

        <div className={windowWidth < 800 ? "tabColumn" : "tabContent"}>
          <div className="tabLeft">
            <div
              className={`tabItem ${theme === "Dark" ? "exp_card_dark" : "exp_card_light"
                }`}
              style={{
                height: 150,
                padding: 20,
                width: windowWidth > 800 && windowWidth <1100 ? 300 : windowWidth < 800 ? 383 : 400,
                border: "1px solid rgb(122, 200, 150)",
                borderLeft:
                  activeKey === 1
                    ? theme === "Light"
                      ? "4px solid rgb(50, 117, 134)"
                      : "4px solid rgb(51, 242, 147)"
                    : null,
              }}
              title={null}
              onMouseEnter={() => setActiveKey(1)}
            >
              <h2
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                SOFTWARE DEVELOPMENT ENGINEER 2
              </h2>
              <h3
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                Comcast India Engineering Center
              </h3>
              <h3
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                {" "}
                April 2023 - Present
              </h3>
            </div>
            {activeKey === 1 && windowWidth < 800 && (
              <div className="tabRight_each">
                <div
                  style={{
                    height: "auto",
                    width: 383,
                    padding: 20,
                    borderRadius: 10,
                    border: "1px solid rgb(122, 200, 150)",
                  }}
                  className={`tabRight_each ${theme === "Dark"
                    ? "exp_card_each_dark"
                    : "exp_card_each_light"
                    }`}
                >
                  <h3 style={{ color: theme === "Dark" ? "white" : null }}>
                    What I Did ?
                  </h3>
                  <ul style={{ color: theme === "Dark" ? "white" : null }}>
                    {wordDescription[activeKey - 1].whatIDid?.map((task) => {
                      return <li>{task}</li>;
                    })}
                  </ul>
                  <h3 style={{ color: theme === "Dark" ? "white" : null }}>
                    Skills
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      textWrap: "wrap",
                      flexWrap: "wrap",
                    }}
                  >
                    {wordDescription[activeKey - 1].skills?.map((skill) => {
                      return (
                        <div
                          style={{
                            
                            border:
                              theme === "Dark"
                                ? "1.5px solid rgb(244, 245, 246)"
                                : "1.5px solid black",
                            borderRadius: 15,
                            padding: 8,
                            cursor: 'pointer',
                            color:
                              theme === "Dark" ? "white" : "black",
                            margin: 10,
                          }}
                          className="skill"
                        >
                          {skill}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
            <div
              className={`tabItem ${theme === "Dark" ? "exp_card_dark" : "exp_card_light"
                }`}
              style={{
                height: 150,
                width: windowWidth > 800 && windowWidth <1100 ? 300 : windowWidth < 800 ? 383 : 400,
                padding: 20,
                borderRadius: 10,
                borderLeft:
                  activeKey === 2
                    ? theme === "Light"
                      ? "4px solid rgb(50, 117, 134)"
                      : "4px solid rgb(51, 242, 147)"
                    : null,
                alignItems: windowWidth < 1100 ? "center" : "left",
              }}
              onMouseEnter={() => setActiveKey(2)}
            >
              <h2
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                SOFTWARE ENGINEER 1
              </h2>
              <h3
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                Comcast India Engineering Center
              </h3>
              <h3
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                Jul 2021 - April 2022
              </h3>
            </div>
            {activeKey === 2 && windowWidth < 800 && (
              <div className="tabRight_each" style={{ marginBottom: 40, borderRadius: 10 }}>
                <div
                  style={{
                    height: "auto",
                    width: 383,
                    padding: 20,
                    borderRadius: 10
                  }}
                  className={`tabRight_each ${theme === "Dark"
                    ? "exp_card_each_dark"
                    : "exp_card_each_light"
                    }`}
                >
                  <h3 style={{ color: theme === "Dark" ? "white" : null }}>
                    What I Did ?
                  </h3>
                  <ul style={{ color: theme === "Dark" ? "white" : null }}>
                    {wordDescription[activeKey - 1].whatIDid?.map((task) => {
                      return <li>{task}</li>;
                    })}
                  </ul>
                  <h3 style={{ color: theme === "Dark" ? "white" : null }}>
                    Skills
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",

                      flexWrap: "wrap",
                    }}
                  >
                    {wordDescription[activeKey - 1].skills?.map((skill) => {
                      return (
                        <div
                          style={{
                            border:
                              theme === "Dark"
                                ? "1.5px solid rgb(244, 245, 246)"
                                : "1.5px solid black",
                            borderRadius: 15,
                            padding: 8,
                            cursor: 'pointer',
                            color:
                              theme === "Dark" ? "white" : "black",
                            margin: 10,
                          }}
                          className="skill"
                        >
                          {skill}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
            <div
              className={`tabItem ${theme === "Dark" ? "exp_card_dark" : "exp_card_light"
                }`}
              style={{
                height: 150,
                padding: 20,
                borderRadius: 10,
                width: windowWidth > 800 && windowWidth <1100 ? 300 : windowWidth < 800 ? 383 : 400,
                borderLeft:
                  activeKey === 3
                    ? theme === "Light"
                      ? "4px solid rgb(50, 117, 134)"
                      : "4px solid rgb(51, 242, 147)"
                    : null,
                alignItems: windowWidth < 1100 ? "center" : "left",
              }}
              onMouseEnter={() => setActiveKey(3)}
            >
              <h2
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                Internship
              </h2>
              <h3
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                Comcast India Engineering Center
              </h3>
              <h3
                className={
                  theme === "Dark"
                    ? "dark-mode-text-about"
                    : "light-mode-text-about"
                }
              >
                Jan 2021 - June 2022
              </h3>
            </div>
            {activeKey === 3 && windowWidth < 800 && (
              <div
                className="tabRight_each"
                style={{ marginBottom: 10, borderRadius: 10 }}
              >
                <div
                  style={{
                    height: "auto",
                    width: 383,
                    padding: 20,
                    borderRadius: 10
                  }}
                  className={`tabRight_each ${theme === "Dark"
                    ? "exp_card_each_dark"
                    : "exp_card_each_light"
                    }`}
                >
                  <h3 style={{ color: theme === "Dark" ? "white" : null }}>
                    What I Did ?
                  </h3>
                  <ul style={{ color: theme === "Dark" ? "white" : null }}>
                    {wordDescription[activeKey - 1].whatIDid?.map((task) => {
                      return <li>{task}</li>;
                    })}
                  </ul>
                  <h3 style={{ color: theme === "Dark" ? "white" : null }}>
                    Skills
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      flexWrap: "wrap",
                    }}
                  >
                    {wordDescription[activeKey - 1].skills?.map((skill) => {
                      return (
                        <div
                          style={{
                            border:
                              theme === "Dark"
                                ? "1.5px solid rgb(244, 245, 246)"
                                : "1.5px solid black",
                            cursor: 'pointer',
                            borderRadius: 15,
                            padding: 8,
                            color:
                              theme === "Dark" ? "white" : "black",
                            margin: 10,
                          }}
                          className="skill"
                        >
                          {skill}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
          {windowWidth > 800 && (
            <div className="tabRight" style={{ marginBottom: 70 }}>
              <div
                style={{
                  height: windowWidth > 800 & windowWidth < 1100 ? 800 : 565,
                  width: windowWidth > 800 & windowWidth < 1100 ? 400 : 600,
                  top: 16,
                  padding: 20,
                  border: "1px solidrgb(112, 203, 141)",
                  
                }}
                className={`${theme === "Dark" ? "exp_card_dark" : "exp_card_light"
                  }`}
              >
                <h3 style={{ color: theme === "Dark" ? "white" : null }}>
                  What I Did ?
                </h3>
                <ul style={{ color: theme === "Dark" ? "white" : null }}>
                  {wordDescription[activeKey - 1].whatIDid?.map((task) => {
                    return <li>{task}</li>;
                  })}
                </ul>
                <h3>Skills</h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    marginBottom: 30,
                    flexWrap: "wrap",
                  }}
                >
                  {wordDescription[activeKey - 1].skills?.map((skill) => {
                    return (
                      <div
                        style={{
                          border:
                            theme === "Dark"
                              ? "1.5px solid rgb(244, 245, 246)"
                              : "1px solid black",
                          borderRadius: 15,
                          padding: 8,
                          cursor: 'pointer',
                          color:
                            theme === "Dark" ? "white" : "black",
                          margin: 10,
                        }}
                        className="skill"
                      >
                        {skill}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      <section>
          <div
        className={`footer_connect ${
          theme === "Dark" ? "dark-mode" : "light-mode"
        }`}
      >
        <h1 className={theme === "Dark" ? "dark-mode-text" : "light-mode-text"}>
          <span style={{ color: "rgb(16, 153, 149)"}}>CONNECT</span> WITH ME
        </h1>
        <h3 className={theme === "Dark" ? "dark-mode-text" : "light-mode-text"}>
          🚀 Let’s build, brainstorm, and grow — your feedback makes the journey brighter!
        </h3>
        <div className="social_connect">
          <a
            href="https://www.linkedin.com/in/sanjay-saravanan/"
            target="_blank"
          >
            <FaLinkedin
               size={windowWidth < 500 ? 15 : 25}
              className="icon"
              color={theme === "Dark" ? "white" : "rgb(17, 57, 103)"}
            />
          </a>
          <a href="https://github.com/sanjay250899" target="_blank">
            <FaGithub  size={windowWidth < 500 ? 15 : 25} className="icon"  color={theme === "Dark" ? "white" : "rgb(17, 57, 103)"} />
          </a>
          <a href="tel:+917598829114" target="_blank">
            <FaPhoneAlt  size={windowWidth < 500 ? 15 : 25} className="icon"  color={theme === "Dark" ? "white" : "rgb(17, 57, 103)"} />
          </a>
          <a href="mailto:ssanjaynkl1999@gmail.com" target="_blank">
            <IoMdMail  size={windowWidth < 500 ? 15 : 25} className="icon"  color={theme === "Dark" ? "white" : "rgb(17, 57, 103)"} />
          </a>
          <a href="https://www.instagram.com/Sanjay_25_08/" target="_blank">
            <RiInstagramFill
              size={windowWidth < 500 ? 15 : 25}
              className="icon"
              color={theme === "Dark" ? "white" : "rgb(17, 57, 103)"}
            />
          </a>
        </div>
      </div>
      </section>
    </div>
  );
};

export default Home;