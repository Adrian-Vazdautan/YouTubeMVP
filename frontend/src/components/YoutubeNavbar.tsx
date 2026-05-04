import { NavLink, Stack } from '@mantine/core';
import { 
  IconHome2, 
  IconVideo, // Вместо IconPlayRect
  IconDeviceTvOld 
} from '@tabler/icons-react';

export function YoutubeNavbar() {
  return (
    <Stack gap={4}>
      <NavLink 
        label="Главная" 
        leftSection={<IconHome2 size="1.2rem" stroke={1.5} />} 
        active 
        variant="light"
        color="gray"
      />
      <NavLink 
        label="Shorts" 
        leftSection={<IconVideo size="1.2rem" stroke={1.5} />} 
      />
      <NavLink 
        label="Подписки" 
        leftSection={<IconDeviceTvOld size="1.2rem" stroke={1.5} />} 
      />
    </Stack>
  );
}