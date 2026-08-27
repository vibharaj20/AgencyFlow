import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar";
import "../styles/ClientCard.css";

function ClientCard({ client }) {
    const incompleteTasks = client.tasks.filter(task => !task.completed).length;

    return (
        <div className="client-card">
            <h3>{client.name}</h3>
            <p className="contact-info">{client.contact_name} - {client.email}</p>
            <ProgressBar progress={client.progress} />
            {incompleteTasks > 0 && (
                <p className="incomplete-count">
                    {incompleteTasks} onboarding items remaining
                </p>
            )}
            <Link to={`/client/${client.id}`} className="btn-view">
                View Client
            </Link>
        </div>
    );
}

export default ClientCard;
