import React, { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import {
  CssBaseline,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Tab,
  Tabs,
  Box,
} from "@mui/material";
import URLShortener from "./components/URLShortener";
import URLStatistics from "./components/URLStatistics";
import Logger from "./components/Logger";
import { logger } from "./utils/logger";
import "./App.css";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
});

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState(0);
  const [shortenedUrls, setShortenedUrls] = useState([]);
  const [logs, setLogs] = useState([]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    logger.info(
      `Tab changed to: ${newValue === 0 ? "URL Shortener" : "Statistics"}`,
      setLogs
    );
  };

  const addShortenedUrl = (urlData) => {
    setShortenedUrls((prev) => [...prev, urlData]);
    logger.info(
      `New URL shortened: ${urlData.originalUrl} -> ${urlData.shortCode}`,
      setLogs
    );
  };

  const updateUrlStats = (shortCode, clickData) => {
    setShortenedUrls((prev) =>
      prev.map((url) =>
        url.shortCode === shortCode
          ? {
              ...url,
              clicks: [...(url.clicks || []), clickData],
              totalClicks: (url.totalClicks || 0) + 1,
            }
          : url
      )
    );
    logger.info(`URL clicked: ${shortCode} from ${clickData.source}`, setLogs);
  };

  React.useEffect(() => {
    logger.info("URL Shortener Application Started", setLogs);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              URL Shortener App
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 2 }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="basic tabs example"
            >
              <Tab label="URL Shortener" />
              <Tab label="Statistics" />
            </Tabs>
          </Box>

          <TabPanel value={tabValue} index={0}>
            <URLShortener
              onUrlShortened={addShortenedUrl}
              onUrlClicked={updateUrlStats}
              shortenedUrls={shortenedUrls}
              setLogs={setLogs}
            />
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <URLStatistics shortenedUrls={shortenedUrls} setLogs={setLogs} />
          </TabPanel>
        </Container>

        <Logger logs={logs} />
      </div>
    </ThemeProvider>
  );
}

export default App;
