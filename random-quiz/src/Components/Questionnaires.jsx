import { decode } from 'he'
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

function Questionnaires(props) {

    //state
    const [selectedAnswers, setselectedAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    // derived properties
    const results = props.results
    const hasRun = useRef(false)
    let displayColor = ``
    

    // event listener
    function handleDataChange(questionIndex, e) {
        // e.preventDefault();
        const selectedRadio =  e.target.value
        if (selectedRadio) {
        setselectedAnswers(previousAnswer => ({...previousAnswer, [questionIndex]: selectedRadio}))
        
        }
    };

// Functions
    function getRandomNumber(num) {
        if (!hasRun.current) {
            hasRun.current = true
            return Math.floor(Math.random() * num.length + 1)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        setSubmitted(true)
        
        // check selectedAnswers key value is included in the array 
        // const getCorrectAnswers= Object.entries(selectedAnswers).some(([index, value]) =>{
        //     return correctAnswers[index] === value;
            // correctAnswer = clsx(unselected, {correct, isCorrectAnswer, wrong:!isCorrectAnswer})
        // })
    }

    const questionElement = results.map((item, index) => {

        const incorrectAnswers = item.incorrect_answers
        const correctAnswers   = item.correct_answer
        const incorrectAndCorrectOptions = incorrectAnswers.toSpliced(getRandomNumber(item.incorrect_answers), 0, item.correct_answer)

        return(
            <>
                <h4 key={index}>{decode(item.question)}</h4>
                <div className="answers">
                    {incorrectAndCorrectOptions.map((option, optionIndex) => {

                        //if (submitted) {

                            // if selected and not right answer => red
                            // if selected and correct answer => green (set correct answers to green)
                            // if not selected and not correct answer => unselected

                            // const selectedAndCorrect = selectedAnswers[optionIndex].includes(correctAnswers)
                            // const selectedAndWrong = selectedAnswers[optionIndex] !== option;
                            // const notSelectedOption = option !== selectedAnswers[optionIndex];
                            // console.log(correctAnswers)
                            // displayColor= clsx({'unselected': notSelectedOption , 'correct': selectedAndCorrect, 'wrong':selectedAndWrong});
                        //}

                       return(
                            <label key={optionIndex} className='radio '>
                                <input 
                                    key={option}
                                    type='radio'
                                    name={item.question}
                                    value={option}
                                    required
                                    onChange={(e) => handleDataChange(index, e)}
                                />
                            <span className={`select-answers`}>{decode(option)}</span>
                            </label>
                        ) 
                    })}
                </div>
                <div className="border-line"></div>
            </>
        )
    })

   
    return(
    <form className='quiz-page'>
        <>
         {questionElement}
        </>
     <button onClick={handleSubmit}>Check answers</button>
    
    </form>
    )
}

export default Questionnaires