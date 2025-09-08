import React, { useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  Card,
  CardContent,
  Chip,
  IconButton,
  Tooltip,
  Grid,
  Divider,
} from "@mui/material";
import { ContentCopy, Launch, Delete } from "@mui/icons-material";
import { validateUrl, generateShortCode } from "../utils/validation";
import { logger } from "../utils/logger";

const URLShortener = ({
  onUrlShortened,
  onUrlClicked,
  shortenedUrls,
  setLogs,
}) => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customShortCode, setCustomShortCode] = useState("");
  const [validityPeriod, setValidityPeriod] = useState(30);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateUrl(originalUrl)) {
      setError("Please enter a valid URL (must include http:// or https://)");
      logger.error("Invalid URL format entered", setLogs);
      return;
    }

    if (validityPeriod < 1 || validityPeriod > 43200) {
     
      setError("Validity period must be between 1 and 43200 minutes (30 days)");
      logger.error("Invalid validity period entered", setLogs);
      return;
    }
    if (shortenedUrls.length >= 5) {
      setError("Maximum of 5 URLs can be shortened concurrently");
      logger.error("Maximum URL limit reached", setLogs);
      return;
    }

    let shortCode = customShortCode.trim();
    if (!shortCode) {
      shortCode = generateShortCode();
    } else {
      if (shortenedUrls.some((url) => url.shortCode === shortCode)) {
        setError(
          "This short code already exists. Please choose a different one."
        );
        logger.error(`Duplicate short code attempted: ${shortCode}`, setLogs);
        return;
      }

      if (!/^[a-zA-Z0-9]+$/.test(shortCode) || shortCode.length > 20) {
        setError("Short code must be alphanumeric and max 20 characters");
        logger.error("Invalid custom short code format", setLogs);
        return;
      }
    }
    const urlData = {
      id: Date.now(),
      originalUrl,
      shortCode,
      shortUrl: `http://localhost:3000/${shortCode}`,
      createdAt: new Date(),
      expiryDate: new Date(Date.now() + validityPeriod * 60 * 1000),
      validityPeriod,
      clicks: [],
      totalClicks: 0,
    };

    onUrlShortened(urlData);
    setSuccess(`URL shortened successfully! Short code: ${shortCode}`);

   
    setOriginalUrl("");
    setCustomShortCode("");
    setValidityPeriod(30);

    logger.info(
      `URL shortened successfully: ${originalUrl} -> ${shortCode}`,
      setLogs
    );
  };

  const handleCopy = (shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    logger.info(`Short URL copied to clipboard: ${shortUrl}`, setLogs);
  };

  const handleRedirect = (urlData) => {
    const now = new Date();
    if (now > new Date(urlData.expiryDate)) {
      setError(`Short URL ${urlData.shortCode} has expired`);
      logger.error(
        `Expired URL access attempted: ${urlData.shortCode}`,
        setLogs
      );
      return;
    }

    const clickData = {
      timestamp: now,
      source: "Direct Click",
      location: "Local",
      userAgent: navigator.userAgent,
    };

    onUrlClicked(urlData.shortCode, clickData);
    window.open(urlData.originalUrl, "_blank");
    logger.info(`Redirecting to: ${urlData.originalUrl}`, setLogs);
  };

  const isExpired = (expiryDate) => {
    return new Date() > new Date(expiryDate);
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        URL Shortener
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Shorten a New URL
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            fullWidth
            label="Original URL"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            margin="normal"
            required
            placeholder="https://example.com/very-long-url"
            helperText="Enter the full URL including http:// or https://"
          />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Custom Short Code (Optional)"
                value={customShortCode}
                onChange={(e) => setCustomShortCode(e.target.value)}
                margin="normal"
                placeholder="my-custom-code"
                helperText="Alphanumeric characters only, max 20 chars"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Validity Period (minutes)"
                value={validityPeriod}
                onChange={(e) =>
                  setValidityPeriod(parseInt(e.target.value) || 30)
                }
                margin="normal"
                inputProps={{ min: 1, max: 43200 }}
                helperText="Default: 30 minutes, Max: 30 days (43200 min)"
              />
            </Grid>
          </Grid>

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {success}
            </Alert>
          )}

          <Button
            type="submit"
            variant="contained"
            sx={{ mt: 3 }}
            disabled={!originalUrl.trim()}
          >
            Shorten URL
          </Button>
        </Box>
      </Paper>

      {shortenedUrls.length > 0 && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Your Shortened URLs ({shortenedUrls.length}/5)
          </Typography>

          {shortenedUrls.map((url) => (
            <Card
              key={url.id}
              sx={{
                mb: 2,
                bgcolor: isExpired(url.expiryDate) ? "#ffebee" : "inherit",
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: 1,
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ wordBreak: "break-all" }}
                  >
                    Original: {url.originalUrl}
                  </Typography>
                  {isExpired(url.expiryDate) && (
                    <Chip label="EXPIRED" color="error" size="small" />
                  )}
                </Box>

                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
                >
                  <Typography
                    variant="body1"
                    sx={{ fontFamily: "monospace", fontWeight: "bold" }}
                  >
                    {url.shortUrl}
                  </Typography>
                  <Tooltip title="Copy to clipboard">
                    <IconButton
                      size="small"
                      onClick={() => handleCopy(url.shortUrl)}
                    >
                      <ContentCopy fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Open original URL">
                    <IconButton
                      size="small"
                      onClick={() => handleRedirect(url)}
                      disabled={isExpired(url.expiryDate)}
                    >
                      <Launch fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>

                <Divider sx={{ my: 1 }} />

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Created: {url.createdAt.toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography
                      variant="caption"
                      color={
                        isExpired(url.expiryDate) ? "error" : "text.secondary"
                      }
                    >
                      Expires: {new Date(url.expiryDate).toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Total Clicks: {url.totalClicks || 0}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary">
                      Validity: {url.validityPeriod} minutes
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Paper>
      )}
    </Box>
  );
};

export default URLShortener;
