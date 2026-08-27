import { useEffect, useState } from "react";
import api from "../services/api";
import ClientCard from "../components/ClientCard";
import "../styles/Clients.css";

function Clients() {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState("name");

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            const response = await api.get("clients/");
            setClients(response.data);
        } catch (error) {
            console.error("Error fetching clients:", error);
        } finally {
            setLoading(false);
        }
    };

    const sortedClients = [...clients].sort((a, b) => {
        if (sortBy === "name") {
            return a.name.localeCompare(b.name);
        } else if (sortBy === "progress") {
            return b.progress - a.progress;
        }
        return 0;
    });

    return (
        <div className="clients-page">
            <div className="page-header">
                <h1>Clients</h1>
                <div className="sort-controls">
                    <label>Sort by:</label>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="sort-select"
                    >
                        <option value="name">Name</option>
                        <option value="progress">Progress</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <p>Loading clients...</p>
            ) : sortedClients.length > 0 ? (
                <div className="clients-grid">
                    {sortedClients.map((client) => (
                        <ClientCard key={client.id} client={client} />
                    ))}
                </div>
            ) : (
                <p className="empty-state">No clients found</p>
            )}
        </div>
    );
}

export default Clients;
