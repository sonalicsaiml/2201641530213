export const validateUrl = (url) => {
  if (!url || typeof url !== "string") {
    return false;
  }

  
  const urlPattern = /^https?:\/\/.+/i;

  if (!urlPattern.test(url)) {
    return false;
  }

  try {
    const urlObj = new URL(url);
    // Check if protocol is http or https
    return urlObj.protocol === "http:" || urlObj.protocol === "https:";
  } catch (error) {
    return false;
  }
};


export const validateValidityPeriod = (minutes) => {
  if (typeof minutes !== "number" || isNaN(minutes)) {
    return false;
  }

 
  return minutes >= 1 && minutes <= 43200;
};

export const validateCustomShortCode = (shortCode) => {
  if (!shortCode || typeof shortCode !== "string") {
    return { isValid: false, message: "Short code is required" };
  }

  const trimmedCode = shortCode.trim();

  if (trimmedCode.length === 0) {
    return { isValid: false, message: "Short code cannot be empty" };
  }

  if (trimmedCode.length > 20) {
    return {
      isValid: false,
      message: "Short code must be 20 characters or less",
    };
  }

 
  const alphanumericPattern = /^[a-zA-Z0-9]+$/;
  if (!alphanumericPattern.test(trimmedCode)) {
    return {
      isValid: false,
      message: "Short code must contain only alphanumeric characters",
    };
  }

  return { isValid: true, message: "Valid short code" };
};

export const generateShortCode = (length = 6) => {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";

  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return result;
};


export const isShortCodeUnique = (shortCode, existingUrls) => {
  if (!shortCode || !Array.isArray(existingUrls)) {
    return false;
  }

  return !existingUrls.some((url) => url.shortCode === shortCode);
};


export const generateUniqueShortCode = (
  existingUrls = [],
  maxAttempts = 10
) => {
  let attempts = 0;
  let shortCode;

  do {
    shortCode = generateShortCode();
    attempts++;
  } while (
    !isShortCodeUnique(shortCode, existingUrls) &&
    attempts < maxAttempts
  );

  if (attempts >= maxAttempts) {
   
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 5);
    shortCode = (timestamp + random).substring(0, 8);
  }

  return shortCode;
};

export const isUrlExpired = (expiryDate) => {
  if (!expiryDate) {
    return true;
  }

  const expiry = new Date(expiryDate);
  const now = new Date();

  return now > expiry;
};


export const calculateExpiryDate = (validityPeriodMinutes) => {
  if (!validateValidityPeriod(validityPeriodMinutes)) {
    validityPeriodMinutes = 30; // Default to 30 minutes
  }

  const now = new Date();
  const expiryDate = new Date(
    now.getTime() + validityPeriodMinutes * 60 * 1000
  );

  return expiryDate;
};


export const formatRemainingTime = (expiryDate) => {
  if (!expiryDate) {
    return "No expiry date";
  }

  const expiry = new Date(expiryDate);
  const now = new Date();
  const diffMs = expiry.getTime() - now.getTime();

  if (diffMs <= 0) {
    return "Expired";
  }

  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 0) {
    return `${diffDays} day(s), ${diffHours % 24} hour(s)`;
  } else if (diffHours > 0) {
    return `${diffHours} hour(s), ${diffMinutes % 60} minute(s)`;
  } else {
    return `${diffMinutes} minute(s)`;
  }
};


export const validateUrlShorteningRequest = (request) => {
  const errors = [];

  if (!validateUrl(request.originalUrl)) {
    errors.push("Invalid URL format. URL must start with http:// or https://");
  }

  if (!validateValidityPeriod(request.validityPeriod)) {
    errors.push(
      "Validity period must be between 1 and 43200 minutes (30 days)"
    );
  }

  if (request.customShortCode && request.customShortCode.trim()) {
    const codeValidation = validateCustomShortCode(request.customShortCode);
    if (!codeValidation.isValid) {
      errors.push(codeValidation.message);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export default {
  validateUrl,
  validateValidityPeriod,
  validateCustomShortCode,
  generateShortCode,
  isShortCodeUnique,
  generateUniqueShortCode,
  isUrlExpired,
  calculateExpiryDate,
  formatRemainingTime,
  validateUrlShorteningRequest,
};
