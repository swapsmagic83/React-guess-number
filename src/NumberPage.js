import React, {useState} from "react";
const NumberGame = () =>{
    const getSecret = ()=> Math.floor(Math.random() * 20) + 1
    const [secret,setSecret] = useState(getSecret())
    const [num,setNum] = useState('')
    const [ans,setAns] = useState('')

    const handleSubmit = (e) =>{
        e.preventDefault()
        const n = Number(num)
        if (n < 1 || n > 20){
            setAns('Choose between 1 to 20')
            return
        }
        if (n > secret) {
            setAns('Too high')
        }
        else if(n < secret) {
            setAns('Lower')
        }
        else {
            setAns('Yay correct')
        }
        setNum('')
    }

    const replayGame = () =>{
        setSecret(getSecret())
        setNum('')
        setAns('')
    }

    return (
        <div>
            <h2>Guess Number between 1 to 20</h2>
            <form onSubmit={handleSubmit}>
                <label> 
                    Number: 
                    <input 
                    type="number"
                    name="num"
                    value={num}
                    onChange={(e)=>setNum(e.target.value)}
                    />
                </label>
            </form>
            <h1> Your guess: {ans}</h1>
            <button onClick={replayGame}>Play Again</button>
        </div>
    )
}
export default NumberGame;