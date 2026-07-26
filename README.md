# Auditly - Website Audit Tool

Auditly is a website audit tool that analyzes any public website and provides a simple health report. It checks important website metrics and displays the results in a clean dashboard.

## Features

- Website Health Score
- HTTP Status
- Response Time
- SEO Score
- Accessibility Score
- Page Title
- Meta Description
- H1 Detection
- Missing Image ALT Detection
- Word Count
- PDF Report
- JSON Export
- Copy Report

## Tech Stack

- React.js
- Tailwind CSS
- Node.js
- Express.js
- Cheerio

## Installation

```bash
npm install
npm run dev
```

## API

**POST** `/api/audit`

Request

```json
{
  "url": "https://example.com"
}
```

## Design Decisions

- Simple one-page interface
- Dashboard-based report visualization
- Graceful error handling

## Error Handling

- Invalid URL
- Network Error
- Timeout
- Non-HTML Response

## Built For

Digital Heroes Internship Qualification Task