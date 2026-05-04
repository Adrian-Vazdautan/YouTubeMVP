import { SimpleGrid, Stack, Group, Badge } from '@mantine/core';
import { YoutubeCard } from './YoutubeCard';
import type { Video } from '../types';

// Пример данных, которые позже полетят из Java/Spring
const MOCK_VIDEOS: Video[] = Array(8).fill(null).map((_, i) => ({
  id: String(i),
  title: "Как я собрал это на React и Mantine",
  author: "Adrian Dev",
  views: "10 тыс. просмотров • 2 часа назад",
  thumbnail: `https://picsum.photos/seed/${i}/600/340`,
  avatar: `https://i.pravatar.cc/150?u=${i}`,
  createdAt: "2026-05-04"
}));

export function YoutubeMain() {
  return (
    <Stack gap="xl">
      <Group gap="xs">
        {["Все", "Миксы", "Музыка", "Live"].map((tag) => (
          <Badge key={tag} variant="light" color="gray" size="lg" radius="md" style={{ textTransform: 'none' }}>
            {tag}
          </Badge>
        ))}
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="xl">
        {MOCK_VIDEOS.map((video) => (
          <YoutubeCard 
            key={video.id}
            title={video.title}
            author={video.author}
            views={video.views}
            thumbnail={video.thumbnail}
            avatar={video.avatar}
          />
        ))}
      </SimpleGrid>
    </Stack>
  );
}