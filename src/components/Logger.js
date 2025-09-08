import React, { useState } from "react";
import {
  Drawer,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Chip,
  Button,
  Divider,
  Collapse,
} from "@mui/material";
import {
  BugReport,
  ExpandLess,
  ExpandMore,
  Clear,
  Info,
  Warning,
  Error,
} from "@mui/icons-material";

const Logger = ({ logs }) => {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const getLogIcon = (level) => {
    switch (level) {
      case "error":
        return <Error color="error" fontSize="small" />;
      case "warning":
        return <Warning color="warning" fontSize="small" />;
      case "info":
      default:
        return <Info color="info" fontSize="small" />;
    }
  };

  const getLogColor = (level) => {
    switch (level) {
      case "error":
        return "error";
      case "warning":
        return "warning";
      case "info":
      default:
        return "info";
    }
  };

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const clearLogs = () => {
    console.log("Clear logs requested");
  };

  return (
    <>
      <Box
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 1000,
        }}
      >
        <IconButton
          color="primary"
          onClick={toggleDrawer}
          sx={{
            bgcolor: "background.paper",
            boxShadow: 3,
            "&:hover": {
              bgcolor: "background.paper",
            },
          }}
        >
          <BugReport />
        </IconButton>
        {logs.length > 0 && (
          <Chip
            label={logs.length}
            color="primary"
            size="small"
            sx={{
              position: "absolute",
              top: -5,
              right: -5,
            }}
          />
        )}
      </Box>

      <Drawer
        anchor="right"
        open={open}
        onClose={toggleDrawer}
        sx={{
          "& .MuiDrawer-paper": {
            width: 400,
            maxWidth: "90vw",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6">Application Logs</Typography>
            <Box>
              <IconButton onClick={() => setExpanded(!expanded)} size="small">
                {expanded ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
              <IconButton onClick={clearLogs} size="small">
                <Clear />
              </IconButton>
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
            <Chip
              label={`Total: ${logs.length}`}
              size="small"
              variant="outlined"
            />
            <Chip
              label={`Errors: ${
                logs.filter((log) => log.level === "error").length
              }`}
              size="small"
              color="error"
              variant="outlined"
            />
            <Chip
              label={`Warnings: ${
                logs.filter((log) => log.level === "warning").length
              }`}
              size="small"
              color="warning"
              variant="outlined"
            />
            <Chip
              label={`Info: ${
                logs.filter((log) => log.level === "info").length
              }`}
              size="small"
              color="info"
              variant="outlined"
            />
          </Box>

          <Divider />

          <List sx={{ maxHeight: "calc(100vh - 200px)", overflow: "auto" }}>
            {logs.length === 0 ? (
              <ListItem>
                <ListItemText
                  primary="No logs available"
                  secondary="Application logs will appear here"
                />
              </ListItem>
            ) : (
              logs
                .slice()
                .reverse()
                .map((log, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <Box sx={{ width: "100%" }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        {getLogIcon(log.level)}
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{ wordBreak: "break-word" }}
                          >
                            {log.message}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {log.timestamp.toLocaleTimeString()}
                          </Typography>
                        </Box>
                        <Chip
                          label={log.level}
                          size="small"
                          color={getLogColor(log.level)}
                          variant="outlined"
                        />
                      </Box>

                      <Collapse in={expanded}>
                        {log.details && (
                          <Box
                            sx={{
                              mt: 1,
                              p: 1,
                              bgcolor: "grey.50",
                              borderRadius: 1,
                            }}
                          >
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Details:
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                fontFamily: "monospace",
                                fontSize: "0.75rem",
                              }}
                            >
                              {JSON.stringify(log.details, null, 2)}
                            </Typography>
                          </Box>
                        )}

                        <Box
                          sx={{
                            mt: 1,
                            p: 1,
                            bgcolor: "grey.50",
                            borderRadius: 1,
                          }}
                        >
                          <Typography variant="caption" color="text.secondary">
                            Full timestamp: {log.timestamp.toLocaleString()}
                          </Typography>
                        </Box>
                      </Collapse>

                      {index < logs.length - 1 && <Divider sx={{ mt: 2 }} />}
                    </Box>
                  </ListItem>
                ))
            )}
          </List>

          {logs.length > 0 && (
            <Box sx={{ mt: 2 }}>
              <Button
                variant="outlined"
                size="small"
                onClick={clearLogs}
                fullWidth
              >
                Clear All Logs
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </>
  );
};

export default Logger;
