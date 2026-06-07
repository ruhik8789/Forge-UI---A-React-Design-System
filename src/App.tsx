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
    <main className="app-shell">
      <section className="demo-card">
        <h1 className="demo-title">Forge UI</h1>
        <p className="demo-description">
          A React design system built with tokens, themes, reusable components, and accessible interaction patterns.
        </p>

        <p className="demo-meta">Current theme: {theme}</p>

        <div className="demo-actions">
          <Button onClick={toggleTheme}>Toggle theme</Button>

          <Button variant="secondary">Secondary</Button>

          <Button variant="ghost">Ghost</Button>

          <Button variant="danger">Delete</Button>
        </div>
      </section>
    </main>
  );
}


export default App
