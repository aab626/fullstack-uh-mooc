// Header component
const Header = (props) => {
  return (
    <h1>{props.course}</h1>
  );
};

// Course part component
const Part = (props) => {
  return <p>{props.name} {props.exercises}</p>
}

// Content component
const Content = (props) => {
  return (
    <div>
      {props.courseParts.map(part => <Part name={part.name} exercises={part.exercises} />)}
    </div>
  );
};

// Total exercises component
const Total = (props) => {
  return (
    <p>Number of exercises {props.n}</p>
  );
}

// Main App component
const App = () => {
  const course = 'Fundamentals of React'

  const courseParts = [
    { name: 'Fundamentals of React', exercises: 10},
    { name: 'Using props to pass data', exercises: 7},
    { name: 'State of a component', exercises: 14}
  ];

  return (
    <div>
      <Header course={course} />
      <Content courseParts={courseParts} />
      <Total n={courseParts.reduce((sum, part) => sum + part.exercises, 0)} />
    </div>
  )
}

export default App
