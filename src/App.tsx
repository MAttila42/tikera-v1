import MovieList from '@/components/MovieList'
import Nav from '@/components/Nav'
import { ThemeProvider } from '@/components/theme-provider'
import { DayContext } from '@/contexts/DayContext'
import { useMemo, useState } from 'react'

function App() {
  const today = new Date()
  const [day, setDay] = useState(today.toLocaleString('en-US', {
    weekday: 'long',
  }))
  const contextValue = useMemo(() => ({
    day,
    setDay,
  }), [day, setDay])

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <DayContext value={contextValue}>
        <div className="flex flex-col items-center gap-6 p-2">
          <Nav />
          <main className="max-w-5xl flex flex-col justify-center gap-4 p-4 sm:(flex-row flex-wrap)">
            <MovieList />
          </main>
        </div>
      </DayContext>
    </ThemeProvider>
  )
}

export default App
