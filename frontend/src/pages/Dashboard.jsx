import { useEffect, useState } from "react";
import api from "../services/api";
import ClientCard from "../components/ClientCard";
import "../styles/Dashboard.css";

function Dashboard() {
    const [clients, setClients] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        onboarding: 0,
        completed: 0,
    });

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            const response = await api.get("clients/");
            setClients(response.data);

            const onboardingCount = response.data.filter(
                (c) => c.status === "ONBOARDING"
            ).length;
            const completedCount = response.data.filter(
                (c) => c.progress === 100
            ).length;

            setStats({
                total: response.data.length,
                onboarding: onboardingCount,
                completed: completedCount,
            });
        } catch (error) {
            console.error("Error fetching clients:", error);
        }
    };

    const clientsNeedingAttention = clients.filter(
        (c) => c.progress < 100
    ).slice(0, 3);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Client Onboarding Dashboard</h1>
                <p className="greeting">Good morning!</p>
            </div>

            <div className="stats-container">
                <div className="stat-card">
                    <h3>{stats.total}</h3>
                    <p>Clients</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.onboarding}</h3>
                    <p>Onboarding</p>
                </div>
                <div className="stat-card">
                    <h3>{stats.completed}</h3>
                    <p>Completed</p>
                </div>
            </div>

            <div className="section">
                <h2>Clients Needing Attention</h2>
                {clientsNeedingAttention.length > 0 ? (
                    <div className="clients-grid">
                        {clientsNeedingAttention.map((client) => (
                            <ClientCard key={client.id} client={client} />
                        ))}
                    </div>
                ) : (
                    <p className="empty-state">All clients are onboarded!</p>
                )}
            </div>

            <div className="section">
                <h2>All Clients</h2>
                {clients.length > 0 ? (
                    <div className="clients-grid">
                        {clients.map((client) => (
                            <ClientCard key={client.id} client={client} />
                        ))}
                    </div>
                ) : (
                    <p className="empty-state">No clients yet. Add one to get started!</p>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
