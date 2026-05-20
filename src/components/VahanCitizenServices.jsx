import React, { useState } from "react";
import "./VahanCitizenServices.css";
import indiaMap from "../assets/india-map.png";
import nicLogo from "../assets/nic-logo.png";

const translations = {
  english: {
    title1: "VAHAN CITIZEN",
    title2: "SERVICES",
    gov: "Government of India",
    ministry: "MINISTRY OF ROAD TRANSPORT AND HIGHWAYS",
    choose: "Choose option to avail Services",
    regNo: "Vehicle Registration No.",
    authority: "Registering Authority.",
    inputPlaceholder: "ENTER REGISTRATION NUMBER",
    selectState: "SELECT STATE",
    selectRto: "SELECT RTO",
    proceed: "Proceed",
    warning: "Beware of Fraudulent Websites and Apps",
    infoText:
      "Vehicle, Driving License, and eChallan related services can only be availed through official platforms.",
  },

  hindi: {
    title1: "वाहन नागरिक",
    title2: "सेवाएं",
    gov: "भारत सरकार",
    ministry: "सड़क परिवहन और राजमार्ग मंत्रालय",
    choose: "सेवाओं का विकल्प चुनें",
    regNo: "वाहन पंजीकरण संख्या",
    authority: "पंजीकरण प्राधिकरण",
    inputPlaceholder: "पंजीकरण संख्या दर्ज करें",
    selectState: "राज्य चुनें",
    selectRto: "आरटीओ चुनें",
    proceed: "आगे बढ़ें",
    warning: "धोखाधड़ी वाली वेबसाइटों और ऐप्स से सावधान रहें",
    infoText:
      "वाहन, ड्राइविंग लाइसेंस और ई-चालान सेवाएं केवल आधिकारिक प्लेटफॉर्म पर उपलब्ध हैं।",
  },

  marathi: {
    title1: "वाहन नागरिक",
    title2: "सेवा",
    gov: "भारत सरकार",
    ministry: "रस्ते वाहतूक आणि महामार्ग मंत्रालय",
    choose: "सेवा निवडण्यासाठी पर्याय निवडा",
    regNo: "वाहन नोंदणी क्रमांक",
    authority: "नोंदणी प्राधिकरण",
    inputPlaceholder: "नोंदणी क्रमांक प्रविष्ट करा",
    selectState: "राज्य निवडा",
    selectRto: "RTO निवडा",
    proceed: "पुढे जा",
    warning: "फसव्या वेबसाइट आणि अॅप्सपासून सावध रहा",
    infoText:
      "वाहन, ड्रायव्हिंग लायसन्स आणि ई-चलान सेवा केवळ अधिकृत प्लॅटफॉर्मवर उपलब्ध आहेत.",
  },
};

const statesData = {
  Maharashtra: ["Aurangabad", "Pune", "Mumbai"],
  Delhi: ["DL01", "DL02", "DL03"],
  Karnataka: ["KA01", "KA02"],
};

