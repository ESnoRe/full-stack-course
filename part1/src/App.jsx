const Header = (props) => {
  return (
    <div>
      <p>{props.course}</p>
    </div>
  )
}

const Part = (props) => {
  return (
    <div>
      <p>Name: {props.name}</p>
      <p>Exersises: {props.exercises}</p>
    </div>
  )
}
const Content = (props) => {
  const parts = props.parts
  return (
    <div>
      <Part name={parts[0].name} exercises={parts[0].exercises} />
      <Part name={parts[1].name} exercises={parts[1].exercises} />
      <Part name={parts[2].name} exercises={parts[2].exercises} />
    </div>
  )
}

const Total = (props) => {
  return (
    <div>
      <p>Total: {props.n1 + props.n2 + props.n3}</p>
    </div>
  )
}

const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14
  const parts = [
    {
      'name': part1,
      'exercises': exercises1,
    },
    {
      'name': part2,
      'exercises': exercises2,
    },
    {
      'name': part3,
      'exercises': exercises3,
    },
  ]

  return (
    <div>
      <Header course={course} />
      <Content parts={parts} />
      <Total n1={exercises1} n2={exercises2} n3={exercises3} />
    </div>
  )
}

export default App
