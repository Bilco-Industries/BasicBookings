
import { use, useEffect, useState } from 'react';
import { Schedule, type ScheduleEventData } from '@mantine/schedule';
import type { DateStringValue } from '@mantine/dates';
import { Box } from '@mantine/core';
import type { Event } from './types';
import { EventModal } from './EventForm';
import userContext from './userContext';

const Calendar = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEventData, setSelectedEventData] = useState<Event | null>(null);
  const { group } = use(userContext);

  useEffect(() => {
    let cancel = false;
    const load = async () => {
      const response = await fetch(`/events?date=${new Date().toISOString()}`);
      const data = await response.json();

      if (cancel) return;
      setEvents(data);
    }
    load()
    return () => {
      cancel = false;
    }
  }, [])

  const onDayClick = (date: DateStringValue) => {
    if (group) {
      setSelectedEventData({})
    }
  };

  const onEventClick = (event: ScheduleEventData) => {
    setSelectedEventData(event);
  };

  return (
    <Box>
        <Schedule
          mx={{ xs: 0, sm: '1em' }}
          layout="responsive"
          defaultView='month'
          events={events}
          withDragSlotSelect
          onDayClick={onDayClick}
          // onSlotDragEnd={handleSlotDragEnd}
          onEventClick={onEventClick}
        />
        <EventModal 
          event={selectedEventData} 
          onClose={() => setSelectedEventData(null)} opened={!!selectedEventData}
        />
    </Box>
  );
}

export default Calendar;
