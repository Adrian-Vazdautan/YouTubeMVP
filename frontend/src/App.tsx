import { MantineProvider, AppShell } from "@mantine/core";
import '@mantine/core/styles.css';
// Теперь это должно работать, так как файл внутри /components/
import { YoutubeMain } from "./components/YoutubeMain"; 
import { YoutubeNavbar } from "./components/YoutubeNavbar";
import { YoutubeHeader } from "./components/YoutubeHeader";

export default function App() {
  return (
    <MantineProvider defaultColorScheme="light">
      <AppShell
        header={{ height: 56 }}
        navbar={{ width: 240, breakpoint: "sm" }}
        padding="md"
      >
        <AppShell.Header px="md" style={{ border: 'none' }}>
            <YoutubeHeader />
        </AppShell.Header>

        <AppShell.Navbar p="xs" style={{ border: 'none' }}>
            <YoutubeNavbar />
        </AppShell.Navbar>

        <AppShell.Main bg="#ffffff">
          <YoutubeMain />
        </AppShell.Main>
      </AppShell>
    </MantineProvider>
  );
}