# Nexus AI Analytics Project

This project is an AI business intelligence web app. A user uploads a business dataset, the backend cleans and understands the data, the analytics services calculate KPIs and advanced insights, and the frontend shows dashboards, chat answers, and downloadable reports.

## Simple Project Summary

The project works like this:

1. The user opens the browser app.
2. The user signs up or logs in.
3. The user uploads a CSV, Excel, JSON, or Parquet dataset.
4. The backend reads the file and checks the columns.
5. The backend maps user columns like sales, date, customer, country, and product to standard analytics fields.
6. The backend runs business analytics, NLP question answering, charts, and report generation.
7. The frontend shows the result as dashboard cards, charts, chat answers, advanced analysis pages, and PDF/HTML reports.

In interview words: this is a full-stack analytics platform where the browser is the user interface, Flask is the API layer, pandas and ML models process the data, NLP understands user questions, and the report service converts results into a business-ready output.

## Folder Structure

### `ai-bi-chatbot-project-main/`

This is the main project folder. It contains the app, analytics code, datasets, models, and supporting modules.

### `ai-bi-chatbot-project-main/data_preparation_pipeline/`

This folder prepares raw datasets before they are used for analysis.

What it does:

- Reads raw sales, finance, and HR datasets.
- Cleans missing values and duplicate rows.
- Converts date and numeric columns into usable formats.
- Creates useful features such as year, month, quarter, revenue, and profit.
- Builds a processed master dataset at `data/processed/master_dataset.csv`.
- Generates early EDA charts and a data dictionary.

Important subfolders:

- `data/raw/`: original input datasets.
- `data/processed/`: cleaned output dataset.
- `scripts/`: data cleaning, merging, feature engineering, EDA, and pipeline scripts.
- `reports/`: generated charts and data dictionary files.

### `ai-bi-chatbot-project-main/nlp_query_understanding/`

This folder understands user questions written in normal English.

What it does:

- Classifies the user question intent.
- Extracts entities such as metric, date range, product, country, customer, and top-N request.
- Builds a structured analytics query from the sentence.
- Formats analytics results back into readable English.

Example:

User asks: "Which country has the highest sales?"

This module understands that the intent is a ranking question, the metric is sales, and the grouping field is country.

### `ai-bi-chatbot-project-main/analytics_engine/`

This is the shared analytics engine. It contains reusable analysis logic that can be called by the backend or NLP layer.

What it does:

- KPI calculations.
- Growth analysis.
- Group-by and ranking analysis.
- Filtering.
- Forecasting.
- Churn, cohort, geography, affinity, and time series analysis.
- Insight generation.

This is the main calculation toolbox of the project.

### `ai-bi-chatbot-project-main/visualization_dashboard/`

This folder creates chart and insight outputs.

What it does:

- Converts analytics data into visualization-friendly format.
- Generates charts for monthly revenue, country revenue, product revenue, and top customers.
- Generates short business insight text.
- Stores visualization report outputs.

The main web app calls this folder through the visualization adapter in the backend.

### `ai-bi-chatbot-project-main/web_analytics_platform/`

This is the main full-stack web application. It has the Flask backend and the browser frontend.

Important subfolders:

- `backend/`: Flask API, authentication, upload handling, analytics orchestration, chat, reports, and exports.
- `frontend/`: browser UI built with HTML, CSS, and JavaScript.
- `models/`: trained ML model files used for column mapping, churn, segmentation, and forecasting.
- `data/`: sample datasets and compatibility test data.
- `notebooks/`: model training and experiment notebooks.

### `ai-bi-chatbot-project-main/web_analytics_platform/backend/`

This is the server side of the app.

Important files:

