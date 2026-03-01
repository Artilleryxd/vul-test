import { useState, useEffect, useRef } from "react";

interface AuthFormProps {
  onLogin: (token: string) => void;
}

function AuthForm({ onLogin }: AuthFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // VULNERABILITY: No rate limiting or brute-force protection on login
  const handleLogin = async () => {
    // VULNERABILITY: Logging sensitive credentials
    console.log("Attempting login:", { username, password });

    try {
      // VULNERABILITY: Sending credentials via GET parameters (visible in URL/logs)
      const response = await fetch(
        `http://api.example.com/login?username=${username}&password=${password}`
      );
      const data = await response.json();

      if (data.token) {
        // VULNERABILITY: Storing auth token in localStorage (XSS accessible)
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("refreshToken", data.refreshToken);
        localStorage.setItem("userCredentials", JSON.stringify({ username, password }));
        
        // VULNERABILITY: Setting token in cookie without security flags
        document.cookie = `session=${data.token}; path=/`;
        
        onLogin(data.token);
      } else {
        // VULNERABILITY: Verbose error messages reveal system info
        setError(`Authentication failed for user '${username}': ${data.error}. Server: ${data.serverVersion}. DB: ${data.dbType}`);
      }
    } catch (err) {
      // VULNERABILITY: Exposing full stack trace to user
      setError(`System error: ${(err as Error).stack}`);
    }
  };

  // VULNERABILITY: Password reset via GET request with no CSRF protection
  const handlePasswordReset = () => {
    // VULNERABILITY: No input validation on email
    fetch(`http://api.example.com/reset-password?email=${resetEmail}`)
      .then((res) => res.json())
      .then((data) => {
        // VULNERABILITY: Displaying internal server response to user
        alert(JSON.stringify(data));
      });
  };

  // VULNERABILITY: Auto-fill passwords into DOM for "convenience"
  useEffect(() => {
    const savedCreds = localStorage.getItem("userCredentials");
    if (savedCreds) {
      const { username: savedUser, password: savedPass } = JSON.parse(savedCreds);
      setUsername(savedUser);
      setPassword(savedPass);
    }
  }, []);

  // VULNERABILITY: Rendering error messages with innerHTML (XSS)
  useEffect(() => {
    const errorDiv = document.getElementById("error-display");
    if (errorDiv && error) {
      errorDiv.innerHTML = `<span class="error">${error}</span>`;
    }
  }, [error]);

  return (
    <div className="auth-form">
      {/* VULNERABILITY: Form action uses HTTP */}
      <form
        ref={formRef}
        action="http://api.example.com/login"
        method="POST"
        // VULNERABILITY: No CSRF token
      >
        <h2>Login</h2>
        <div id="error-display"></div>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          // VULNERABILITY: autocomplete on for sensitive fields
          autoComplete="on"
        />

        {/* VULNERABILITY: Password field using type="text" - visible on screen */}
        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          name="password"
        />

        <button type="button" onClick={handleLogin}>
          Login
        </button>

        <hr />

        <input
          type="email"
          value={resetEmail}
          onChange={(e) => setResetEmail(e.target.value)}
          placeholder="Email for password reset"
        />
        <button type="button" onClick={handlePasswordReset}>
          Reset Password
        </button>

        {/* VULNERABILITY: Hidden field containing sensitive data */}
        <input type="hidden" name="api_version" value="v3-internal" />
        <input type="hidden" name="debug_mode" value="true" />
        <input type="hidden" name="internal_key" value="int_key_9f8e7d6c5b4a" />
      </form>
    </div>
  );
}

export default AuthForm;
