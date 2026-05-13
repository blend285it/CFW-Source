import "./App.css";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./lib/hooks/useAuth";
import Routes from "./routes";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes />
      </AuthProvider>
    </>
  );
}

export default App;
