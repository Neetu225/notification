import './App.css'
import Flash from './components/flash'
import { FlashProvider } from './context/flash'
import Dashboard from './pages'

function App() {

  return (
    <>
      <FlashProvider>
          <AppWrapper />
        </FlashProvider>
    </>
  )
}

export default App

const AppWrapper = () => {
  return (
    <div className="app-wrapper lg:min-w-[1024px]">
      <Dashboard />
      <Flash />
    </div>
  )
}