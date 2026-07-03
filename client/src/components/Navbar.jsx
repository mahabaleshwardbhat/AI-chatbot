import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <h2>🤖 AI Chatbot</h2>
      </div>

      <div className="navbar-right">
        <span className="status online"></span>
        <span className="status-text">Online</span>
      </div>
    </header>
  );
}

export default Navbar;