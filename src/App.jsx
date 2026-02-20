import { useState } from 'react'
import './App.css'

function App() {
  const [currentCard, setCurrentCard] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const flashCards = [
  {
    description: "Who is known as the Mother of Dragons?",
    answer: "Daenerys Targaryen"
  },
  {
    description: "What is the name of Jon Snow’s direwolf?",
    answer: "Ghost"
  },
  {
    description: "What is the capital of the Seven Kingdoms?",
    answer: "King's Landing"
  },
  {
    description: "Who sits on the Iron Throne at the end of the series?",
    answer: "Bran Stark"
  },
  {
    description: "What is the motto of House Stark?",
    answer: "Winter is Coming"
  },
  {
    description: "Who killed the Night King?",
    answer: "Arya Stark"
  },
  {
    description: "What material is especially effective against White Walkers?",
    answer: "Dragonglass"
  },
  {
    description: "Name of the giant wall in the North?",
    answer: "The Wall"
  },
  {
    description: "Who is known as the Kingslayer?",
    answer: "Jaime Lannister"
  },
  {
    description: "What are the names of Daenerys’s dragons (any one)?",
    answer: "Drogon, Rhaegal, or Viserion"
  }
];

console.log(showAnswer)
console.log(currentCard, showAnswer)


  return (
    <>
      <div className='container'>
          <h2>Flash Cards</h2>
          <div className='progress-bar-container'>
            <span className='progress-current-of-total'>{currentCard+1} of {flashCards.length}</span>
            <div  style={{
              width: `${(currentCard+1)/flashCards.length * 100}%`,
            }} className='progress'>
                <span className='progress-percentage'>{(currentCard+1)/flashCards.length * 100}%</span>
                <div>
                  
                </div>
            </div>
          </div>
          <div className="flash-card-container" style={{
              borderColor: `${showAnswer === true ? "#acbeb2" : "#a6a099"}`,
            }}>
              <div className='description-container'>
                <div style={{
              backgroundColor: `${showAnswer === true ? "#acbeb2" : "#a6a099"}`,
            }} className="flash-card-inner-container">
                  <h2 class="flash-card-description">{showAnswer === false ? flashCards[currentCard].description : flashCards[currentCard].answer}</h2>
                </div>
                
              </div>
              <div className='nav-container' style={{
              backgroundColor: `${showAnswer === true ? "#acbeb2" : "#a6a099"}`,
            }}>
                  <button className='left-button' onClick={() => {setCurrentCard(currentCard === 0 ? 0 : currentCard - 1); setShowAnswer(false)}}>Previous</button>
                  <button className='center-button' onClick={() => setShowAnswer(showAnswer === false ? true : false)}>Show Answer</button>
                  <button className='right-button' onClick={() => {setCurrentCard(currentCard === flashCards.length-1 ? flashCards.length-1 : currentCard + 1); setShowAnswer(false)}}>Next</button>
              </div>
            </div>
      </div>
    </>
  )
}

export default App
