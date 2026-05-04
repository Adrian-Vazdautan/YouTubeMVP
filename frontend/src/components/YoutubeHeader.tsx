import { Group, TextInput, ActionIcon, Avatar, Box } from '@mantine/core';
import { IconSearch, IconMenu2, IconVideoPlus, IconBell } from '@tabler/icons-react';

export function YoutubeHeader() {
  return (
    <Group justify="space-between" h="100%" px="md">
      <Group>
        <ActionIcon variant="subtle" color="gray">
          <IconMenu2 size="1.5rem" />
        </ActionIcon>
        <Box fw={700} style={{ fontSize: '1.2rem', letterSpacing: '-1px' }}>
          YouTube<sup>MD</sup>
        </Box>
      </Group>

      <Group style={{ flex: 1, maxWidth: 600 }}>
        <TextInput
          placeholder="Введите запрос"
          rightSection={<IconSearch size="1.1rem" stroke={1.5} />}
          radius="xl"
          size="md"
          style={{ width: '100%' }}
        />
      </Group>

      <Group gap="lg">
        <ActionIcon variant="subtle" color="gray" visibleFrom="sm">
          <IconVideoPlus size="1.5rem" />
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" visibleFrom="sm">
          <IconBell size="1.5rem" />
        </ActionIcon>
        <Avatar 
          radius="xl" 
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/avatar-1.png" 
        />
      </Group>
    </Group>
  );
}