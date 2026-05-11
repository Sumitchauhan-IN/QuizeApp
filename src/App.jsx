import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Trophy, ArrowRight, RotateCcw, BrainCircuit } from 'lucide-react';

const questions = [
  {
    question: "What is the virtual DOM in React?",
    options: [
      "A direct copy of the actual DOM used for rendering.",
      "A lightweight copy of the actual DOM kept in memory.",
      "A plugin that speeds up standard DOM operations.",
      "A separate browser window used for testing."
    ],
    answer: 1,
    explanation: "React uses a virtual DOM to optimize updates by comparing it with the actual DOM and only re-rendering the changed parts."
  },
  {
    question: "Which hook is used to manage state in functional components?",
    options: [
      "useEffect",
      "useContext",
      "useState",
      "useReducer"
    ],
    answer: 2,
    explanation: "useState is the primary hook used to declare and manage state variables in functional components."
  },
  {
    question: "How do you pass data from a parent to a child component?",
    options: [
      "Using state",
      "Using props",
      "Using context",
      "Using redux"
    ],
    answer: 1,
    explanation: "Props (short for properties) are used to pass data from parent to child components in React."
  },
  {
    question: "What does the useEffect hook do?",
    options: [
      "Manages local component state.",
      "Handles form submissions.",
      "Performs side effects in function components.",
      "Creates new React elements."
    ],
    answer: 2,
    explanation: "useEffect is used for side effects like data fetching, subscriptions, or manually changing the DOM in React components."
  },
  {
    question: "What is the purpose of a 'key' prop in lists?",
    options: [
      "To style list items individually.",
      "To help React identify which items have changed, been added, or removed.",
      "To create unique URLs for each item.",
      "To encrypt data passed between components."
    ],
    answer: 1,
    explanation: "Keys help React track list elements efficiently during re-renders, preventing unnecessary updates and bugs."
  }
];

