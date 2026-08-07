// This should be kept in sync manually with /api/src/validations/event
export type Event = {
    eventName: string;
    description: string | null;
    group: string;
    color: string;
    rrule: string | null;
    cancellations: Date[];
    start: Date | null;
    end: Date | null;
    allDay: boolean;
}