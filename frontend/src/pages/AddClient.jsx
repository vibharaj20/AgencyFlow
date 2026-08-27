import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/AddClient.css";

function AddClient() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        contact_name: "",
        email: "",
        company_website: "",
        status: "ONBOARDING",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await api.post("clients/", formData);
            setLoading(false);
            navigate(`/client/${response.data.id}`);
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                "Error creating client. Please try again."
            );
            setLoading(false);
        }
    };

    return (
        <div className="add-client-page">
            <div className="form-container">
                <h1>Add New Client</h1>
                
                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="client-form">
                    <div className="form-group">
                        <label htmlFor="name">Client Name *</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="e.g., ABC Dental"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contact_name">Contact Name *</label>
                        <input
                            type="text"
                            id="contact_name"
                            name="contact_name"
                            value={formData.contact_name}
                            onChange={handleInputChange}
                            required
                            placeholder="e.g., Sarah Johnson"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="sarah@abcdental.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="company_website">Company Website</label>
                        <input
                            type="url"
                            id="company_website"
                            name="company_website"
                            value={formData.company_website}
                            onChange={handleInputChange}
                            placeholder="https://abcdental.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="status">Status</label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleInputChange}
                        >
                            <option value="ONBOARDING">Onboarding</option>
                            <option value="ACTIVE">Active</option>
                        </select>
                    </div>

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="btn-submit"
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Create Client"}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate("/clients")}
                            className="btn-cancel"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddClient;
