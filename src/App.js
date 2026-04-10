import { BrowserRouter as Router } from "react-router-dom";
import { useRoutes } from "react-router-dom";
import { routes } from "./routes";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

function AppRoutes() {
  const routing = useRoutes(routes);
  return routing;
}

export default App;
