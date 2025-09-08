# URL Shortener Application

A React-based URL shortener web application built for Affordmed Technologies campus hiring evaluation. This application provides URL shortening functionality with comprehensive analytics and logging capabilities.

## 🚀 Features

### Core Functionality
- **URL Shortening**: Convert long URLs into short, manageable links
- **Custom Short Codes**: Option to provide custom short codes
- **Validity Management**: Set expiry time for shortened URLs (1-43,200 minutes)
- **Concurrent Limit**: Support up to 5 URLs at once
- **Click Tracking**: Track clicks with detailed analytics
- **Automatic Expiry**: URLs automatically expire based on validity period

### Analytics & Statistics
- **Comprehensive Dashboard**: View all shortened URLs and their statistics
- **Click Analytics**: Detailed click information including:
  - Timestamp of each click
  - Source of the click
  - Geographical location (simulated)
  - User agent information
- **URL Status**: Active vs. Expired URL tracking
- **Summary Statistics**: Total URLs, clicks, active/expired counts

### Logging System
- **Mandatory Logging Integration**: Custom logging middleware as required
- **Real-time Logs**: Live logging of all application activities
- **Multiple Log Levels**: Info, Warning, Error categorization
- **Detailed Tracking**: User actions, validations, API calls, and system events

## 🛠️ Technology Stack

- **Frontend Framework**: React 18.2.0
- **UI Library**: Material-UI (MUI) 5.14.19
- **Styling**: CSS3 + Material-UI components
- **State Management**: React Hooks (useState, useEffect)
- **Validation**: Custom client-side validation utilities
- **Logging**: Custom logging middleware system

## 📋 Requirements Compliance

This application meets all specified requirements:

✅ **React Application**: Built exclusively with React
✅ **Material UI**: Uses only Material-UI components (no ShadCN or other CSS libraries)
✅ **Localhost:3000**: Configured to run on http://localhost:3000
✅ **Client-side Application**: All functionality managed client-side
✅ **Mandatory Logging**: Extensive logging middleware integration
✅ **5 URL Limit**: Enforces maximum of 5 concurrent shortened URLs
✅ **URL Validation**: Client-side validation for all inputs
✅ **Expiry Management**: 30-minute default, custom validity periods
✅ **Unique Short Codes**: Automatic uniqueness validation
✅ **Statistics Page**: Comprehensive analytics dashboard
✅ **Error Handling**: User-friendly error messages
✅ **No Authentication**: Direct access without login/registration

## 🚦 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone or Create the Project**
   ```bash
   npx create-react-app url-shortener-app
   cd url-shortener-app
   ```

2. **Install Dependencies**
   ```bash
   npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
   ```

3. **Replace Default Files**
   - Replace the contents of `src/App.js`, `src/App.css`
   - Create the folder structure and add all component files
   - Add utility files for validation and logging

4. **Start Development Server**
   ```bash
   npm start
   ```

5. **Open Application**
   - Navigate to http://localhost:3000
   - The application will automatically open in your browser

## 📁 Project Structure

```
src/
├── components/
│   ├── URLShortener.js      # Main URL shortening interface
│   ├── URLStatistics.js     # Analytics and statistics display
│   └── Logger.js            # Logging interface component
├── utils/
│   ├── logger.js           # Logging middleware utility
│   └── validation.js       # Client-side validation functions
├── App.js                  # Main application component
├── App.css                 # Application styles
└── index.js               # Application entry point
```

## 🔧 Component Details

### URLShortener Component
- **Form Interface**: URL input, custom short code, validity period
- **Validation**: Client-side input validation
- **Display Results**: Shows all shortened URLs with expiry status
- **Click Handling**: Manages URL redirection and click tracking

### URLStatistics Component
- **Summary Cards**: Total URLs, clicks, active/expired counts
- **Detailed Analytics**: Individual URL statistics
- **Click History**: Timestamp, source, location, user agent data
- **Expiry Status**: Visual indicators for expired URLs

### Logger Component
- **Floating Interface**: Bottom-right logger toggle
- **Real-time Logs**: Live display of application events
- **Log Filtering**: Categorized by level (Info, Warning, Error)
- **Expandable Details**: Detailed log information on demand

## ⚙️ Configuration

### Default Settings
- **Default Validity**: 30 minutes
- **Maximum URLs**: 5 concurrent URLs
- **Short Code Length**: 6 characters (auto-generated)
- **Maximum Custom Code**: 20 characters
- **Application Port**: 3000

### Validation Rules
- **URLs**: Must include http:// or https://
- **Validity Period**: 1 to 43,200 minutes (30 days)
- **Short Codes**: Alphanumeric only, 1-20 characters
- **Uniqueness**: All short codes must be unique

## 🎯 Usage Instructions

### Creating Shortened URLs
1. Enter a valid URL (including http:// or https://)
2. Optionally provide a custom short code
3. Set validity period (default: 30 minutes)
4. Click "Shorten URL"
5. Copy the generated short URL

### Viewing Statistics
1. Click the "Statistics" tab
2. View summary dashboard
3. Examine individual URL analytics
4. Review click history details

### Monitoring Logs
1. Click the logger icon (bottom-right)
2. View real-time application logs
3. Expand log entries for detailed information
4. Filter by log level if needed

## 🔍 Features in Detail

### URL Shortening Process
1. **Input Validation**: Client-side validation of URL format
2. **Uniqueness Check**: Ensures short code uniqueness
3. **Expiry Calculation**: Sets expiry based on validity period
4. **Storage**: Stores URL data in React state
5. **Display**: Shows shortened URL with copy functionality

### Click Tracking
1. **Click Detection**: Captures click events on short URLs
2. **Data Collection**: Records timestamp, source, user agent
3. **Statistics Update**: Updates click count and detailed data
4. **Expiry Check**: Prevents clicks on expired URLs

### Logging System
1. **Event Capture**: Logs all user actions and system events
2. **Categorization**: Organizes logs by level and type
3. **Real-time Display**: Shows logs as they occur
4. **Detailed Information**: Provides context and metadata

## 🚨 Error Handling

The application includes comprehensive error handling:

- **Invalid URL Format**: Clear error messages for malformed URLs
- **Expired URLs**: Prevents access to expired short URLs
- **Duplicate Codes**: Validates uniqueness of custom short codes
- **Validation Errors**: Client-side validation with user feedback
- **System Errors**: Graceful handling of unexpected errors
