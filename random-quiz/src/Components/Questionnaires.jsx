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
    function handleDataChange(index, e) {
        // e.preventDefault();
        const selectedValue = e.target.value;
        // find a way to prevent re-render
        if (selectedValue) {
            setselectedAnswers(prev => prev[index] === selectedValue ?
                prev : 
                {...prev, [index]: selectedValue}
            )
        }
    };

// Functions
    function getRandomNumber(length) {
        if (hasRun.current) {
            hasRun.current  = true
            return Math.floor(Math.random() * length)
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
        const randomNum = getRandomNumber(incorrectAnswers.length)
        const incorrectAndCorrectOptions = incorrectAnswers.toSpliced(randomNum, 0, correctAnswers)
        console.log(randomNum)

        return(
            <>
                <h4 key={index}>{decode(item.question)}</h4>
                <div className="answers">
                    {incorrectAndCorrectOptions.map((option, optionIndex) => {
                        let displayColor = ''

                        if (submitted) {

                            // if selected and not right answer => red
                            // all correct answer => green (set correct answers to green)
                            // if not selected and not correct answer => unselected
                            const isCorrectAnswer = option.includes(correctAnswers)
                            //ToDO: find the wrong answer

                           displayColor =  clsx({'correct': isCorrectAnswer})
                            
                        }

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
                            <span className={`select-answers ${displayColor}`}>{decode(option)}</span>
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