- `app.py`: starts the Flask app, configures CORS, registers API routes, and serves the frontend.
- `config.py`: stores paths, upload limits, model paths, CORS settings, cleanup settings, and API keys.
- `api/auth_routes.py`: signup, login, logout, and profile APIs.
- `api/analysis_routes.py`: upload, preview, mapping, analysis, dashboard, chat, reports, exports, and advanced modules.
- `services/data_processor.py`: reads uploaded files, cleans data, maps columns, validates data quality, and creates dataset profiles.
- `services/real_analytics_service.py`: calculates KPIs, trends, customer segments, forecasts, churn, CLV, anomalies, and other advanced modules.
- `services/unified_nlp_analytics.py`: connects user questions to the NLP module and analytics engine.
- `services/team4_visualization_adapter.py`: connects the visualization module to the web app.
- `services/report_generator.py`: creates Markdown, HTML, and PDF reports.
- `auth/auth_handler.py`: stores users and report metadata in JSON.

### `ai-bi-chatbot-project-main/web_analytics_platform/frontend/`

This is what the user sees in the browser.

Important files:

- `index.html`: main browser page.
- `js/app.js`: starts the frontend app and registers pages.
- `js/core/ApiClient.js`: sends requests from the browser to Flask.
- `js/views/AuthView.js`: login and signup screen.
- `js/views/UploadView.js`: file upload and column mapping screen.
- `js/views/DashboardView.js`: KPI cards, charts, and summary dashboard.
- `js/views/AdvancedView.js`: advanced analytics module results.
- `js/views/ChatView.js`: chat interface for asking questions about the uploaded data.
- `js/views/ReportView.js`: report history, preview, and download screen.

## End-To-End Flow

### 1. User Input

The project gets input in these ways:

- Account input: name, email, and password during signup/login.
- Dataset input: uploaded CSV, Excel, JSON, or Parquet file.
- Mapping input: optional user corrections when the system guesses columns.
- Chat input: natural language questions typed by the user.
- Report input: user request to generate or download a report.

### 2. Frontend Sends Input To Backend

The frontend uses `ApiClient.js` to call Flask APIs at `http://127.0.0.1:5000`.

