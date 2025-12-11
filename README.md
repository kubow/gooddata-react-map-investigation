# GoodData React Dashboard Integration

This project integrates a GoodData Dashboard component into a React application using Vite and TypeScript.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

1. Copy the `.env.template` file to `.env`:
   ```bash
   cp .env.template .env
   ```

2. Fill in your GoodData configuration in the `.env` file:
   - `VITE_GOODDATA_HOSTNAME`: Your GoodData Cloud or GoodData.CN hostname (e.g., `https://example.com` or `https://your-instance.gooddata.com`)
   - `VITE_GOODDATA_API_TOKEN`: Your GoodData API token (generate this in your GoodData Cloud/CN instance settings)
   - `VITE_GOODDATA_WORKSPACE_ID`: The identifier of the workspace you want to connect to
   - `VITE_GOODDATA_DASHBOARD_ID`: The identifier of the dashboard you want to display
   - `VITE_MAPBOX_TOKEN`: (Optional) Mapbox token if your dashboard uses map visualizations. Get your token from [Mapbox](https://account.mapbox.com/access-tokens/)

### 3. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port Vite assigns).

