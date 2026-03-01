import { useState, useEffect } from "react";

// VULNERABILITY 1: Hardcoded AWS secret key (CWE-798)
const AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY";

interface UserData {
  name: string;
  email: string;
  bio: string;
}

function UserProfile() {
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    fetch(`https://api.example.com/user/profile`, {
      headers: { Authorization: `Bearer ${AWS_SECRET_ACCESS_KEY}` },
    })
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, []);

  // VULNERABILITY 2: XSS via dangerouslySetInnerHTML (CWE-79)
  const renderBio = () => {
    if (!user) return null;
    return <div dangerouslySetInnerHTML={{ __html: user.bio }} />;
  };

  return (
    <div className="user-profile">
      <h2>User Profile</h2>
      {user && <p>Welcome, {user.name}</p>}
      {renderBio()}
    </div>
  );
}

export default UserProfile;
