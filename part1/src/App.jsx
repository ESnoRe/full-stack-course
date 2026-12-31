import { useState } from 'react'

const Button = ({handleClick, text}) => {
  return (
    <button onClick={handleClick}>
    {text}
    </button>
  )
}

const StadisticsLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td> <td>{value}</td>
    </tr>
  )
}

const Stadistics = ({good, neutral, bad}) => {
  if (good == 0 && neutral == 0 && bad == 0) {
    return (
      <div>
        <h1>Stadistics</h1>
        No feedback was given
      </div>
    )
  }
  return (
    <div>
      <h1>Stadistics</h1>
      <table>
        <StadisticsLine text={'Good'} value={good} />
        <StadisticsLine text={'Neutral'} value={neutral} />
        <StadisticsLine text={'Bad'} value={bad} />
        <StadisticsLine text={'Total'} value={good + neutral + bad} />
        <StadisticsLine text={'Average'} value={(good - bad)/(good + neutral + bad)} />
        <StadisticsLine text={'Positive'} value={good/(good + neutral + bad)*100} />
      </table>
    </div>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGood = () => {
    setGood(good + 1)
  }

  const handleNeutral = () => {
    setNeutral(neutral + 1)
  }

  const handleBad = () => {
    setBad(bad + 1)
  }

  return (
    <div>
      <h1>Give feedback</h1>
      <Button handleClick={handleGood} text={'Good'} />
      <Button handleClick={handleNeutral} text={'Neutral'} />
      <Button handleClick={handleBad} text={'Bad'} />
      <Stadistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App
