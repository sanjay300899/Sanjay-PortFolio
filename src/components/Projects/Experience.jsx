import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { TbWorld } from "react-icons/tb";
import { FaLinkedin } from "react-icons/fa";
import { FaExpeditedssl } from "react-icons/fa";
import { useSelector } from "react-redux";

import "./Projects.css";

const Experience = () => {
  const [accordianIndex, setAccordianIndex] = useState(null);
  const [subaccordianIndex, setSubAccordianIndex] = useState(null);

  const toggleAccordion = (index) => {
    setAccordianIndex((prev) => (prev === index ? null : index));
  };

  const togglesubaccordian = (index) => {
    setSubAccordianIndex((prev) => (prev === index ? null : index));
  };

  const theme = useSelector((state) => state.app.theme);

  return (
    <div
      className={`projects_container ${theme === "Dark" ? "dark-mode dark-mode-text" : "light-mode light-mode-text"}`}
    >
      <div className="exp_card_title">
        <span style={{ color: "rgb(16, 153, 149)" }}>EVOLUTION </span>AS A{" "}
        <span style={{ color: "rgb(16, 153, 149)" }}>FULL STACK </span>
        DEVELOPER
      </div>
      <div className="exp_card_content_summary">
        As a Full Stack Developer, I design and build scalable, high-performance
        web applications that deliver seamless user experiences. My work spans
        both front-end and back-end technologies, ensuring clean architecture,
        efficient APIs, and responsive interfaces.
        <div
          style={{ color: "#1a1e2eff", marginTop: 20 }}
          className={`${theme === "Dark" ? "dark-mode dark-mode-text" : "light-mode light-mode-text"}`}
        >
          <b>
            Explore my professional growth below — from 👨‍💻 Intern to 🧩 Software
            Engineer I to ⚡ Software Engineer II.
          </b>
        </div>
      </div>
      <div className="sde2_container">
        <div className="sde2_title">
          SOFTWARE DEVELOPMENT ENGINEER II
          <IoIosArrowDown
            size={30}
            style={{ float: "right", top: 50, cursor: "pointer" }}
            onClick={() => toggleAccordion(0)}
          />
        </div>
        <div className="company">
          <div
            className={`company_title ${theme === "Dark" ? "dark-mode dark-mode-text" : "light-mode"}`}
          >
            COMCAST INDIA ENGINEERING CENTER
          </div>
          <a href="https://corporate.comcast.com/" target="_blank">
            <TbWorld
              size={25}
              style={{ marginTop: 4 }}
              color={theme === "Dark" ? "#fff" : "#1a1e2eff"}
              className="icon_company"
            />
          </a>
          <a href="https://www.linkedin.com/company/comcast/" target="_blank">
            <FaLinkedin
              size={25}
              style={{ marginTop: 4 }}
              color={theme === "Dark" ? "#fff" : "#1a1e2eff"}
              className="icon_company"
            />
          </a>
        </div>
        <div className="Timeline">April 2023 to Present</div>
        <div className="company_content">
          Comcast Corporation is one of the world’s leading media,
          entertainment, and technology companies. Headquartered in
          Philadelphia, Pennsylvania, Comcast operates primarily through three
          businesses — Comcast Cable (Xfinity), NBCUniversal, and Sky. The
          company provides high-speed internet, video, voice, and streaming
          services to millions of customers globally.
          <br />
          <br />
          Being a Full Stack Developer and Automation Specialist, I’ve worked
          across the stack to deliver efficient and scalable solutions:
          <div>
            🎨 <b>Frontend:</b> Crafted responsive, interactive UIs using{" "}
            <b>React.js</b> for a seamless user experience.
          </div>{" "}
          <div>
            🧩 <b>Backend:</b> Built and optimized <b>RESTful APIs</b> with{" "}
            <b>Django Rest Framework</b> to ensure robust data communication.
          </div>{" "}
          <div>
            🤖 <b>Automation:</b> Developed{" "}
            <b>Python-based automation scripts</b> to minimize manual tasks and
            enhance productivity.
          </div>
          <p className="discover">
            {" "}
            🔍 "Discover the associated projects — Click to expand!"
          </p>
        </div>
        {accordianIndex === 0 && (
          <div
            className={`sde2_projects ${theme === "Dark" ? "dark-mode-text" : "light-mode"} `}
          >
            <div
              className={`project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
            >
              Uniback (Frontend and the Backend)
              <IoIosArrowDown
                size={30}
                style={{
                  float: "right",
                  top: 50,
                  right: 50,
                  cursor: "pointer",
                }}
                onClick={() => togglesubaccordian("00")}
              />
              <div
                className={`about_project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
              >
                Uniback is an internal application developed to perform the
                configuration backups of network Devices as a replacement for
                third-party tools and saving 100$ annually, now supporting 650 +
                network devices
              </div>
              {subaccordianIndex === "00" && (
                <div
                  className={`project_individual ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                >
                  <ul>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Being a{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Full Stack Developer and Single FrontEnd Developer in my
                        team
                      </span>
                      , my responsibility involves contribution to FrontEnd
                      Design and Development of{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        15+ modules
                      </span>{" "}
                      including Dashboards, Backup Job Components using Antd
                      Design for UI Consistentcy for the modules including
                      Modals, Table etc.
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Implemented the global State management using{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Redux Tool Kit
                      </span>
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Utilized
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        {" "}
                        Redux Thunk{" "}
                      </span>
                      for the Asynchirnous API calls
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Implemented OAuth authentication using{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        MSAL{" "}
                      </span>
                      library for the internal Access
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Developed the BackEnd APIs using{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        {" "}
                        Django Rest Framework
                      </span>{" "}
                      and the Swagger Documentation for API information
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Developed the POC on the Robust BackEnd API Authentication
                      using{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Azure Id Token
                      </span>
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Implemented the{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        View and downloadable
                      </span>{" "}
                      Backup File Custom component for the Backup Files
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Implemented{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        pagination and search filter functionality
                      </span>{" "}
                      across both frontend and backend to ensure faster UI
                      rendering and optimized API responses.
                    </li>
                  </ul>
                </div>
              )}
            </div>
            <div className="project_seperator"></div>
            <div
              className={`project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
            >
              Secure Config (FrontEnd)
              <IoIosArrowDown
                size={30}
                style={{
                  float: "right",
                  top: 50,
                  right: 50,
                  cursor: "pointer",
                }}
                onClick={() => togglesubaccordian("01")}
              />
              <div
                className={`about_project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
              >
                Secure Config, a remediation tool that automatically identifies
                and corrects non-compliant VM slugs, maintaining uniform
                configuration standards across environments.
              </div>
              {subaccordianIndex === "01" && (
                <div
                  className={`project_individual ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                >
                  <ul>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Being a{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Frontend Developer
                      </span>
                      , my responsibility involves contribution to the UI design
                      and development of{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Secure Config
                      </span>
                      , implementing{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        2 key modules
                      </span>{" "}
                      focused on fetching non-compliant slugs and performing
                      automated remediation.
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Implemented the global State management using{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Redux Tool Kit
                      </span>
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Utilized
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        {" "}
                        Redux Thunk{" "}
                      </span>
                      for the Asynchirnous API calls
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Implemented OAuth authentication using{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        MSAL{" "}
                      </span>
                      library for the internal Access
                    </li>
                  </ul>
                </div>
              )}
            </div>
            <div className="project_seperator"></div>

            <div
              className={`project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
            >
              SSL CERTIFICATE RENEWAL AUTOMATION - GIGAMON
              <IoIosArrowDown
                size={30}
                style={{
                  float: "right",
                  top: 50,
                  right: 50,
                  cursor: "pointer",
                }}
                onClick={() => togglesubaccordian("02")}
              />
              <div
                className={`about_project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                style={{
                  display: "flex",
                  flexdirection: "row",
                  justifyContent: "start",
                  alignItems: "center",
                }}
              >
                Expired certificates often cause services to become inaccessible
                because browsers, APIs, and network devices block connections to
                insecure endpoints.
              </div>
              {subaccordianIndex === "02" && (
                <div
                  className={`project_individual ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                >
                  <ul>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Engineered a Python-based automation solution to handle{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        SSL certificate generation and renewal{" "}
                      </span>
                      for{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        ...100+
                      </span>{" "}
                      Gigamon devices, integrating secure key management and
                      API-driven deployment. Reduced manual renewal time from 1
                      day to{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        3 minutes per device
                      </span>
                      , ensuring scalable and error-free certificate management
                      across{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        100+ devices
                      </span>
                      .
                    </li>
                  </ul>
                </div>
              )}
            </div>
            <div className="project_seperator"></div>
            <div
              className={`project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
            >
              DDOS SIMUlATION USiNG PYTHON
              <IoIosArrowDown
                size={30}
                style={{
                  float: "right",
                  top: 50,
                  right: 50,
                  cursor: "pointer",
                }}
                onClick={() => togglesubaccordian("03")}
              />
              <div
                className={`about_project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                style={{
                  display: "flex",
                  flexdirection: "row",
                  justifyContent: "start",
                  alignItems: "center",
                }}
              >
                Conducted controlled DDoS simulation tests in an isolated lab
                environment to validate network resilience and mitigation
                strategies.
              </div>
              {subaccordianIndex === "03" && (
                <div
                  className={`project_individual ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                >
                  <ul>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Developed a{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Scapy-driven Python script{" "}
                      </span>{" "}
                      to simulate
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        {" "}
                        14 controlled DDoS attack scenarios
                      </span>{" "}
                      within an{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        isolated lab environment
                      </span>
                      , enabling repeatable testing of network and appliance
                      resilience. Scenarios included common volumetric and
                      protocol- / application-layer patterns (e.g., SYN/ACK
                      floods, UDP/ICMP floods, HTTP GET/POST floods,
                      fragmented-packet floods, connection-table exhaustion,
                      amplification-style tests, Slowloris-like behavior, etc.).
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="sde2_container">
        <div className="sde2_title">
          SOFTWARE DEVELOPMENT ENGINEER I
          <IoIosArrowDown
            size={30}
            style={{ float: "right", top: 50, cursor: "pointer" }}
            onClick={() => toggleAccordion(1)}
          />
        </div>
        <div className="company">
          <div
            className={`company_title ${theme === "Dark" ? "dark-mode dark-mode-text" : "light-mode"}`}
          >
            COMCAST INDIA ENGINEERING CENTER
          </div>
          <a href="https://corporate.comcast.com/" target="_blank">
            <TbWorld
              size={25}
              style={{ marginTop: 4 }}
              color={theme === "Dark" ? "#fff" : "#1a1e2eff"}
              className="icon_company"
            />
          </a>
          <a href="https://www.linkedin.com/company/comcast/" target="_blank">
            <FaLinkedin
              size={25}
              style={{ marginTop: 4 }}
              color={theme === "Dark" ? "#fff" : "#1a1e2eff"}
              className="icon_company"
            />
          </a>
        </div>
        <div className="Timeline">Jun 2021 to March 2023</div>
        <div className="company_content">
          Comcast Corporation is one of the world’s leading media,
          entertainment, and technology companies. Headquartered in
          Philadelphia, Pennsylvania, Comcast operates primarily through three
          businesses — Comcast Cable (Xfinity), NBCUniversal, and Sky. The
          company provides high-speed internet, video, voice, and streaming
          services to millions of customers globally.
          <br />
          <br />
          Begin with a FrontEnd Developer, and Automation Specialist, I’ve
          worked across the stack to deliver efficient and scalable solutions:
          <div>
            🎨 <b>Frontend:</b> Crafted responsive, interactive UIs using{" "}
            <b>React.js</b> for a seamless user experience.
          </div>{" "}
          <div>
            🤖 <b>Automation:</b> Developed{" "}
            <b>Python-based automation scripts</b> to minimize manual tasks and
            enhance productivity.
          </div>
          <p className="discover">
            🔍 "Discover the associated projects — Click to expand!"
          </p>
        </div>
        {accordianIndex === 1 && (
          <div className="sde2_projects">
            <div
              className={`project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
            >
              HEIMDALL
              <IoIosArrowDown
                size={30}
                style={{
                  float: "right",
                  top: 50,
                  right: 50,
                  cursor: "pointer",
                }}
                onClick={() => togglesubaccordian("10")}
              />
              <div
                className={`about_project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
              >
                Heimdall is an inventory management system supporting 8+ network
                vendors, designed to centralize device information and monitor
                SSL certificate expiry, improving visibility and operational
                reliability for network engineers.
              </div>
              {subaccordianIndex === "10" && (
                <div
                  className={`project_individual ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                >
                  <ul>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Being a{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Full Stack Developer
                      </span>
                      , contributed to FrontEnd Design and Development of
                      Heimdal accounting for{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        3+ modules
                      </span>{" "}
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Implemented the global State management using{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Redux Tool Kit
                      </span>
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Utilized
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        {" "}
                        Redux Thunk{" "}
                      </span>
                      for the Asynchirnous API calls
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Implemented OAuth authentication using{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        MSAL{" "}
                      </span>
                      library for the internal Access
                    </li>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Built a cron-driven{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        Django management command
                      </span>{" "}
                      that periodically polls network device APIs, parses
                      responses, and updates the central inventory—ensuring near{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        real-time asset accuracy{" "}
                      </span>
                      and reducing manual reconciliation.
                    </li>
                  </ul>
                </div>
              )}
            </div>
            <div className="project_seperator"></div>
            <div
              className={`project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
            >
              SSL CERTIFICATE RENEWAL AUTOMATION - BLUVECTOR
              <IoIosArrowDown
                size={30}
                style={{
                  float: "right",
                  top: 50,
                  right: 50,
                  cursor: "pointer",
                }}
                onClick={() => togglesubaccordian("01")}
              />
              <div
                className={`about_project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                style={{
                  display: "flex",
                  flexdirection: "row",
                  justifyContent: "start",
                  alignItems: "center",
                }}
              >
                Expired certificates often cause services to become inaccessible
                because browsers, APIs, and network devices block connections to
                insecure endpoints.
              </div>
              {subaccordianIndex === "01" && (
                <div
                  className={`project_individual ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                >
                  <ul>
                    <li
                      className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                    >
                      Engineered a Python-based automation solution to handle{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        SSL certificate generation and renewal{" "}
                      </span>
                      for{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        400+{" "}
                      </span>
                      bluVector devices, integrating secure key management and
                      API-driven deployment. Reduced manual renewal time from 1
                      day to{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        3 minutes per device
                      </span>
                      , ensuring scalable and error-free certificate management
                      across{" "}
                      <span
                        style={{ color: "rgb(16, 153, 149)", fontWeight: 800 }}
                      >
                        100+ devices
                      </span>
                      .
                    </li>
                  </ul>
                </div>
              )}
            </div>
            <div className="project_seperator"></div>
          </div>
        )}
      </div>
      <div className="sde2_container">
        <div className="sde2_title">
          INTERNSHIP
          <IoIosArrowDown
            size={30}
            style={{ float: "right", top: 50, cursor: "pointer" }}
            onClick={() => toggleAccordion(3)}
          />
        </div>
        <div className="company">
          <div
            className={`company_title ${theme === "Dark" ? "dark-mode dark-mode-text" : "light-mode"}`}
          >
            COMCAST INDIA ENGINEERING CENTER
          </div>
          <a href="https://corporate.comcast.com/" target="_blank">
            <TbWorld
              size={25}
              style={{ marginTop: 4 }}
              color={theme === "Dark" ? "#fff" : "#1a1e2eff"}
              className="icon_company"
            />
          </a>
          <a href="https://www.linkedin.com/company/comcast/" target="_blank">
            <FaLinkedin
              size={25}
              style={{ marginTop: 4 }}
              color={theme === "Dark" ? "#fff" : "#1a1e2eff"}
              className="icon_company"
            />
          </a>
        </div>
        <div className="Timeline">Jan 2021 to Jun 2021</div>
        <div className="company_content">
          Comcast Corporation is one of the world’s leading media,
          entertainment, and technology companies. Headquartered in
          Philadelphia, Pennsylvania, Comcast operates primarily through three
          businesses — Comcast Cable (Xfinity), NBCUniversal, and Sky. The
          company provides high-speed internet, video, voice, and streaming
          services to millions of customers globally.
          <br />
          <br />
          Being an Intern, Learnt{" "}
          <b>HTML, CSS, Javascript, React.js, Python and Django</b> developed
          Dashboards, and created a Python Automation Script for operational
          Efficieny
          <div>
            🤖 <b>Automation:</b> Developed{" "}
            <b>Python-based automation scripts</b> to minimize manual tasks and
            enhance productivity.
          </div>
          <p className="discover">
            🔍 "Discover the associated projects — Cick to expand!!!"
          </p>
        </div>
        {accordianIndex === 3 && (
          <div className="sde2_projects">
            <div
              className={`project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
            >
              InternShip Journey
              <div className={`project ${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}>

              </div>
              <ul>
                <li
                  className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                >
                  Learnt HTML, CSS, Javascript, React.js, Python, Django
                </li>
                <li
                  className={`${theme === "Dark" ? "dark-mode-text" : "light-mode"}`}
                >
                  Built Simple Automation Scripts using python improve Operational efficiency
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Experience;
