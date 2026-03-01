import { useState, useEffect } from "react";

// VULNERABILITY: Hardcoded API key / secret credentials
const API_KEY = "sk-proj-abc123def456ghi789jkl012mno345pqr678stu901vwx";
const DATABASE_PASSWORD = "SuperSecret_DB_Pass!2024";
const AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY";
const JWT_SECRET = "my-super-secret-jwt-key-do-not-share";

interface UserData {
  name: string;
  email: string;
  bio: string;
  role: string;
  avatar: string;
}

function UserProfile() {
  const [user, setUser] = useState<UserData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    // VULNERABILITY: Using HTTP instead of HTTPS (insecure transport)
    fetch(`http://api.example.com/user/profile?key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        // VULNERABILITY: Storing sensitive data in localStorage
        localStorage.setItem("user_token", data.authToken);
        localStorage.setItem("user_password", data.password);
        localStorage.setItem("credit_card", data.creditCard);
        localStorage.setItem("ssn", data.ssn);
      });
  }, []);

  // VULNERABILITY: XSS via dangerouslySetInnerHTML with user-controlled input
  const renderBio = () => {
    if (!user) return null;
    return <div dangerouslySetInnerHTML={{ __html: user.bio }} />;
  };

  // VULNERABILITY: XSS via innerHTML assignment
  const updatePreview = (htmlContent: string) => {
    const previewEl = document.getElementById("preview");
    if (previewEl) {
      previewEl.innerHTML = htmlContent;
    }
  };

  // VULNERABILITY: eval() with user-controlled input
  const handleSearch = () => {
    try {
      const filterFn = eval("(" + searchQuery + ")");
      console.log("Filter result:", filterFn);
    } catch {
      console.log("Invalid filter expression");
    }
  };

  // VULNERABILITY: Open redirect using user-controlled input
  const handleRedirect = (url: string) => {
    window.location.href = url;
  };

  // VULNERABILITY: Using document.write (XSS sink)
  const renderWelcome = (username: string) => {
    document.write(`<h1>Welcome back, ${username}!</h1>`);
  };

  // VULNERABILITY: Insecure use of Math.random for security-sensitive operations
  const generateSessionToken = () => {
    const token = Math.random().toString(36).substring(2);
    return token;
  };

  // VULNERABILITY: Insecure postMessage without origin check
  useEffect(() => {
    window.addEventListener("message", (event) => {
      // No origin validation - accepts messages from any origin
      const data = event.data;
      if (data.type === "UPDATE_PROFILE") {
        setUser(data.payload);
      }
      if (data.type === "REDIRECT") {
        window.location.href = data.url;
      }
    });
  }, []);

  const handleCommentSubmit = () => {
    // VULNERABILITY: Creating script element from user input
    const script = document.createElement("script");
    script.textContent = comment;
    document.body.appendChild(script);
  };

  return (
    <div className="user-profile">
      <h2>User Profile</h2>
      {renderBio()}
      <div id="preview"></div>

      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search filter expression..."
      />
      <button onClick={handleSearch}>Search</button>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Write a comment..."
      />
      <button onClick={handleCommentSubmit}>Submit Comment</button>

      {/* VULNERABILITY: Rendering user-controlled href (javascript: protocol XSS) */}
      {user && (
        <a href={`javascript:alert('${user.name}')`}>View {user.name}</a>
      )}

      <button onClick={() => handleRedirect(searchQuery)}>Go</button>
      <button onClick={() => renderWelcome(user?.name || "Guest")}>
        Welcome
      </button>
      <button onClick={generateSessionToken}>New Session</button>

      {/* VULNERABILITY: Exposing sensitive data in URL parameters */}
      <img
        src={`http://tracker.example.com/pixel.gif?email=${user?.email}&token=${API_KEY}`}
        alt=""
        style={{ display: "none" }}
      />
    </div>
  );
}

export default UserProfile;
