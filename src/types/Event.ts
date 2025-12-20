// Event type definition
export interface Event {
    id?: number;
    name: string;
    description: string;
    img: string;
    price: number;
    nbTickets: number;
    nbParticipants: number;
    like: boolean;
}
