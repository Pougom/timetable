import TimeIndicator from './TimeIndicator'
import Schedule from './timetable/Schedule'

function App() {
  return (
    <div className='flex flex-col md:flex-row h-full'>
      <div className='flex-grow'>
        <Schedule />
      </div>
      <div className='mt-auto md:mt-0 md:flex-grow-0 md:flex-shrink'>
        <TimeIndicator />
      </div>
    </div>
  )
}

export default App
