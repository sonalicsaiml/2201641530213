class Logger {
  constructor() {
    this.logs = [];
  }

  log(level, message, details = null, setLogsCallback = null) {
    const logEntry = {
      id: Date.now() + Math.random(),
      level,
      message,
      details,
      timestamp: new Date(),
    };

  
    if (setLogsCallback && typeof setLogsCallback === "function") {
      setLogsCallback((prevLogs) => [...prevLogs, logEntry]);
    }

    const consoleMethod =
      level === "error" ? "error" : level === "warning" ? "warn" : "log";
    console[consoleMethod](
      `[${level.toUpperCase()}] ${message}`,
      details || ""
    );

    return logEntry;
  }

  info(message, setLogsCallback = null, details = null) {
    return this.log("info", message, details, setLogsCallback);
  }

  warning(message, setLogsCallback = null, details = null) {
    return this.log("warning", message, details, setLogsCallback);
  }

  error(message, setLogsCallback = null, details = null) {
    return this.log("error", message, details, setLogsCallback);
  }

  getAllLogs() {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
  }

  apiCall(method, url, payload = null, setLogsCallback = null) {
    const message = `API ${method.toUpperCase()} call to ${url}`;
    const details = {
      method,
      url,
      payload,
      timestamp: new Date().toISOString(),
    };
    return this.info(message, setLogsCallback, details);
  }

  
  userAction(action, details = null, setLogsCallback = null) {
    const message = `User action: ${action}`;
    return this.info(message, setLogsCallback, details);
  }

  
  validation(field, isValid, message = null, setLogsCallback = null) {
    const logMessage = `Validation ${
      isValid ? "passed" : "failed"
    } for ${field}${message ? ": " + message : ""}`;
    const level = isValid ? "info" : "warning";
    return this.log(level, logMessage, { field, isValid }, setLogsCallback);
  }

  urlOperation(operation, url, shortCode = null, setLogsCallback = null) {
    const message = `URL ${operation}: ${url}${
      shortCode ? ` -> ${shortCode}` : ""
    }`;
    const details = {
      operation,
      url,
      shortCode,
      timestamp: new Date().toISOString(),
    };
    return this.info(message, setLogsCallback, details);
  }
}

export const logger = new Logger();

export default Logger;
