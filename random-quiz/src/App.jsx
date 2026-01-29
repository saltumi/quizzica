import { useEffect, useState } from 'react'
import './App.css'
import Questionnaires from './Components/Questionnaires';


function App() {

  // define a state
  const [startQuiz, setStartQuiz] = useState(false);
  const [responseData, setResponseData] = useState(null);
  
  // derived variables
  // let data = null;
  // API call

const handleQuiz = async () => {
  try {
    const response = await fetch('https://opentdb.com/api.php?amount=5&category=9&type=multiple');
    const data = await response.json();

    if(data) {
      setResponseData(data);
      setStartQuiz(true);
    } else {
      console.log("no data...")
    }
  } catch (error) {
    console.error("error", error);
  }

};

  function renderStartQuiz() {
       console.log(responseData.results)
       const results = responseData.results;
       
      return <Questionnaires results={results}/>
  }
  
  function renderDefaultView() {
    return(
      <main className='main-page'>
        <h1>Quizzical</h1>
        <p>Some description if needed</p>
        <button onClick={handleQuiz}>Start quiz</button>
      </main>
    )
  }

  return (
    <>
      <section className='container'>
        {/* <section className=''> */}
          <div className='blob-container bottom-blob'></div>
          <div className='blob-container top-blob'></div>
          {startQuiz ? renderStartQuiz() : renderDefaultView()}
        {/* </section> */}
      </section>
      
    </>
  )
}

export default App
