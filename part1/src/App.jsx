import { useState } from 'react'

const getRandomNumber = (max) => {
  return Math.floor(Math.random() * max)
}

const Votes = ({value}) => {
  return (
    <div>Has {value} votes.</div>
  )
}

const Button = ({handleClick, text}) => {
  return (
    <button onClick={handleClick}>
      {text}
    </button>
  )
}

const MostVoted = ({anecdotes, voted_anecdotes}) => {
  const max_value = Math.max(...voted_anecdotes)
  const max = voted_anecdotes.indexOf(max_value)

  return (
    <div>
      <p>{anecdotes[max]}</p>
      <p>Has {max_value} votes.</p>
    </div>
  )
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
  const [voted_anecdotes, setVotedAnecdotes] = useState(Array(8).fill(0))
  const [selected, setSelected] = useState(0)


  const handleSelected = () => {
    setSelected(getRandomNumber(8))
  }

  const handleVoted = () => {
    const copy = [...voted_anecdotes]
    copy[selected] += 1
    setVotedAnecdotes(copy)
  }

  return (
    <div>
      <h1>Anecdote of the day</h1>
      {anecdotes[selected]}
      <Votes value={voted_anecdotes[selected]} />
      <Button handleClick={handleVoted} text={'vote'} />
      <Button handleClick={handleSelected} text={'next anecdote'} />
      <h1>Most voted anecdote</h1>
      <MostVoted anecdotes={anecdotes} voted_anecdotes={voted_anecdotes}/>
    </div>
  )
}

export default App
