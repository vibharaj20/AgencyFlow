import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import TaskItem from "../components/TaskItem";
import ProgressBar from "../components/ProgressBar";
import "../styles/ClientDetails.css";

function ClientDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [client, setClient] = useState(null);
    const [reminder, setReminder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showReminder, setShowReminder] = useState(false);
    const [sendingReminder, setSendingReminder] = useState(false);

    useEffect(() => {
        fetchClientDetails();
    }, [id]);

    const fetchClientDetails = async () => {
        try {
            const response = await api.get(`clients/${id}/`);
            setClient(response.data);
        } catch (error) {
            console.error("Error fetching client:", error);
            navigate("/clients");
        } finally {
            setLoading(false);
        }
    };

    const handleTaskComplete = async (task) => {
        try {
            await api.patch(`tasks/${task.id}/`, {
                completed: !task.completed,
                completed_at: !task.completed ? new Date().toISOString() : null,
            });
            fetchClientDetails();
        } catch (error) {
            console.error("Error updating task:", error);
        }
    };

    const handleGenerateReminder = async () => {
        try {
            const response = await api.get(`clients/${id}/reminder/`);
            setReminder(response.data);
            setShowReminder(true);
        } catch (error) {
            console.error("Error generating reminder:", error);
        }
    };

    const copyReminderToClipboard = () => {
        navigator.clipboard.writeText(reminder.message);
        alert("Reminder copied to clipboard!");
    };

    const sendReminderEmail = async () => {
        setSendingReminder(true);
        try {
            const response = await api.post(`clients/${id}/send_reminder/`);
            alert(response.data.message);
        } catch (error) {
            console.error("Error sending reminder:", error);
            alert("The reminder could not be sent. Check the backend terminal.");
        } finally {
            setSendingReminder(false);
        }
    };

    if (loading) {
        return <div className="client-details">Loading...</div>;
    }

    if (!client) {
        return <div className="client-details">Client not found</div>;
    }

    return (
        <div className="client-details">
            <div className="details-header">
                <button onClick={() => navigate("/clients")} className="btn-back">
                    ← Back
                </button>
                <h1>{client.name}</h1>
            </div>

            <div className="details-container">
                <div className="client-info-section">
                    <h2>Contact Information</h2>
                    <div className="info-grid">
                        <div className="info-item">
                            <label>Contact Name</label>
                            <p>{client.contact_name}</p>
                        </div>
                        <div className="info-item">
                            <label>Email</label>
                            <p>{client.email}</p>
                        </div>
                        <div className="info-item">
                            <label>Website</label>
                            <p>{client.company_website || "Not provided"}</p>
                        </div>
                        <div className="info-item">
                            <label>Status</label>
                            <p>{client.status}</p>
                        </div>
                    </div>
                </div>

                <div className="progress-section">
                    <h2>Onboarding Progress</h2>
                    <div className="progress-display">
                        <ProgressBar progress={client.progress} />
                    </div>
                </div>

                <div className="tasks-section">
                    <h2>Onboarding Checklist</h2>
                    <div className="tasks-list">
                        {client.tasks.map((task) => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onTaskComplete={handleTaskComplete}
                            />
                        ))}
                    </div>
                </div>

                <div className="reminder-section">
                    <button
                        onClick={handleGenerateReminder}
                        className="btn-generate-reminder"
                    >
                        Generate Reminder
                    </button>
                </div>

                {showReminder && reminder && (
                    <div className="reminder-modal">
                        <div className="reminder-content">
                            <h2>Client Reminder</h2>
                            <div className="reminder-header">
                                <p><strong>To:</strong> {reminder.email}</p>
                                <p><strong>Client:</strong> {reminder.client}</p>
                            </div>
                            <div className="reminder-message">
                                <pre>{reminder.message}</pre>
                            </div>
                            <div className="reminder-actions">
                                <button
                                    onClick={copyReminderToClipboard}
                                    className="btn-copy"
                                >
                                    Copy Message
                                </button>
                                <button
                                    onClick={sendReminderEmail}
                                    className="btn-send"
                                    disabled={sendingReminder}
                                >
                                    {sendingReminder ? "Sending..." : "Send Email"}
                                </button>
                                <button
                                    onClick={() => setShowReminder(false)}
                                    className="btn-close"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ClientDetails;
