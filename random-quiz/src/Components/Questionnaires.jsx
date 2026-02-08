import { decode } from 'he'
import { useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';

function Questionnaires(props) {

    //state
    const [selectedAnswers, setselectedAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    // derived properties
    const results = props.results
    let score = 0
    
    // event listener
    function handleDataChange(index, e){
        // e.preventDefault();
        const selectedValue = e.target.value
        
        if (selectedValue) {
            setselectedAnswers(prev => prev[index] === selectedValue ?
                prev : 
                {...prev, [index]: selectedValue}
            )
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault()

        setSubmitted(true)    
    }

    const handlePlayAgain = () => {
        setselectedAnswers={}
        setSubmitted = false
        score = 0
        results = []
       //TODO: navigate to home
       return <App />
    }

    const questionElement = results.map((item, index) => {

        // const incorrectAndCorrectOptions = incorrectAnswers.toSpliced(randomNum, 0, correctAnswers)
        const incorrectAnswers = item.incorrect_answers
        const correctAnswers   = item.correct_answer
        
        const incorrectAndCorrectOptions = useMemo(() => {

            const randomNum = Math.floor(Math.random() * incorrectAnswers.length + 1)

            return incorrectAnswers.toSpliced(randomNum, 0, correctAnswers)

        },[item])
       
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
                            // const isSelected = selectedAnswers.includes(option)
                            const isCorrectAnswer = option.includes(correctAnswers)
                            // what makes a wrong answer
                            // 1. when current selected and is not correct 
                            //  -> isSelectedOption the selectedAnswers value at index the same as the option
                            //  -> isSelectedOption and is not the correct answer
                            const isSelectedOption = selectedAnswers[index] === option
                            const isWrongAnswer = isSelectedOption && !isCorrectAnswer

                            // 1. unselected options and not correct
                            const unselectedWrong = !isSelectedOption && !isCorrectAnswer
                            if (isSelectedOption && isCorrectAnswer ) {
                                score++
                            }

                           displayColor =  clsx({'correct': isCorrectAnswer, 'wrong': isWrongAnswer, 'other-anwers':unselectedWrong })
                            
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
        ${submitted ? 
            <div >
                <label className='play-again'>${`You scored ${score}/${results.length} correct answers`}</label> 
                <button onClick={handlePlayAgain}>Play again</button>
            </div>
                    :
            <button onClick={handleSubmit}>Check answers</button>
        }
    </form>
    )
}

export default Questionnaires