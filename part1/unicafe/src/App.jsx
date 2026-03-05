import { useState } from 'react';

// Custom button component
const Button = (props) => <button onClick={props.handleClick}>{props.text}</button>;

// Statistics line component
const StatisticsLine = (props) => <p>{props.text}: {props.value}</p>;

// Main statistics component
const Statistics = (props) => {
  const total = props.good + props.neutral + props.bad;
  const average = total === 0 ? 0 : (props.good - props.bad) / total;
  const positive = total === 0 ? 0 : (props.good / total) * 100;

  if (total === 0) { 
    return (
      <div>
        <h2>Statistics</h2>
        <p>Please give feedback first to see statistics!</p>
      </div>
    );
  }
  
  return (
    <div>
      <h2>Statistics</h2>
      <div>
        <StatisticsLine text="good" value={props.good} />
        <StatisticsLine text="neutral" value={props.neutral} />
        <StatisticsLine text="bad" value={props.bad} />
        <StatisticsLine text="all" value={total} />
        <StatisticsLine text="average" value={average} />
        <StatisticsLine text="positive" value={positive} />
      </div>
    </div>
  );
};

// Main app component
const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  // not independent states => should not be states but calculated variables instead
  

  return (
    <div>
      <h1>Feedback!</h1>
      <Button handleClick={() => setGood(good + 1)} text="good" />
      <Button handleClick={() => setNeutral(neutral + 1)} text="neutral" />
      <Button handleClick={() => setBad(bad + 1)} text="bad" />
      
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  );
};

export default App;