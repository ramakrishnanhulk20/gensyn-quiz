'use client'
import { useState } from 'react'
import Image from 'next/image'

const quizData = [
  {
    question: "What is Gensyn's primary innovation?",
    options: [
      "Decentralized AI training",
      "Centralized AI models",
      "Cloud computing",
      "Data storage"
    ],
    correct: 0
  },
  {
    question: "What framework does Gensyn use for collaborative RL?",
    options: [
      "TensorFlow",
      "RL-Swarm",
      "PyTorch",
      "Keras"
    ],
    correct: 1
  },
  {
    question: "How many models have been trained on RL-Swarm?",
    options: [
      "10,000",
      "50,000",
      "100,000+",
      "1 million"
    ],
    correct: 2
  },
  {
    question: "What does RL stand for in RL-Swarm?",
    options: [
      "Real Learning",
      "Reinforcement Learning",
      "Remote Learning",
      "Rapid Learning"
    ],
    correct: 1
  },
  {
    question: "What is Gensyn's testnet backend called?",
    options: [
      "GenSwarm",
      "GenRL",
      "GenAI",
      "GenNet"
    ],
    correct: 1
  },
  {
    question: "What problem does Gensyn solve?",
    options: [
      "Expensive centralized AI training",
      "Slow internet speeds",
      "Data privacy",
      "Cloud storage costs"
    ],
    correct: 0
  },
  {
    question: "Gensyn enables what type of AI network?",
    options: [
      "Centralized",
      "Hybrid",
      "Decentralized",
      "Private"
    ],
    correct: 2
  },
  {
    question: "What role can community members earn in the Pioneer Program?",
    options: [
      "Developer, Admin, Moderator",
      "Rover, Navigator, Pioneer",
      "Builder, Creator, Leader",
      "Member, Elite, Champion"
    ],
    correct: 1
  },
  {
    question: "What makes Gensyn different from traditional AI training?",
    options: [
      "Uses GPUs",
      "Distributed across network participants",
      "Runs in the cloud",
      "Requires special hardware"
    ],
    correct: 1
  },
  {
    question: "What is GSwarm?",
    options: [
      "A gaming platform",
      "Network analytics for Gensyn",
      "A social media app",
      "A trading platform"
    ],
    correct: 1
  },
  // DIFFICULT QUESTIONS
  {
    question: "What consensus mechanism does Gensyn's protocol use for verifying compute?",
    options: [
      "Proof of Stake",
      "Proof of Work",
      "Graph-based Proof of Learning with probabilistic verification",
      "Delegated Proof of Stake"
    ],
    correct: 2
  },
  {
    question: "Which cryptographic technique does Gensyn use to verify ML training without revealing model weights?",
    options: [
      "Homomorphic Encryption",
      "Zero-Knowledge Proofs",
      "Multi-Party Computation with gradient commitments",
      "Secure Enclaves"
    ],
    correct: 2
  }
]

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [answers, setAnswers] = useState([])

  const handleAnswer = (index) => {
    setSelectedAnswer(index)
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = index
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (selectedAnswer === quizData[currentQuestion].correct) {
      setScore(score + 1)
    }

    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(answers[currentQuestion + 1] ?? null)
    } else {
      setShowResult(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedAnswer(answers[currentQuestion - 1] ?? null)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
    setAnswers([])
  }

  if (showResult) {
    const percentage = ((score / quizData.length) * 100).toFixed(0)
    let message = ''
    if (percentage >= 90) message = '🔥 Gensyn OG! You know your stuff!'
    else if (percentage >= 70) message = '⭐ Solid knowledge! Keep learning!'
    else if (percentage >= 50) message = '📚 Good start! Study more about Gensyn!'
    else message = '💪 Keep exploring Gensyn to level up!'

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img src="/gensyn-logo.png" alt="Gensyn" className="h-16 w-16" />
          </div>

          <h1 className="text-4xl font-bold text-center mb-6 text-purple-900">
            Quiz Complete! 🎉
          </h1>
          <div className="text-center mb-8">
            <div className="text-6xl font-bold text-purple-600 mb-4">
              {score}/{quizData.length}
            </div>
            <div className="text-2xl text-gray-700 mb-2">{percentage}%</div>
            <div className="text-xl text-gray-600">{message}</div>
          </div>
          <button
            onClick={restartQuiz}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-6 rounded-xl transition duration-300 text-lg"
          >
            Try Again
          </button>
          <div className="mt-6 text-center text-sm text-gray-500">
            Share your score on X and tag @gensynai ! 🚀
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-gray-600 mb-2">Made with ❤️ by Ram</p>
            <a
              href="https://x.com/ram_krish2000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-700 font-medium transition duration-300"
            >
              @ram_krish2000
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src="/gensyn-logo.png" alt="Gensyn" className="h-16 w-16" />
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-purple-600">
              Question {currentQuestion + 1}/{quizData.length}
            </span>
            <span className="text-sm font-semibold text-gray-600">
              Score: {score}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / quizData.length) * 100}%` }}
            />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {quizData[currentQuestion].question}
        </h2>

        {/* Difficulty indicator for last 2 questions */}
        {currentQuestion >= 10 && (
          <div className="mb-4">
            <span className="inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full">
              🔥 Difficult Question
            </span>
          </div>
        )}

        <div className="space-y-3 mb-8">
          {quizData[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className={`w-full text-left p-4 rounded-xl border-2 transition duration-300 ${
                selectedAnswer === index
                  ? 'border-purple-600 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
              }`}
            >
              <span className="font-medium">{option}</span>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          {currentQuestion > 0 && (
            <button
              onClick={handlePrevious}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-xl transition duration-300"
            >
              Previous
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className={`flex-1 font-bold py-3 px-6 rounded-xl transition duration-300 ${
              selectedAnswer === null
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            {currentQuestion === quizData.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm mb-1">Made with ❤️ by Ram</p>
          <a
            href="https://x.com/ram_krish2000"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 hover:text-purple-700 text-sm font-medium transition duration-300"
          >
            @ram_krish2000
          </a>
        </div>
      </div>
    </div>
  )
}
