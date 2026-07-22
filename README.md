# DataViz Studio

DataViz Studio is a modern, responsive web application for interactive data visualization, CSV dataset exploration, and chart image export. Built with React, Vite, TypeScript, Tailwind CSS, and Recharts, it offers a sleek dark-themed workspace tailored for quick data analysis and high-quality visual reporting.

---

## Key Features

- **7 Interactive Chart Visualizations**:
  - **Bar Chart**: Compare discrete values across categories.
  - **Stacked Bar Chart**: View cumulative totals and sub-category breakdowns.
  - **Line Chart**: Track continuous trends and multi-series dynamics over time.
  - **Area Chart**: Highlight volume and magnitude with smooth gradient fills.
  - **Pie Chart**: Inspect proportional percentage distributions.
  - **Donut Chart**: Modern hollow ring breakdown for segment analysis.
  - **Scatter Plot**: Uncover correlations and variance between numeric variables.

- **Data Ingestion & CSV Ingestion**:
  - Drag-and-drop CSV file uploader.
  - Automatic CSV header parsing and data type inference (numerical vs string).
  - Pre-loaded sample dataset (`quarterly_revenue.csv`) for instant workspace setup.

- **Axis & Dimension Mapping**:
  - Dynamic X-axis category selector.
  - Multi-select Y-axis metric checkboxes with distinct color coding.

- **High-Resolution Export Options**:
  - **Export SVG**: Download clean vector graphics for web embedding or scaled printing.
  - **Export PNG**: Download high-DPI rasterized PNG image files rendered directly from the canvas.

- **Real-Time KPI Analytics**:
  - Automatically calculates Total Sum, Average, Maximum Value, and Total Data Points for active numeric fields.

- **Data Grid Preview**:
  - Sticky-header data table for raw CSV inspection with localized number formatting.

---

## Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 6
- **Language**: TypeScript
- **Styling**: Tailwind CSS & Custom CSS Themes
- **Charting Engine**: Recharts
- **Icon Set**: Lucide React

---

## Project Structure

```
c:\Users\dhruv\Downloads\DataViz Studio web app\
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── studio/
│   │   │       ├── Header.tsx           # Top navbar with dataset details & export controls
│   │   │       ├── Sidebar.tsx          # Chart selector, axis controls & file uploader
│   │   │       ├── ChartCanvas.tsx      # Main chart renderer handling 7 chart types
│   │   │       ├── KpiSummaryCards.tsx  # Dynamic analytics summary cards
│   │   │       └── DataPreviewTable.tsx # Raw CSV data preview grid
│   │   │   └── ui/                     # Shadcn UI component design system
│   │   ├── utils/
│   │   │   └── exportUtils.ts           # Canvas PNG and SVG export utility functions
│   │   ├── types.ts                     # Central TypeScript interfaces & CSV helpers
│   │   └── App.tsx                      # Main Studio workspace layout container
│   ├── styles/                          # Global CSS, theme definitions, and fonts
│   └── main.tsx                         # React application entry point
├── package.json                         # Dependencies and build scripts
├── vite.config.ts                       # Vite configuration
└── README.md                            # Project documentation
```

---

## Getting Started

### Prerequisites

Ensure you have Node.js (version 18 or later) installed on your system.

### Installation

1. Clone or extract the project files.
2. Navigate to the project root directory:
   ```bash
   cd "DataViz Studio web app"
   ```
3. Install project dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the local Vite development server:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173/`.

### Building for Production

To create an optimized production build:
```bash
npm run build
```

The output bundle will be generated in the `dist/` directory.

---

## Data Format Requirements

DataViz Studio supports `.csv` files structured as follows:

1. **Header Row**: The first row must contain column headers.
2. **Data Rows**: Subsequent rows must contain data values.
3. **Column Types**: At least one column should contain numeric values to map to the Y-axis.

### Example CSV Structure

```csv
Quarter,Revenue,Expenses,Profit
Q1 2024,187000,121000,66000
Q2 2024,214000,128000,86000
Q3 2024,252000,141000,111000
Q4 2024,289000,155000,134000
```