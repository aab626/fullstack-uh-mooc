import { useState } from 'react'

// Most voted anecdote component
const MostVotedAnecdote = (props) => {
  const { anecdotes, votes } = props;
  
  // Find index of anecdote with most votes
  const i = votes.indexOf(Math.max(...votes));
  return (
    <div>
      <h2>Anecdote with most votes...</h2>
      <p>{anecdotes[i]}</p>
    </div>
  );
}

// Main app component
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
  ];

  

  // State for current index of anecdotes
  const [selected, setSelected] = useState(0);
  
  // State for vote count structure
  const votes = Array(anecdotes.length).fill(0);
  const [voteCount, setVoteCount] = useState(votes);

  // Callback to handle next anecdote button clicks
  // Selects a random anecdote
  const handleNextButtonClick = () => {
    const i = Math.floor(Math.random() * anecdotes.length);
    setSelected(i);
  }

  // Callback to handle upvote button clicks
  const handleUpvoteButtonClick = () => {
    const newVotes = [...voteCount];
    newVotes[selected] += 1;
    setVoteCount(newVotes);
  };

  return (
    <div>
      <h1>Anecdote of the day...</h1>
      <p>{anecdotes[selected]}</p>
      <p>Votes: {voteCount[selected]}</p>
      <button onClick={handleNextButtonClick}>Next anecdote...</button>
      <button onClick={handleUpvoteButtonClick}>Like!</button>
      <MostVotedAnecdote anecdotes={anecdotes} votes={voteCount} />
    </div>
  );
};

export default App;
