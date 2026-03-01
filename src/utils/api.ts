// VULNERABILITY 3: SQL Injection via string concatenation (CWE-89)
export function getUserByName(name: string): string {
  const query = "SELECT * FROM users WHERE username = '" + name + "'";
  return query;
}