Common API calls:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/analysis/upload`
- `GET /api/analysis/preview/<file_id>`
- `GET /api/analysis/mapping-suggestions/<file_id>`
- `POST /api/analysis/remap/<file_id>`
- `POST /api/analysis/analyze/<file_id>`
- `GET /api/analysis/dashboard-data/<file_id>`
- `POST /api/analysis/chat/<file_id>`
- `POST /api/analysis/generate-report/<file_id>`
- `GET /api/analysis/report-preview/<report_id>`
- `GET /api/analysis/report-download/<report_id>/<format>`

### 3. Backend Reads And Prepares Data

When the user uploads a dataset:

1. Flask receives the file in `analysis_routes.py`.
2. The file is saved in `backend/uploads/`.
3. `DataProcessor` reads the file with pandas.
4. The data is cleaned and sanitized.
5. The system creates a profile with row count, column names, missing values, and sample rows.
6. The column mapper tries to match uploaded columns to expected analytics fields.
7. The dataset is stored in memory for that user using a generated `file_id`.

### 4. Backend Runs Analytics

When the user clicks analyze:

1. `analysis_routes.py` gets the uploaded dataframe using the `file_id`.
2. `real_analytics_service.py` calculates KPIs and advanced modules.
3. `analytics_engine/` provides reusable calculations like filtering, grouping, ranking, forecasting, churn, cohort, geography, and insight generation.
4. `team4_visualization_adapter.py` calls `visualization_dashboard/` to create chart outputs.
5. Results are stored in memory and recent summaries are saved in `recent_analyses.json`.

### 5. Chat Question Flow

When the user asks a question in the chat screen:

1. The frontend sends the question to `POST /api/analysis/chat/<file_id>`.
2. `unified_nlp_analytics.py` sends the text to `nlp_query_understanding/`.
3. The NLP module detects intent and extracts entities.
4. A structured analytics query is created.
5. The analytics engine processes the query on the uploaded dataframe.
6. The response generator converts the result into a simple answer for the user.

Example:

Input: "Show top 5 customers by revenue"

Output: a ranked answer with the highest revenue customers, plus chart/table data when available.

### 6. Report Flow

When the user generates a report:

1. The backend collects KPIs, data quality, advanced module outputs, charts, and insights.
2. `report_generator.py` creates report content.
3. The report is saved in `backend/reports/`.
4. The user can preview HTML in the browser.
5. The user can download a PDF. The app tries WeasyPrint first and falls back to ReportLab if needed.
6. Report metadata is stored with the user account in `credentials_of_users.json`.

## How The Project Delivers Output To The User

The user receives output in four main forms:

- Dashboard: KPI cards, trend charts, category summaries, and customer information.
- Advanced analytics: cohort, geography, time series, churn, sales forecast, product affinity, CLV, repeat purchase, health score, anomalies, product performance, and promotional impact.
- Chat answer: plain English answer to a business question.
- Report: HTML preview and downloadable PDF report.

## How To Run The Project

Run these commands from PowerShell.

### 1. Go To The Backend

```powershell
cd C:\Users\Tejas\Desktop\buisinessanalytics platform\ai-bi-chatbot-project-main\web_analytics_platform\backend
```

### 2. Install Backend Dependencies

```powershell
python -m pip install -r requirements.txt
```

### 3. Start The Backend

```powershell
python app.py
```

The backend starts at:

```text
http://127.0.0.1:5000
```

Health check:

```text
http://127.0.0.1:5000/api/health
```

If port `5000` is already busy, the backend automatically chooses the next available port and prints the selected server URL.

### 4. Start The Frontend

Open a second PowerShell window:

```powershell
cd C:\Users\Tejas\Desktop\buisinessanalytics platform\ai-bi-chatbot-project-main\web_analytics_platform\frontend
python -m http.server 3000
```

Open this in the browser:

```text
http://127.0.0.1:3000
```

## How To Explain This Project In An Interview

You can say:

"This is a full-stack AI analytics platform. The user uploads a business dataset through the frontend. The Flask backend reads the file, cleans it, maps its columns to standard business fields, and stores the dataframe for that session. Then the analytics service calculates KPIs, customer insights, forecasts, churn, CLV, and other advanced modules. The NLP module allows the user to ask business questions in plain English by classifying intent and extracting entities. The visualization module creates charts, and the report generator creates HTML and PDF reports. The final output is delivered to the user as dashboards, chat answers, advanced analytics pages, and downloadable reports."

## Useful Test Commands

Run backend tests:

```powershell
cd C:\Users\Tejas\Desktop\buisinessanalytics platform\ai-bi-chatbot-project-main\web_analytics_platform\backend
python -m pytest tests -q
```

Run report-related tests:

```powershell
cd C:\Users\Tejas\Desktop\buisinessanalytics platform\ai-bi-chatbot-project-main\web_analytics_platform\backend
python -m pytest tests/test_report_advanced_summary.py tests/test_report_history.py -q
```

Run the frontend syntax helper:

```powershell
cd C:\Users\Tejas\Desktop\buisinessanalytics platform
node test_syntax.js
```

## Runtime Storage

Temporary in-memory storage:

- Uploaded dataframes.
- Analysis results.
- Chat history for the running backend process.
- Async analysis jobs.

Persistent files:

- `web_analytics_platform/backend/uploads/`: uploaded files.
- `web_analytics_platform/backend/reports/`: generated reports.
- `web_analytics_platform/backend/credentials_of_users.json`: users and report metadata.
- `web_analytics_platform/backend/recent_analyses.json`: recent analysis summaries.

## Notes

- The app works best when the uploaded dataset has columns related to date, sales/revenue, customer, product/category, country/region, quantity, or order id.
- The backend supports demo/development behavior, but real analysis works after uploading a valid dataset.
- Generated files such as reports and uploads are runtime artifacts.
