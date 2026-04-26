import { useState } from 'react'

const Stats = ({text, value}) => {
  
  return (
    <tr>
      <td>{text} {value}</td>
    </tr>
  )
}

const Button = ({onClick, text}) => {
  return (
    <button onClick={onClick}>{text}</button>
  )
  
}

function App() {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  
  const all = good + neutral + bad
  const average = (good - bad) / all || 0
  const positive = (good / all) * 100 || 0
 

  const handleGood = () => {
    setGood(prev => prev + 1)
  }

  const handleNeutral = () => {
    setNeutral(prev => prev + 1)
  }

  const handleBad = () => {
    setBad(prev => prev + 1)
  }

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={handleGood} text={'good'}/>
      <Button onClick={handleNeutral} text={'neutral'} />
      <Button onClick={handleBad} text={'bad'} />
      <h1>Statistics</h1>
      {all === 0 ? (
        <p>No feedback given</p>
      ) : (
        <table>
          <tbody>
            <Stats value={good} text={'good'} />
            <Stats value={neutral} text={'neutral'} />
            <Stats value={bad} text={'bad'} />
            <Stats value={all} text={'all'} />
            <Stats value={average} text={'average'} />
            <Stats value={`${positive} %`} text={'positive'} />
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App
