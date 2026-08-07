import { Modal, TextInput, Button, Stack, Group } from '@mantine/core';
import { DateTimePicker } from '@mantine/dates';
import { useForm } from '@mantine/form';
import userContext from './userContext';
import { use } from 'react';

type EventModalProps = {
  event: Event;
  opened: boolean;
  onClose: () => void;
}

export const EventModal = ({
  event,
  opened,
  onClose,
}: EventModalProps) => {

  const { group } = use(userContext);
  const form = useForm<Event>({
    initialValues: event,
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={group ? 'Edit Event' : 'Create Event'}
    >
      <form aria-readonly={!!group}>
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
            {/* {form.values.id && onDelete && (
              <Button color="red" onClick={handleDelete} mie="auto">
                Delete
              </Button>
            )} */}

            <Button variant="default" onClick={onClose}>
              Cancel
            </Button>
            {/* <Button type="submit">
              {form.values.id ? 'Update' : 'Create'}
            </Button> */}
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}