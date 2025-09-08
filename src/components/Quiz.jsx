import React, { useState } from 'react'
import Results from './results';

const Quiz = () => {
    const questionBank = [
        {
            question: "What is the capital of France?",
            options: ["Berlin", "London", "Paris", "Rome"],
            answer: "Paris"

        },
        {
            question: "What does JSX stand for?",
            options: [
                "JavaScript XML",
                "Java Syntax eXtension",
                "Just a Simple eXample",
                "None of the above",
            ],
            answer: "JavaScript XML",
        },
        {
            question:"What is the Greatest Club Of All Time?",
            options:[
                "Barcelona",
                "Liverpool",
                "Real Madrid",
                "Baryen Munich",
            ],
            answer:"Real Madrid"
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: [
              "Earth",
              "Mars",
              "Jupiter",
              "Venus",
            ],
            answer: "Mars",
          },
          {
            question: "Who wrote the play 'Romeo and Juliet'?",
            options: [
              "William Shakespeare",
              "Leo Tolstoy",
              "Charles Dickens",
              "Mark Twain",
            ],
            answer: "William Shakespeare",
          },
        
          {
            question: "Which country hosted the 2018 FIFA World Cup?",
            options: [
              "Brazil",
              "Germany",
              "Russia",
              "South Africa",
            ],
            answer: "Russia",
          },
        
          {
            question: "What is the largest mammal in the world?",
            options: [
              "African Elephant",
              "Blue Whale",
              "Giraffe",
              "Great White Shark",
            ],
            answer: "Blue Whale",
          },
          {
            question: "In which continent is the Sahara Desert located?",
            options: [
              "Asia",
              "Africa",
              "Australia",
              "North America",
            ],
            answer: "Africa",
          },
         
          
    ];
    // const initialAnswers = [null, null,null];
       //mathi ko "initialAnswers"ma hamele afai null hale rakhna par thio arko question add garnu paryo ki
   
    const initialAnswers = Array(questionBank.length).fill(null);//yesma chai manually null add garnu pardaina question ko size anusar automatically adjust hunxa
  


    const [userAnswers, setUserAnswers] = useState(initialAnswers);
    const [currentQuestion, setCurrentQuestion] = useState(0);

    const[isQuizFinish,setIsQuizFinish]=useState(false);

    const selectedAnswer = userAnswers[currentQuestion];// kunai ans select gare xaina vae null hunxa natra selected option store hunxa yesma
    
    function handleSelectOption(option) {
        const newUserAnswers = [...userAnswers];
        newUserAnswers[currentQuestion] = option;
        // setUserAnswers[currentQuestion] = option;
        setUserAnswers(newUserAnswers);

    }
    function goToNext() {
        if(currentQuestion===questionBank.length-1){
            setIsQuizFinish(true)// last question ho vae "isQuizFinish" lai true garne
        }
        else{
            setCurrentQuestion(currentQuestion + 1);//last question hoina vae number increase garne
        }
    }
    function goToPrev() {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    }
    function restartQuiz(){
        setUserAnswers(initialAnswers);
        setIsQuizFinish(false);
        
        setCurrentQuestion(0);
    } 

    if(isQuizFinish){
        return(
            <Results userAnswers={userAnswers} questionBank={questionBank} restartQuiz={restartQuiz}/>//result.jsx ma props pass gareko

        )
           
        
    }
 
    return (
        <div>
            <h2>Question {currentQuestion+1}</h2>
            <p className='question'> {questionBank[currentQuestion].question}</p>

            {questionBank[currentQuestion].options.map((option) => (
                <button className={"option" +(selectedAnswer===option?" selected":"")} onClick={() => handleSelectOption(option)}>
                        {/* "selected" to agadi space chaixa natra CSS chaldaina "selected"=yo wrong " selected"=yo right */}
                    {option}
                </button>
            ))}

            <div className="nav-buttons">
                <button onClick={goToPrev} disabled={currentQuestion === 0}>Previous</button>   {/* first ques ma xa vae yo button disable hunxa */}

                <button onClick={goToNext} disabled={selectedAnswer===null }>
                    {currentQuestion===questionBank.length-1? "Finish Quiz":"Next"}
                    {/* last ques pugyo ki "finish quiz" button aauxa */}
                    
                </button>
            </div>
        </div>
    )
}

export default Quiz