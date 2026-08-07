import dayjs from "dayjs";
import { prisma } from "../../prisma";
import { Event } from "../validations/event";

export const getEvents = async (date: Date) => {
    const monthStart = dayjs(date).startOf('month').toISOString();
    const monthEnd = dayjs(date).startOf('month').toISOString();

    const events = await prisma.event.findMany({
        select: {
            description: true,
            title: true, 
            rrule: true,
            recurrenceCancellations: true,
            allDay: true,
            group: {
                select: {
                    defaultColor: true,
                    name: true
                }
            },
            start: true,
            end: true,
        },
        where: {
            OR: [{
                start: { gte: monthStart, lte: monthEnd }
            }, {
                rrule: { not: null }
            }]
        }
    });

    const flattenedEvents: Event[] = events.map(({ group, recurrenceCancellations, ...event }) => ({
        eventName: event.title,
        group: group.name,
        color: group.defaultColor,
        rrule: event.rrule,
        cancellations: (recurrenceCancellations ?? []).map(({ date }) => date),
        start: event.start,
        end: event.end,
        allDay: event.allDay,
        description: event.description,
    }));

    return flattenedEvents;
};