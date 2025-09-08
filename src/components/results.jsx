import React from 'react'

export const Results = ({userAnswers ,questionBank,restartQuiz}) => {
    function getScore(){
        let finalScore=0;
        userAnswers.forEach((answer,index)=>{ //user le deko anser ra tesko index linxa
            if(answer===questionBank[index].answer){//suer le deko answer questionBank ko answer sangxa compare gareko
                finalScore++;//anser milxa vae finalScore increment garne
            }
        })
        return finalScore;
    }

    const score=getScore();

  
  return (
    <div>
        <h2>Quiz completed</h2>
        <p>Your score:{score}/{questionBank.length}</p>
        <button className="restart-button" onClick={restartQuiz}>Restart Quiz</button>
    </div>
  )
}
export default Results