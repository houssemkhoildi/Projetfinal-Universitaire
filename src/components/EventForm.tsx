import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Event } from '../types/Event';

interface EventFormProps {
    onAddEvent: (event: Event) => void;
}

function EventForm({ onAddEvent }: EventFormProps) {
    const navigate = useNavigate();

    const [formData, setFormData] = useState<Event>({
        name: '',
        description: '',
        img: '',
        price: 0,
        nbTickets: 0,
        nbParticipants: 0,
        like: false,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' || name === 'nbTickets' || name === 'nbParticipants'
                ? Number(value)
                : value
        }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.name || !formData.description) {
            alert('Please fill in all required fields');
            return;
        }

        await onAddEvent(formData);

        // Reset form
        setFormData({
            name: '',
            description: '',
            img: '',
            price: 0,
            nbTickets: 0,
            nbParticipants: 0,
            like: false,
        });

        // Navigate back to events list
        navigate('/');
    };

    return (
        <div className="form-container">
            <h2 className="page-title">Add New Event</h2>
            <form onSubmit={handleSubmit} className="event-form">
                <div className="form-group">
                    <label htmlFor="name">Event Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter event name"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description *</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        placeholder="Enter event description"
                        rows={4}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="img">Image Filename</label>
                    <input
                        type="text"
                        id="img"
                        name="img"
                        value={formData.img}
                        onChange={handleChange}
                        placeholder="e.g., event1.jpg"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="price">Price (TND)</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="nbTickets">Available Tickets</label>
                        <input
                            type="number"
                            id="nbTickets"
                            name="nbTickets"
                            value={formData.nbTickets}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="nbParticipants">Participants</label>
                        <input
                            type="number"
                            id="nbParticipants"
                            name="nbParticipants"
                            value={formData.nbParticipants}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="submit-btn">
                        Add Event
                    </button>
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={() => navigate('/')}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EventForm;
