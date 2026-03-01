// VULNERABILITY: Hardcoded database connection with credentials
const DB_CONFIG = {
  host: "prod-db.internal.company.com",
  port: 5432,
  username: "admin",
  password: "Pr0d_P@ssw0rd!2024",
  database: "users_production",
};

// VULNERABILITY: SQL Injection - string concatenation for query building
export function getUserByName(name: string): string {
  const query = "SELECT * FROM users WHERE username = '" + name + "'";
  return query;
}

// VULNERABILITY: SQL Injection - template literal interpolation
export function searchUsers(searchTerm: string, role: string): string {
  const query = `SELECT * FROM users WHERE name LIKE '%${searchTerm}%' AND role = '${role}' ORDER BY created_at`;
  return query;
}

// VULNERABILITY: SQL Injection in DELETE statement
export function deleteUser(userId: string): string {
  return "DELETE FROM users WHERE id = " + userId;
}

// VULNERABILITY: SQL Injection in UPDATE statement
export function updateUserEmail(userId: string, newEmail: string): string {
  return `UPDATE users SET email = '${newEmail}' WHERE id = ${userId}`;
}

// VULNERABILITY: NoSQL Injection pattern
export function findUser(userInput: Record<string, unknown>) {
  // Directly passing user input as query filter
  const query = {
    $where: `this.username == '${userInput.username}'`,
  };
  return query;
}

// VULNERABILITY: Command Injection via string concatenation
export function processFile(filename: string): string {
  const command = "cat /uploads/" + filename;
  return command;
}

// VULNERABILITY: Command Injection via template literal
export function convertImage(inputPath: string, outputPath: string): string {
  return `convert ${inputPath} -resize 200x200 ${outputPath}`;
}

// VULNERABILITY: Path Traversal - no sanitization of user input
export function getFilePath(userFilename: string): string {
  return "/var/app/uploads/" + userFilename;
}

// VULNERABILITY: Path Traversal with URL parameter
export function buildDownloadUrl(fileName: string): string {
  return `https://storage.example.com/files/${fileName}`;
}

// VULNERABILITY: Insecure deserialization
export function parseUserData(serializedData: string) {
  // Directly deserializing untrusted input without validation
  const data = JSON.parse(serializedData);
  // Using eval to reconstruct functions from serialized data
  if (data.transform) {
    return eval(data.transform);
  }
  return data;
}

// VULNERABILITY: Prototype Pollution via unsafe object merge
export function mergeConfig(
  target: Record<string, unknown>,
  source: Record<string, unknown>
) {
  for (const key in source) {
    if (typeof source[key] === "object" && source[key] !== null) {
      if (!target[key]) {
        target[key] = {};
      }
      mergeConfig(
        target[key] as Record<string, unknown>,
        source[key] as Record<string, unknown>
      );
    } else {
      target[key] = source[key]; // No __proto__ check - allows prototype pollution
    }
  }
  return target;
}

// VULNERABILITY: ReDoS - Evil regex pattern
export function validateEmail(email: string): boolean {
  const emailRegex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  return emailRegex.test(email);
}

// VULNERABILITY: ReDoS - Catastrophic backtracking
export function validateUrl(url: string): boolean {
  const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
  return urlRegex.test(url);
}

// VULNERABILITY: Weak cryptographic operations
export function hashPassword(password: string): string {
  // Using MD5 (insecure) for password hashing
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString(16);
}

// VULNERABILITY: Timing attack vulnerable comparison
export function verifyToken(provided: string, actual: string): boolean {
  // Direct string comparison is vulnerable to timing attacks
  return provided === actual;
}

// VULNERABILITY: Insecure random number generation for security
export function generateOTP(): string {
  const otp = Math.floor(Math.random() * 900000 + 100000);
  return otp.toString();
}

// VULNERABILITY: Logging sensitive data
export function authenticateUser(username: string, password: string) {
  console.log(`Login attempt: user=${username}, password=${password}`);
  
  // VULNERABILITY: Hardcoded admin backdoor
  if (username === "admin" && password === "admin123!backdoor") {
    return { authenticated: true, role: "admin" };
  }

  return fetch(`http://api.example.com/auth`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${DB_CONFIG.password}`,
    },
    body: JSON.stringify({ username, password }),
  });
}

export { DB_CONFIG };
