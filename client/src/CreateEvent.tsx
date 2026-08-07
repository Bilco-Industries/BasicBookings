import { Modal, TextInput, Button, Stack, Group } from '@mantine/core';
import { DateTimePicker } from '@mantine/dates';
import { isNotEmpty, useForm } from '@mantine/form';
import dayjs from 'dayjs';

export interface EventData {
  id?: string | number;
  title: string;
  start: Date;
  end: Date;
  color?: string;
  isAllDay?: boolean;
}

export interface EventFormProps {
  opened: boolean;
  onClose: () => void;
  onSave: (data: EventData) => void;
}

export function CreateEvent({
  opened,
  onClose,
  onSave,
  ...others
}: EventFormProps) {
  const form = useForm({
    initialValues: {
      id: "",
      title: '',
      start: new Date(),
      end: new Date(),
      color: 'blue',
    },
    validate: {
      title: isNotEmpty('Event title is required'),
      start: isNotEmpty('Start time is required'),
      end: (value: string | number | Date | dayjs.Dayjs | null | undefined, { start }: { start: Date} ) => {
        if (!value) {
          return 'End time is required';
        }

        if (dayjs(value).isBefore(dayjs(start))) {
          return 'End time must be after start time';
        }

        return null;
      },
    },
  });

  const handleSubmit = (values: EventData) => {
    onSave({
      id: values.id,
      title: values.title,
      start: values.start,
      end: values.end,
      color: values.color,
    });
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title='Create Booking'
      {...others}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput
            label="Event Title"
            placeholder="Enter event title"
            data-autofocus
            {...form.getInputProps('title')}
          />

          <DateTimePicker
            label="Start Time"
            clearable
            {...form.getInputProps('start')}
          />
          <DateTimePicker label="End Time" {...form.getInputProps('end')} clearable />

          <Group justify="flex-end" gap="sm">
            <Button variant="default" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Create
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}