import type { Event } from '../types/Event';

interface EventCardProps {
    event: Event;
    onLike: (id: number) => void;
    onDelete: (id: number) => void;
}

function EventCard({ event, onLike, onDelete }: EventCardProps) {
    return (
        <div className="event-card">
            <div className="event-image-container">
                <img
                    src={event.img}
                    alt={event.name}
                    className="event-image"
                    onError={(e) => {
                        e.currentTarget.src = 'placeholder.jpg';
                    }}
                />
                {event.nbTickets === 0 && (
                    <div className="sold-out-overlay">
                        <img src="sold_out.png" alt="Sold Out" className="sold-out-badge" />
                    </div>
                )}
            </div>

            <div className="event-content">
                <h3 className="event-name">{event.name}</h3>
                <p className="event-description">{event.description}</p>

                <div className="event-details">
                    <div className="detail-item">
                        <span className="detail-label">Price:</span>
                        <span className="detail-value">{event.price} TND</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">Participants:</span>
                        <span className="detail-value">{event.nbParticipants}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">Tickets:</span>
                        <span className="detail-value">{event.nbTickets}</span>
                    </div>
                </div>

                <div className="event-actions">
                    <button
                        className={`like-btn ${event.like ? 'liked' : ''}`}
                        onClick={() => event.id && onLike(event.id)}
                        aria-label="Like event"
                    >
                        <span className="heart-icon">{event.like ? '❤️' : '🤍'}</span>
                    </button>

                    <button
                        className="delete-btn"
                        onClick={() => event.id && onDelete(event.id)}
                        aria-label="Delete event"
                    >
                        🗑️ Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EventCard;
