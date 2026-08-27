import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import ClientDetails from "./pages/ClientDetails";
import AddClient from "./pages/AddClient";
import "./styles/App.css";

function App() {
    return (
        <Router>
            <div className="app-container">
                <Navbar />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/clients" element={<Clients />} />
                        <Route path="/client/:id" element={<ClientDetails />} />
                        <Route path="/add-client" element={<AddClient />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
