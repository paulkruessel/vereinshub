import type { ClubEvent } from "../types";

export async function fetchClubEvents(): Promise<ClubEvent[]> {
    const response = await fetch('/api/v1/events')

    if (!response.ok) {
        throw new Error(`Events konnten nicht geladen werden (${response.status})`);
    }

    const data = await response.json();

    return data.map((clubEvent: ClubEvent) => ({
        ...clubEvent,
        startDate: new Date(clubEvent.startDate),
        endDate: clubEvent.endDate ? new Date(clubEvent.endDate) : undefined,
    }));
}