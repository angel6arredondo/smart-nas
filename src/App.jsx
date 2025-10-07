import { useState } from "react";
import { FaFileAlt, FaFileImage, FaFileVideo, FaFilePdf } from "react-icons/fa";
import Signup from "./Signup";
import Login from "./Login";

function App() {
  const [showSignup, setShowSignup] = useState(true);
  const [userEmail, setUserEmail] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All Files");
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => setUserEmail(null);

  const categories = ["All Files", "Documents", "Pictures", "Videos"];
  const files = [
    { name: "File1.txt", type: "txt" },
    { name: "Report.pdf", type: "pdf" },
    { name: "Photo.jpg", type: "image" },
    { name: "Video.mp4", type: "video" },
  ];

  const getFileIcon = (type) => {
    const size = 22;
    switch (type) {
      case "pdf":
        return <FaFilePdf size={size} color="#ff6b6b" />;
      case "image":
        return <FaFileImage size={size} color="#feca57" />;
      case "video":
        return <FaFileVideo size={size} color="#1dd1a1" />;
      default:
        return <FaFileAlt size={size} color="#54a0ff" />;
    }
  };

  const filteredFiles = files.filter((file) => {
    const matchCategory =
      selectedCategory === "All Files" ||
      (selectedCategory === "Documents" && (file.type === "txt" || file.type === "pdf")) ||
      (selectedCategory === "Pictures" && file.type === "image") ||
      (selectedCategory === "Videos" && file.type === "video");
    const matchSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div
      style={{
        height: "100vh",
        fontFamily: "Arial, sans-serif",
        color: "white",
        backgroundColor: "#0f0f0f", // very dark gray
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <h1 style={{ textAlign: "center", fontSize: "2.8rem", margin: "20px 0", fontWeight: "bold", letterSpacing: "1.5px", color: "#54a0ff" }}>
        SMART NAS
      </h1>

      {!userEmail ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          {showSignup ? <Signup setUserEmail={setUserEmail} /> : <Login setUserEmail={setUserEmail} />}
          <button
            onClick={() => setShowSignup(!showSignup)}
            style={{
              marginTop: "25px",
              padding: "10px 22px",
              backgroundColor: "#1f1f1f",
              color: "#54a0ff",
              border: "1px solid #333",
              borderRadius: "20px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#2a2a2a")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#1f1f1f")}
          >
            {showSignup ? "Already have an account? Login" : "Need an account? Sign Up"}
          </button>
        </div>
      ) : (
        <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
          {/* Sidebar */}
          <div style={{ width: "220px", backgroundColor: "#1a1a1a", padding: "20px", display: "flex", flexDirection: "column", gap: "15px" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "10px",
                  backgroundColor: selectedCategory === cat ? "#333" : "#222",
                  color: "#54a0ff",
                  border: "none",
                  borderRadius: "15px",
                  cursor: "pointer",
                  fontWeight: "500",
                  transition: "0.3s",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#333")}
                onMouseOut={(e) => (e.target.style.backgroundColor = selectedCategory === cat ? "#333" : "#222")}
              >
                {cat}
              </button>
            ))}
            <button
              onClick={handleLogout}
              style={{
                marginTop: "auto",
                padding: "10px",
                backgroundColor: "#222",
                color: "#ff6b6b",
                border: "none",
                borderRadius: "15px",
                cursor: "pointer",
                fontWeight: "500",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#333")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#222")}
            >
              Logout
            </button>
          </div>

          {/* Main Content */}
          <div style={{ flex: 1, padding: "20px", display: "flex", flexDirection: "column", gap: "20px", overflowY: "auto" }}>
            {/* SEARCH BAR */}
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: "10px",
                borderRadius: "15px",
                border: "1px solid #333",
                fontSize: "1rem",
                marginBottom: "20px",
                backgroundColor: "#1f1f1f",
                color: "white",
              }}
            />

            {/* FILE GRID */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "20px" }}>
              {filteredFiles.length === 0 ? (
                <div style={{ color: "#aaa", fontStyle: "italic" }}>No files to display.</div>
              ) : (
                filteredFiles.map((file) => (
                  <div
                    key={file.name}
                    style={{
                      backgroundColor: "#222",
                      color: "white",
                      padding: "15px",
                      borderRadius: "15px",
                      textAlign: "center",
                      fontWeight: "500",
                      cursor: "pointer",
                      transition: "0.3s",
                      boxShadow: "0 3px 8px rgba(0,0,0,0.5)",
                    }}
                    onMouseOver={(e) => (e.target.style.backgroundColor = "#333")}
                    onMouseOut={(e) => (e.target.style.backgroundColor = "#222")}
                  >
                    <div style={{ marginBottom: "8px" }}>{getFileIcon(file.type)}</div>
                    {file.name}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
