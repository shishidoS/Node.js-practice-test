import React from 'react'
import { Link } from 'react-router-dom'
export default function HomePage() {
  return (
    <>
    <h1>QuizApp</h1>
        <p>❔さあ、クイズを始めよう❓</p>
          <Link to="/quiz">START!</Link><br></br>
    </>
  )
}

