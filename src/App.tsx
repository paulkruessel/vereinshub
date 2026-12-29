import './App.css';
import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dash from './dash/dash.tsx';
import Footer from './footer/footer.tsx';
import Navbar from './navbar/Navbar.tsx';
import Members from './members/Members.tsx';
import MemberDetail from './members/member-card/MemberDetail.tsx';
import Events from './events/Events.tsx';
import type { ClubEvent, Member } from './types.ts';
import EventDetail from './events/event-card/EventDetail.tsx';
import EventForm from './events/event-form/EventForm.tsx';
import NotFoundPage from './not-found-page/NotFoundPage.tsx';
import { CURRENT_USER_ID } from './data/currentUser.ts';
import { members } from './data/members.ts';
import {
    createClubEvent,
    fetchClubEvents,
    setRegistration,
    type NewClubEvent,
} from './api/events.ts';

function App() {
    const [events, setEvents] = useState<ClubEvent[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);
    const [currentUser] = useState<Member | undefined>(() =>
        members.find((m) => m.id === CURRENT_USER_ID),
    );

    useEffect(() => {
        fetchClubEvents()
            .then(setEvents)
            .catch(() =>
                setError('Die Veranstaltungen konnten nicht geladen werden.'),
            )
            .finally(() => setIsLoading(false));
    }, [attempt]);

    function retry() {
        setError(null);
        setIsLoading(true);
        setAttempt((prev) => prev + 1);
    }

    async function addEvent(data: NewClubEvent): Promise<ClubEvent> {
        const newEvent = await createClubEvent(data);
        setEvents((prev) => [...prev, newEvent]);
        return newEvent;
    }

    async function toggleAttendance(eventId: number) {
        const event = events.find((e) => e.id === eventId);
        if (!event) return;

        const isAttending = event.attendeeIds.includes(CURRENT_USER_ID);
        try {
            const updated = await setRegistration(eventId, !isAttending);
            setEvents((prev) =>
                prev.map((e) => (e.id === eventId ? updated : e)),
            );
        } catch {
            setError('Deine Anmeldung konnte nicht gespeichert werden.');
        }
    }

    return (
        <BrowserRouter>
            <Navbar />

            {isLoading ? (
                <main>
                    <p role="status">Veranstaltungen werden geladen …</p>
                </main>
            ) : error ? (
                <main>
                    <p role="alert">{error}</p>
                    <button type="button" className="vh-btn" onClick={retry}>
                        Erneut versuchen
                    </button>
                </main>
            ) : (
                <Routes>
                    <Route
                        path="/"
                        element={
                            <Dash events={events} currentUser={currentUser} />
                        }
                    />
                    <Route path="/members" element={<Members />}>
                        <Route
                            path=":id"
                            element={<MemberDetail events={events} />}
                        />
                    </Route>
                    <Route path="/events" element={<Events events={events} />}>
                        <Route
                            path="new"
                            element={<EventForm onCreate={addEvent} />}
                        />
                        <Route
                            path=":id"
                            element={
                                <EventDetail
                                    events={events}
                                    onToggleAttendance={toggleAttendance}
                                />
                            }
                        />
                    </Route>

                    {/* 404 immer als letzte Route */}
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            )}
            <Footer />
        </BrowserRouter>
    );
}

export default App;
