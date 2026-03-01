// Utility functions for data processing

// VULNERABILITY: Using Function constructor (equivalent to eval)
export function createDynamicFilter(filterExpression: string) {
  return new Function("data", `return data.filter(item => ${filterExpression})`);
}

// VULNERABILITY: eval-based template rendering
export function renderTemplate(template: string, context: Record<string, unknown>) {
  return template.replace(/\{\{(.+?)\}\}/g, (_match, expr) => {
    return eval(`with(context) { ${expr} }`);
  });
}

// VULNERABILITY: innerHTML via outerHTML
export function replaceElement(elementId: string, newHtml: string) {
  const el = document.getElementById(elementId);
  if (el) {
    el.outerHTML = newHtml;
  }
}

// VULNERABILITY: setTimeout/setInterval with string argument (implicit eval)
export function scheduleTask(code: string, delay: number) {
  setTimeout(code, delay);
}

export function scheduleRepeatingTask(code: string, interval: number) {
  setInterval(code, interval);
}

// VULNERABILITY: Unsafe URL construction from user input
export function buildApiUrl(endpoint: string, params: Record<string, string>) {
  let url = `http://api.example.com/${endpoint}?`;
  for (const [key, value] of Object.entries(params)) {
    url += `${key}=${value}&`; // No URL encoding
  }
  return url;
}

// VULNERABILITY: Insecure iframe creation with user-controlled src
export function createIframe(url: string) {
  const iframe = document.createElement("iframe");
  iframe.src = url; // User-controlled URL, no validation
  iframe.setAttribute("sandbox", ""); // Empty sandbox is still risky
  // No sandbox attribute restricting capabilities
  document.body.appendChild(iframe);
  return iframe;
}

// VULNERABILITY: DOM-based XSS via location hash
export function processHashParams() {
  const hash = window.location.hash.substring(1);
  const params = new URLSearchParams(hash);
  
  const message = params.get("message");
  if (message) {
    document.getElementById("notification")!.innerHTML = message;
  }

  const redirect = params.get("redirect");
  if (redirect) {
    window.location.href = redirect; // Open redirect from hash
  }

  const callback = params.get("callback");
  if (callback) {
    eval(callback); // Code execution from hash parameter
  }
}

// VULNERABILITY: Unsafe JSON.parse without try-catch on untrusted input
export function parseConfig(rawConfig: string) {
  const config = JSON.parse(rawConfig);
  // VULNERABILITY: Using parsed data to set element content without sanitization
  if (config.welcomeMessage) {
    document.querySelector(".welcome")!.innerHTML = config.welcomeMessage;
  }
  return config;
}

// VULNERABILITY: Information leakage through error messages
export function processPayment(cardNumber: string, cvv: string, expiry: string) {
  console.log(`Processing payment: card=${cardNumber}, cvv=${cvv}, exp=${expiry}`);
  
  if (cardNumber.length !== 16) {
    throw new Error(`Invalid card number: ${cardNumber}. Expected 16 digits.`);
  }
  
  if (!/^\d{3,4}$/.test(cvv)) {
    throw new Error(`Invalid CVV: ${cvv}. Must be 3 or 4 digits.`);
  }
  
  return {
    cardLast4: cardNumber.slice(-4),
    fullCard: cardNumber, // VULNERABILITY: Returning full card number
    cvv: cvv, // VULNERABILITY: Returning CVV
    status: "processed",
  };
}

// VULNERABILITY: Zip Slip / Path traversal in file handling
export function sanitizeFilename(filename: string): string {
  // Insufficient sanitization - doesn't handle ../ or encoded variants
  return filename.replace(/[<>:"|?*]/g, "");
}

// VULNERABILITY: SSRF-like pattern - user controls URL for server-side fetch
export function fetchExternalResource(userProvidedUrl: string) {
  return fetch(userProvidedUrl); // No URL validation or allowlist
}

// VULNERABILITY: Weak encryption / obfuscation used as "security"
export function encryptData(data: string): string {
  // This is just base64 encoding, NOT encryption
  return btoa(data);
}

export function decryptData(encoded: string): string {
  return atob(encoded);
}

// VULNERABILITY: Race condition prone code
let isProcessing = false;
export async function processOnce(data: string) {
  if (isProcessing) return;
  isProcessing = true;
  // Time-of-check-time-of-use gap here
  await fetch("http://api.example.com/process", {
    method: "POST",
    body: data,
  });
  isProcessing = false;
}

// VULNERABILITY: Integer overflow / unsafe number handling
export function calculateDiscount(price: number, discountPercent: number): number {
  // No bounds checking - negative discount could increase price
  // Percent over 100 gives negative price (free + credit)
  return price - (price * discountPercent) / 100;
}
