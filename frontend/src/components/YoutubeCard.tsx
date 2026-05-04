import { Box, Image, Text, Group, Avatar, Stack } from '@mantine/core';

interface VideoProps {
  title: string;
  author: string;
  views: string;
  thumbnail: string;
  avatar: string;
}

export function YoutubeCard({ title, author, views, thumbnail, avatar }: VideoProps) {
  return (
    <Stack gap="xs" style={{ cursor: 'pointer' }}>
      <Image
        src={thumbnail}
        radius="xl" // У YouTube сейчас очень сильное скругление
        alt={title}
      />
      <Group align="flex-start" wrap="nowrap">
        <Avatar src={avatar} radius="xl" size="md" />
        <Box>
          <Text fw={600} size="sm" lineClamp={2} lh={1.2} mb={4}>
            {title}
          </Text>
          <Text size="xs" c="dimmed">
            {author}
          </Text>
          <Text size="xs" c="dimmed">
            {views}
          </Text>
        </Box>
      </Group>
    </Stack>
  );
}