const VahanCitizenServices = () => {
  const [language, setLanguage] = useState("english");
  const [selectedState, setSelectedState] = useState("");
  const [selectedRto, setSelectedRto] = useState("");
  const [regNo, setRegNo] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAdminDropdown, setShowAdminDropdown] = useState(false);
  const [showInfoBox, setShowInfoBox] = useState(true);

  const t = translations[language];

  return (
    <div className="vahan-container">
      {/* HEADER */}

      <header className="top-header">
        <div className="logo-section">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
            alt="India Logo"
          />

          <div>
            <h1>{t.title1}</h1>
            <h1>{t.title2}</h1>
          </div>
        </div>

        <div className="header-text">
          <h3>{t.gov}</h3>
          <h2>{t.ministry}</h2>
        </div>

        <div className="header-right">
          <select
            className="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="english">English</option>
            <option value="hindi">Hindi</option>
            <option value="marathi">Marathi</option>
          </select>
        </div>
      </header>

      {/* NAVBAR */}

      <div className="navbar">
        <button>Know Your Payment Transaction Status</button>

        <button>Verify Receipt</button>

        <button className="active-btn">
          Click here for Feedback/Complaint
        </button>

        <div className="dropdown-wrapper">
          <button onClick={() => setShowDropdown(!showDropdown)}>
            Apply For New Registration ▼
          </button>

          {showDropdown && (
            <div className="dropdown-menu">
              <p>New Vehicle Registration</p>
              <p>Temporary Registration</p>
              <p>Dealer Registration</p>
            </div>
          )}
        </div>

        {/* ADMIN DROPDOWN */}

        <div className="admin-dropdown-wrapper">
          <button
            className="admin-btn"
            onClick={() => setShowAdminDropdown(!showAdminDropdown)}
          >
            Administrative Users ▼
          </button>

          {showAdminDropdown && (
            <div className="admin-dropdown-menu">
              <p>Appointment Login</p>
              <p>Help Desk Login</p>
              <p>RTO Login for Configuration</p>
            </div>
          )}
        </div>
      </div>

      {/* MAIN SECTION */}

      <div className="main-section">
        {/* LEFT PANEL */}

        <div className="left-panel">
          <div className="panel-header">{t.choose}</div>

          <div className="service-icons">
            <div className="icon-box">
              <div className="circle-icon">🚗</div>
              <p>{t.regNo}</p>
            </div>

            <div className="icon-box">
              <div className="circle-icon">🏛️</div>
              <p>{t.authority}</p>
            </div>
          </div>

          {showInfoBox && (
            <div className="info-box">
              <span>Info!</span>

              <button
                className="close-info-btn"
                onClick={() => setShowInfoBox(false)}
              >
                ×
              </button>
            </div>
          )}
          <input
            type="text"
            placeholder={t.inputPlaceholder}
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
          />

          {/* STATE DROPDOWN */}

          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setSelectedRto("");
            }}
          >
            <option value="">{t.selectState}</option>

            {Object.keys(statesData).map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>

          {/* RTO DROPDOWN */}

          <select
            value={selectedRto}
            onChange={(e) => setSelectedRto(e.target.value)}
          >
            <option value="">{t.selectRto}</option>

            {selectedState &&
              statesData[selectedState].map((rto) => (
                <option key={rto} value={rto}>
                  {rto}
                </option>
              ))}
          </select>

          <div className="checkbox-row">
            <input type="checkbox" />

            <p>
              I accept to have read the
              <span> Privacy Policy </span>
              and
              <span> Terms of Service </span>
              for processing of my personal data into the system
            </p>
          </div>

          <button className="proceed-btn">{t.proceed}</button>
        </div>

        {/* CENTER BANNER */}

        <div className="banner-section">
          <img
            src="https://img.freepik.com/free-photo/businessman-showing-car-icon-screen_53876-124253.jpg"
            alt="Banner"
          />

          <div className="banner-overlay">
            <div className="warning-box">{t.warning}</div>

            <p>{t.infoText}</p>

            <div className="dos-box">
              <h4>Do's</h4>

              <p>Always use only the official website and mobile apps.</p>
            </div>

            <div className="dont-box">
              <h4>Don't</h4>

              <p>Do not click on suspicious links or use unknown apps.</p>
            </div>
          </div>
        </div>

        {/* RIGHT MAP */}

        <div className="map-section">
          <img src={indiaMap} alt="India Map" />
        </div>
      </div>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-left">
          <img src={nicLogo} alt="NIC Logo" />
        </div>

        <div className="footer-center">
          <p>VAHAN 4.0 (Citizen Services)</p>

          <p>Site Best viewed in Google Chrome</p>

          <p>
            This Website belongs to Ministry of Road Transport & Highways
            (MoRTH) Government of India
          </p>
        </div>
      </footer>
    </div>
  );
};

export default VahanCitizenServices;
