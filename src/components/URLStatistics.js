import React from "react";
import {
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
} from "@mui/material";
import MouseIcon from "@mui/icons-material/Mouse";

import {
  Timeline,
  AccessTime,
  Language,
} from "@mui/icons-material";
import { logger } from "../utils/logger";

const URLStatistics = ({ shortenedUrls, setLogs }) => {
  React.useEffect(() => {
    logger.info("Statistics page accessed", setLogs);
  }, [setLogs]);

  const isExpired = (expiryDate) => {
    return new Date() > new Date(expiryDate);
  };

  const getTotalClicks = () => {
    return shortenedUrls.reduce(
      (total, url) => total + (url.totalClicks || 0),
      0
    );
  };

  const getActiveUrls = () => {
    return shortenedUrls.filter((url) => !isExpired(url.expiryDate)).length;
  };

  const getExpiredUrls = () => {
    return shortenedUrls.filter((url) => isExpired(url.expiryDate)).length;
  };

  if (shortenedUrls.length === 0) {
    return (
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          URL Statistics
        </Typography>
        <Alert severity="info">
          No URLs have been shortened yet. Create some shortened URLs to see
          statistics here.
        </Alert>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        URL Statistics Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Language color="primary" />
                <Typography variant="h6">{shortenedUrls.length}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Total URLs Created
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <MouseIcon color="success" />
                <Typography variant="h6">{getTotalClicks()}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Total Clicks
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Timeline color="info" />
                <Typography variant="h6">{getActiveUrls()}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Active URLs
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <AccessTime color="error" />
                <Typography variant="h6">{getExpiredUrls()}</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Expired URLs
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Detailed URL Analytics
        </Typography>

        {shortenedUrls.map((url) => (
          <Card
            key={url.id}
            sx={{
              mb: 3,
              bgcolor: isExpired(url.expiryDate) ? "#ffebee" : "inherit",
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  mb: 2,
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h6"
                    sx={{ fontFamily: "monospace", mb: 1 }}
                  >
                    {url.shortCode}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ wordBreak: "break-all", mb: 1 }}
                  >
                    {url.originalUrl}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", gap: 1 }}>
                  {isExpired(url.expiryDate) ? (
                    <Chip label="EXPIRED" color="error" size="small" />
                  ) : (
                    <Chip label="ACTIVE" color="success" size="small" />
                  )}
                  <Chip
                    label={`${url.totalClicks || 0} clicks`}
                    variant="outlined"
                    size="small"
                  />
                </Box>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Typography variant="caption" color="text.secondary">
                    Created
                  </Typography>
                  <Typography variant="body2">
                    {url.createdAt.toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Typography
                    variant="caption"
                    color={
                      isExpired(url.expiryDate) ? "error" : "text.secondary"
                    }
                  >
                    Expires
                  </Typography>
                  <Typography
                    variant="body2"
                    color={isExpired(url.expiryDate) ? "error" : "inherit"}
                  >
                    {new Date(url.expiryDate).toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Typography variant="caption" color="text.secondary">
                    Validity Period
                  </Typography>
                  <Typography variant="body2">
                    {url.validityPeriod} minutes
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Typography variant="caption" color="text.secondary">
                    Short URL
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                    {url.shortUrl}
                  </Typography>
                </Grid>
              </Grid>

              {url.clicks && url.clicks.length > 0 ? (
                <>
                  <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
                    Click History ({url.clicks.length} clicks)
                  </Typography>
                  <TableContainer sx={{ maxHeight: 300 }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Timestamp</TableCell>
                          <TableCell>Source</TableCell>
                          <TableCell>Location</TableCell>
                          <TableCell>User Agent</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {url.clicks
                          .slice(-10)
                          .reverse()
                          .map((click, index) => (
                            <TableRow key={index}>
                              <TableCell>
                                {new Date(click.timestamp).toLocaleString()}
                              </TableCell>
                              <TableCell>{click.source}</TableCell>
                              <TableCell>{click.location}</TableCell>
                              <TableCell
                                sx={{
                                  maxWidth: 200,
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {click.userAgent.substring(0, 50)}...
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                  {url.clicks.length > 10 && (
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ mt: 1, display: "block" }}
                    >
                      Showing last 10 clicks of {url.clicks.length} total
                    </Typography>
                  )}
                </>
              ) : (
                <Alert severity="info" sx={{ mt: 2 }}>
                  No clicks recorded for this URL yet.
                </Alert>
              )}
            </CardContent>
          </Card>
        ))}
      </Paper>
    </Box>
  );
};

export default URLStatistics;
