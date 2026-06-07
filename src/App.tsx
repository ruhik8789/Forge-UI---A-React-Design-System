import './App.css'
import { Button } from './components/Button';
import { ThemeProvider, useTheme } from './providers/ThemeProvider'

function App() {
  return (
    <ThemeProvider>
      <Demo />
    </ThemeProvider>
  )
}

function Demo() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main>
      <h1>Forge UI</h1>
      <p>Current theme: {theme}</p>

      <Button onClick={toggleTheme}>Toggle theme</Button>

      <Button variant="secondary">Secondary</Button>

      <Button variant="ghost">Ghost</Button>

      <Button variant="danger" isLoading>
        Delete
      </Button>
    </main>
  );
}


export default App
