const CoursePart = ({ part }) => {
  return (
    <li>
      <div>Name: {part.name}</div>
      <div>Exercises: {part.exercises}</div>
    </li>
  )
}

const Header = ({ title }) => {
  return (
    <h1>{title}</h1>
  )
}

const Content = ({ parts }) => {
  return (
    <ul>
      {parts.map(part =>
        <CoursePart key={part.id} part={part} />
      )}
    </ul>
  )
}

const Course = ({ course }) => {
  const total = course.parts.reduce((s, p) => s + p.exercises, 0)

  return (
    <div>
      <Header title={course.name} />
      <Content parts={course.parts} />
      <div>
        <b>Total of exercises: {total}</b>
      </div>
    </div>
  )
}

export default Course
