import axios, { type AxiosResponse } from 'axios';
import type { Event } from '../types/Event';

const url = 'http://localhost:3001/events';

export const getallEvents = async (id?: number): Promise<AxiosResponse<Event | Event[]>> => {
    if (id) {
        return await axios.get<Event>(`${url}/${id}`);
    }
    return await axios.get<Event[]>(url);
};

export const addEvent = async (event: Event): Promise<AxiosResponse<Event>> => {
    return await axios.post<Event>(url, event);
};

export const editEvent = async (id: number, event: Event): Promise<AxiosResponse<Event>> => {
    return await axios.put<Event>(`${url}/${id}`, event);
};

export const deleteEvent = async (id: number): Promise<AxiosResponse<void>> => {
    return await axios.delete(`${url}/${id}`);
};
