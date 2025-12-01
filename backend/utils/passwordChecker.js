const commonPasswords = ["password", "qwerty", "123456", "12345", "123456789", "admin", "welcome"];

const checkStrength = (password) => {
  let score = 0;
  let suggestions = [];
  let strength = "Weak";

  if (!password) {
    return { score: 0, strength: "Weak", suggestions: ["Enter a password"] };
  }

  // 1. Length Score
  if (password.length < 8) {
    suggestions.push("Use a longer password (8+ characters)");
  } else if (password.length >= 8 && password.length <= 12) {
    score += 2;
  } else {
    score += 3;
  }

  // 2. Character Variety
  let varietyCount = 0;
  if (/[a-z]/.test(password)) varietyCount++;
  else suggestions.push("Add lowercase letters");

  if (/[A-Z]/.test(password)) varietyCount++;
  else suggestions.push("Add uppercase letters");

  if (/\d/.test(password)) varietyCount++;
  else suggestions.push("Add numbers");

  if (/[^a-zA-Z0-9]/.test(password)) varietyCount++;
  else suggestions.push("Add special characters");

  score += varietyCount;

  // 3. Pattern Detection
  // Sequential letters (abc, xyz) - case insensitive
  const lowerPwd = password.toLowerCase();
  for (let i = 0; i < lowerPwd.length - 2; i++) {
    const charCode1 = lowerPwd.charCodeAt(i);
    const charCode2 = lowerPwd.charCodeAt(i + 1);
    const charCode3 = lowerPwd.charCodeAt(i + 2);
    if (charCode2 === charCode1 + 1 && charCode3 === charCode2 + 1) {
      score -= 1;
      suggestions.push("Avoid sequential characters (e.g., 'abc')");
      break; 
    }
  }

  // Sequential numbers
  if (/(012|123|234|345|456|567|678|789|890)/.test(password)) {
    score -= 1;
    suggestions.push("Avoid sequential numbers (e.g., '123')");
  }

  // Repetition
  if (/(.)\1\1/.test(password)) {
    score -= 1;
    suggestions.push("Avoid repeating characters (e.g., 'aaa')");
  }

  // Common passwords
  if (commonPasswords.includes(lowerPwd)) {
    score -= 3; // Heavy penalty
    suggestions.push("Avoid common passwords");
  }

  // Clamp score
  if (score < 0) score = 0;

  // Determine Strength Label
  if (score <= 3) strength = "Weak";
  else if (score <= 6) strength = "Medium";
  else strength = "Strong";

  return { score, strength, suggestions };
};

module.exports = { checkStrength };
