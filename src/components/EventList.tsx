import EventCard from './EventCard';
import type { Event } from '../types/Event';

interface EventListProps {
    events: Event[];
    onLike: (id: number) => void;
    onDelete: (id: number) => void;
}

function EventList({ events, onLike, onDelete }: EventListProps) {
    return (
        <div className="event-list-container">
            <h2 className="page-title">All Events</h2>
            {events.length === 0 ? (
                <div className="no-events">
                    <p>No events available. Add your first event!</p>
                </div>
            ) : (
                <div className="events-grid">
                    {events.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                            onLike={onLike}
                            onDelete={onDelete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default EventList;
