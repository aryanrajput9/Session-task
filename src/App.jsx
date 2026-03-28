
import SessionForm from './Component/SessionForm'
import SessionList from './Component/SessionList'
import SessionCard from './Component/SessionCard'
import { MyContextProvider } from './context/Context'
import { useState } from 'react'
import CompleteTaskPage from './Component/CompleteTaskPage'



function App() {
  let [toggle, setToggle] = useState(false)
  let [completeToggle, setCompleteToggle] = useState(false)

  return (
    <div>
      <MyContextProvider>


        {completeToggle === false ? <SessionList setCompleteToggle={setCompleteToggle} ></SessionList> : <CompleteTaskPage setCompleteToggle={setCompleteToggle}></CompleteTaskPage>}

        {toggle === false ? <SessionList setToggle={setToggle} ></SessionList> : <SessionForm setToggle={setToggle}></SessionForm>}
      </MyContextProvider>

    </div>
  )
}

export default App
