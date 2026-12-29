import type { ClubEvent } from '../types';

function toClubEvent(clubEvent: ClubEvent): ClubEvent {
    return {
        ...clubEvent,
        startDate: new Date(clubEvent.startDate),
        endDate: clubEvent.endDate ? new Date(clubEvent.endDate) : undefined,
    };
}

export async function fetchClubEvents(): Promise<ClubEvent[]> {
    const response = await fetch('/api/v1/events');

    if (!response.ok) {
        throw new Error(
            `Events konnten nicht geladen werden (${response.status})`,
        );
    }

    const data = await response.json();

    return data.map(toClubEvent);
}

export type NewClubEvent = Omit<
    ClubEvent,
    'id' | 'organizerId' | 'attendeeIds'
>;
export async function createClubEvent(data: NewClubEvent): Promise<ClubEvent> {
    const response = await fetch('/api/v1/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error(
            `Event konnte nicht erstellt werden (${response.status})`,
        );
    }

    const createdEventData = await response.json();

    return toClubEvent(createdEventData);
}

export async function setRegistration(
    eventId: number,
    hasAccepted: boolean,
): Promise<ClubEvent> {
    const response = await fetch(`/api/v1/events/${eventId}/registrations/me`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hasAccepted }),
    });

    if (!response.ok) {
        throw new Error(
            `Registrierung konnte nicht gesetzt werden (${response.status})`,
        );
    }

    const clubEventRegisteredTo = await response.json();

    return toClubEvent(clubEventRegisteredTo);
}
