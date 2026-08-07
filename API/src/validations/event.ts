import { z } from "zod";

export const eventSchema = z.object({
    eventName: z.string(),
    description: z.string().nullable(),
    group: z.string(),
    color: z.string(),
    rrule: z.string().nullable(),
    cancellations: z.array(z.date()),
    start: z.coerce.date().nullable(),
    end: z.coerce.date().nullable(),
    allDay: z.boolean(),
});

export type Event = z.infer<typeof eventSchema>;