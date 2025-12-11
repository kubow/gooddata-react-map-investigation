import { BackendProvider, WorkspaceProvider } from "@gooddata/sdk-ui";
import { Dashboard } from "@gooddata/sdk-ui-dashboard";
import tigerFactory, { TigerTokenAuthProvider } from "@gooddata/sdk-backend-tiger";
import "./App.css";

// Empty TopBar component
const EmptyTopBar = () => null;

// FilterBar component with targets
const FilterBarWithTargets = () => {
  // You can customize this component as needed
  return null;
};

function App() {
  // Get configuration from environment variables
  const hostname = import.meta.env.VITE_GOODDATA_HOSTNAME;
  const apiToken = import.meta.env.VITE_GOODDATA_API_TOKEN;
  const workspaceId = import.meta.env.VITE_GOODDATA_WORKSPACE_ID;
  const dashboardId = import.meta.env.VITE_GOODDATA_DASHBOARD_ID;

  if (!hostname || !apiToken || !workspaceId || !dashboardId) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Configuration Error</h2>
        <p>Please ensure all required environment variables are set:</p>
        <ul>
          <li>VITE_GOODDATA_HOSTNAME</li>
          <li>VITE_GOODDATA_API_TOKEN</li>
          <li>VITE_GOODDATA_WORKSPACE_ID</li>
          <li>VITE_GOODDATA_DASHBOARD_ID</li>
        </ul>
        <p>See .env.template for more information.</p>
      </div>
    );
  }

  // Initialize the backend with API token authentication
  const backend = tigerFactory()
    .onHostname(hostname)
    .withAuthentication(new TigerTokenAuthProvider(apiToken));

  return (
    <BackendProvider backend={backend}>
      <WorkspaceProvider workspace={workspaceId}>
        <Dashboard
          dashboard={dashboardId}
          TopBarComponent={EmptyTopBar}
          FilterBarComponent={FilterBarWithTargets}
          config={{
            mapboxToken: import.meta.env.VITE_MAPBOX_TOKEN || undefined,
            hideShareButton: true,
            isExport: false,
          }}
        />
      </WorkspaceProvider>
    </BackendProvider>
  );
}

export default App;
