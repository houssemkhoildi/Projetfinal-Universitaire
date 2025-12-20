import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import EventList from './components/EventList';
import EventForm from './components/EventForm';
import type { Event } from './types/Event';
import { getallEvents, addEvent, editEvent, deleteEvent } from './service/api.ts';
import './App.css';

function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch all events on component mount
  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await getallEvents();
      // getallEvents() without id returns Event[]
      setEvents(Array.isArray(response.data) ? response.data : [response.data]);
    } catch (error) {
      console.error('Error fetching events:', error);
      alert('Failed to load events. Please make sure JSON server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddEvent = async (event: Event) => {
    try {
      const response = await addEvent(event);
      setEvents([...events, response.data]);
    } catch (error) {
      console.error('Error adding event:', error);
      alert('Failed to add event');
    }
  };

  const handleLikeEvent = async (id: number) => {
    try {
      const eventToUpdate = events.find(e => e.id === id);
      if (eventToUpdate) {
        const updatedEvent = { ...eventToUpdate, like: !eventToUpdate.like };
        await editEvent(id, updatedEvent);
        setEvents(events.map(e => e.id === id ? updatedEvent : e));
      }
    } catch (error) {
      console.error('Error updating event:', error);
      alert('Failed to update event');
    }
  };

  const handleDeleteEvent = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent(id);
        setEvents(events.filter(e => e.id !== id));
      } catch (error) {
        console.error('Error deleting event:', error);
        alert('Failed to delete event');
      }
    }
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          {loading ? (
            <div className="loading">Loading events...</div>
          ) : (
            <Routes>
              <Route
                path="/"
                element={
                  <EventList
                    events={events}
                    onLike={handleLikeEvent}
                    onDelete={handleDeleteEvent}
                  />
                }
              />
              <Route
                path="/add"
                element={<EventForm onAddEvent={handleAddEvent} />}
              />
            </Routes>
          )}
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

