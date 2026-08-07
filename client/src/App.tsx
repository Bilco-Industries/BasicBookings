// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import '@mantine/core/styles.css';

import { Text, Box, ActionIcon, Group, useMantineColorScheme } from '@mantine/core';
import Calendar from './Calendar';
import { MoonIcon, SunIcon, UserIcon } from '@phosphor-icons/react';
import { use } from 'react';
import userContext from './userContext';

export default function App() {
  const { toggleColorScheme, colorScheme } = useMantineColorScheme();
  const { prompt } = use(userContext);

  return <>
    <header>
      <Group mx={'1em'} justify={'space-between'} align={'center'}>
        <Text ta={'center'} fz={'h1'} pb={'10px'}>Woodville Events</Text>
        <Group>  
          <ActionIcon variant="default" size={'xl'} onClick={prompt}>
            <UserIcon />
          </ActionIcon>
          <ActionIcon variant="default" onClick={() => toggleColorScheme()} size={'xl'}>
            {colorScheme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </ActionIcon>
        </Group>
      </Group>
    </header>
    <Box mih={'90vh'}>
      <Calendar />
    </Box>
    <footer>
      <Text mx={{ xs: 0, sm: '1em' }} fz={'xs'}>Brought to you by Bilco Industries</Text>
    </footer>
  </>
}