function App() {
  const [currentScreen, setCurrentScreen] = useState('start'); // 'start', 'quiz', 'result'
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleStart = () => {
    setCurrentScreen('quiz');
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
  };

  const handleOptionSelect = (index) => {
    if (!isAnswerSubmitted) {
      setSelectedOption(index);
    }
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    setIsAnswerSubmitted(true);
    if (selectedOption === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setCurrentScreen('result');
    }
  };

  const getOptionClass = (index) => {
    if (!isAnswerSubmitted) {
      return selectedOption === index
        ? 'border-indigo-500 bg-indigo-500/20 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
        : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-500 hover:bg-slate-700/50';
    }

    const isCorrect = index === questions[currentQuestion].answer;
    const isSelected = selectedOption === index;

    if (isCorrect) {
      return 'border-emerald-500 bg-emerald-500/20 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
    }
    if (isSelected && !isCorrect) {
      return 'border-rose-500 bg-rose-500/20 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.3)]';
    }
    return 'border-slate-700 bg-slate-800/20 text-slate-500 opacity-50';
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] flex items-center justify-center p-4 font-sans text-slate-100">
      <div className="w-full max-w-2xl relative">
        {/* Decorative elements */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

        <div className="relative backdrop-blur-xl bg-slate-900/60 border border-slate-700/50 shadow-2xl rounded-3xl p-8 sm:p-12 overflow-hidden">
          <AnimatePresence mode="wait">
            
            {/* START SCREEN */}
            {currentScreen === 'start' && (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-center space-y-8"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                  className="mx-auto w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 rotate-3"
                >
                  <BrainCircuit size={48} className="text-white" />
                </motion.div>
                
                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 pb-2">
                    React Mastery Quiz
                  </h1>
                  <p className="text-lg text-slate-400 max-w-md mx-auto">
                    Test your knowledge of React fundamentals, hooks, and best practices.
                  </p>
                </div>

                <button
                  onClick={handleStart}
                  className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
                >
                  <span className="flex items-center gap-2 text-lg">
                    Start Challenge <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </motion.div>
            )}

            {/* QUIZ SCREEN */}
            {currentScreen === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-end text-sm font-medium text-slate-400">
                    <span>Question {currentQuestion + 1} of {questions.length}</span>
                    <span className="text-indigo-400 font-bold">Score: {score}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      initial={{ width: `${(currentQuestion / questions.length) * 100}%` }}
                      animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                {/* Question */}
                <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  {questions[currentQuestion].question}
                </h2>

                {/* Options */}
                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleOptionSelect(index)}
                      disabled={isAnswerSubmitted}
                      className={`w-full text-left px-6 py-4 rounded-xl border-2 transition-all duration-200 ease-in-out flex items-center justify-between group ${getOptionClass(index)}`}
                    >
                      <span className="text-lg font-medium">{option}</span>
                      {isAnswerSubmitted && index === questions[currentQuestion].answer && (
                        <CheckCircle2 className="text-emerald-400 shrink-0" />
                      )}
                      {isAnswerSubmitted && selectedOption === index && index !== questions[currentQuestion].answer && (
                        <XCircle className="text-rose-400 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Feedback & Actions */}
                <AnimatePresence>
                  {isAnswerSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="overflow-hidden"
                    >
                      <div className={`p-4 rounded-xl mb-6 ${
                        selectedOption === questions[currentQuestion].answer 
                          ? 'bg-emerald-500/10 border border-emerald-500/20' 
                          : 'bg-rose-500/10 border border-rose-500/20'
                      }`}>
                        <h4 className={`font-semibold flex items-center gap-2 mb-2 ${
                          selectedOption === questions[currentQuestion].answer ? 'text-emerald-400' : 'text-rose-400'
                        }`}>
                          {selectedOption === questions[currentQuestion].answer ? (
                            <><CheckCircle2 size={20} /> Correct!</>
                          ) : (
                            <><XCircle size={20} /> Incorrect!</>
                          )}
                        </h4>
                        <p className="text-slate-300 text-sm leading-relaxed">
                          {questions[currentQuestion].explanation}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-end pt-4">
                  {!isAnswerSubmitted ? (
                    <button
                      onClick={handleSubmit}
                      disabled={selectedOption === null}
                      className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                        selectedOption !== null
                          ? 'bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-[0_0_15px_rgba(79,70,229,0.4)]'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="px-8 py-3 rounded-xl font-semibold bg-white text-indigo-900 hover:bg-slate-100 transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    >
                      {currentQuestion < questions.length - 1 ? 'Next Question' : 'View Results'} <ArrowRight size={20} />
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* RESULT SCREEN */}
            {currentScreen === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-8 py-8"
              >
                <div className="relative inline-block">
                  <motion.div
                    initial={{ rotate: -180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
                    className="w-32 h-32 bg-gradient-to-tr from-yellow-400 to-amber-600 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(251,191,36,0.3)] mx-auto relative z-10"
                  >
                    <Trophy size={64} className="text-white" />
                  </motion.div>
                  
                  {/* Confetti-like elements could go here */}
                </div>

                <div className="space-y-3">
                  <h2 className="text-4xl font-bold text-white">Quiz Completed!</h2>
                  <p className="text-xl text-slate-400">
                    You scored <span className="font-bold text-indigo-400">{score}</span> out of <span className="font-bold text-white">{questions.length}</span>
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto my-8">
                  <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                    <div className="text-3xl font-bold text-emerald-400 mb-1">{Math.round((score/questions.length)*100)}%</div>
                    <div className="text-sm text-slate-400">Accuracy</div>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
                    <div className="text-3xl font-bold text-indigo-400 mb-1">{questions.length}</div>
                    <div className="text-sm text-slate-400">Total Questions</div>
                  </div>
                </div>

                <button
                  onClick={handleStart}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 font-bold text-white transition-all duration-200 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 hover:border-slate-600"
                >
                  <RotateCcw size={20} /> Play Again
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default App;
