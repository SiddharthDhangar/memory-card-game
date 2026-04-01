import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const getNums = () => {
  const list = [];
  for (let i = 1; i <= 8; i++) {
    list.push(i);
    list.push(i);
  }
  return list;
};

const App = () => {
  const [stage, setStage] = useState("init");
  const [nums, setNums] = useState(getNums());
  const [time, setTime] = useState(60);
  const [isTimerStarted, setIsTimerStarted] = useState(false);
  const [opened, setOpened] = useState([]);
  const [matchNumber, setMatchNumber] = useState([]);
  const [result, setResult] = useState("");

  const handleClick = (num, idx) => {
    if (opened.includes(idx)) return;
    if (opened.length > 1) return;
    //First click -> start timer
    if (!isTimerStarted) {
      setIsTimerStarted(true);
    }
    setOpened((prev) => [...prev, idx]);
  };

  const randomNumGenerate = () => {
    const copyNums = [...nums];
    return copyNums.sort(() => Math.random() - 0.5);
  };

  const handleStart = () => {
    setStage("start");
    setNums(randomNumGenerate());
    setTime(60);
    setMatchNumber([]);
    setOpened([]);
    setIsTimerStarted(false);
    setResult("");
  };

  useEffect(() => {
    if (opened.length > 1) {
      setTimeout(() => {
        const id1 = opened[0];
        const id2 = opened[1];
        if (id1 !== id2 && nums[id1] === nums[id2]) {
          //if equal than remove the cards
          setMatchNumber((prev) => [...prev, nums[id1]]);
        }
        setOpened([]); // this will work for both case
      }, 1000);
    }
  }, [opened]);

  useEffect(() => {
    if (stage !== "start" || !isTimerStarted) return;

    if (time <= 0) {
      setStage("win");
      setResult("loose");
      return;
    }

    if (matchNumber.length === 8) return;

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [stage, time, isTimerStarted, matchNumber]);

  useEffect(() => {
    if (matchNumber.length === 8) {
      setStage("win");
      setResult("win");
    }
  }, [matchNumber]);

  const getClassName = (num, index) => {
    if (matchNumber.includes(num)) {
      return "opacity-0 scale-0 pointer-events-none transition-all duration-300";
    } else if (opened.includes(index)) {
      return "rotate-y-180";
    } else {
      return "rotate-y-0";
    }
  };

  return (
    <div className="flex flex-col w-full  justify-center items-center gap-4 mt-12">
      <h1 className="text-3xl font-semibold">Memory Game</h1>
      {stage === "init" && (
        <button
          onClick={handleStart}
          className="bg-blue-600 text-white outline-none border-none px-4 py-2 rounded-sm shadow active:bg-blue-400 cursor-pointer"
        >
          Play Game
        </button>
      )}
      {stage === "start" && (
        <div className="flex flex-col">
          <h3 className="flex text-3xl">Time Left : {time}</h3>
          <div className="grid grid-cols-4 gap-4 mt-4">
            {nums.map((num, idx) => {
              return (
                <div
                  key={idx}
                  onClick={() => handleClick(num, idx)}
                  className="w-18 h-18 perspective cursor-pointer"
                >
                  <div
                    className={`relative w-full h-full flex items-center justify-center font-bold text-xl text-black/80 transition-all duration-500 transform-style ${getClassName(num, idx)}`}
                  >
                    {/* FRONT (?) */}
                    <div className="absolute w-full h-full bg-yellow-200 flex items-center justify-center backface-hidden shadow-lg rounded">
                      ?
                    </div>

                    {/* BACK (number) */}
                    <div className="absolute w-full h-full bg-yellow-400 flex items-center justify-center rotate-y-180 backface-hidden shadow-2xl rounded">
                      {num}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {stage === "win" && (
        <div className="flex flex-col gap-3">
          {result === "win" ? (
            <h1 className="text-3xl font-semibold text-green-600">
              🎉 You Won!
            </h1>
          ) : (
            <h1 className="text-3xl font-semibold text-red-600">
              ⏰ Time's Up! You Lost
            </h1>
          )}
          <button
            onClick={handleStart}
            className="bg-blue-600 text-white outline-none border-none px-4 py-2 rounded-sm shadow active:bg-blue-400 cursor-pointer"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
