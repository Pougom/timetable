import TimeIndicator from './TimeIndicator'
import Schedule from './timetable/Schedule'

function App() {
  return (
    <div className='flex flex-col md:flex-row h-full'>
      <Schedule />
      <div className='mt-auto md:mt-0'>
        <TimeIndicator />
      </div>
    </div>
  )
}

export default App
