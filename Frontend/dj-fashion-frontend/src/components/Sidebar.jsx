import "./Sidebar.css";
import DJFashion1 from "../assets/DJFashion1.png"

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close menu"
        >
          ✖
        </button>

        <div className="sidebar-content">
          <h2>Contact Me</h2>
          <p>Email: jagan.d12345@gmail.com@example.com</p>
          <p>Phone: +91 9360232082</p>

          <h2>Advertisement</h2>
          <img
            src={DJFashion1}
            alt="Advertisement"
            className="ad-image"
          />
        </div>
      </div>

      {isOpen && <div className="overlay" onClick={onClose} />}
    </>
  );
}

export default Sidebar;
