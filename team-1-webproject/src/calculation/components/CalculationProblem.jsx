import { useState, useCallback } from "react";

import { generateProblems } from "../utils/generateProblems";
import ProblemRow from "./ProblemRow";
import Score from "./Score";
import '../css/calculation.css';

function CalculationProblem(props) {
  const [problems, setProblems] = useState(() => generateProblems());
  const [answers, setAnswers] = useState(() => Array(15).fill(""));
  const [isGraded, setisGraded] = useState(false);

  const handleChange = useCallback((index, answer) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = answer;
      return next;
    });
  }, []);

  const handleGrade = () => {
    if (!isGraded) setisGraded(true);
  };

  const handleReset = () => {
    setProblems(generateProblems());
    setAnswers(Array(15).fill(""));
    setisGraded(false);
  };

  return (
    <div className="wrap">

      <div className="header">
        <span className="header-label">인지훈련 워크북 · 학습지</span>
        <span className="header-label">만든이 : 첨단 IT학부(핀테크전공) / 20223764 이재웅</span>
      </div>


      <div className="instruction">
        <p>빈칸에 들어갈 알맞은 숫자를 적으세요 !</p>
      </div>


      <div className="problem-list">
        {problems.map((problem, i) => (
          <ProblemRow
            problem={problem}
            index={i}
            userAnswer={answers[i]}
            onChange={handleChange}
            isGraded={isGraded}
          />
        ))}
      </div>


      {isGraded && <Score problems={problems} answers={answers} />}


      <div className="btn-row">
        <button
          onClick={handleGrade}
          disabled={isGraded}
          className="btn-grade"
        >
          결과 보기
        </button>
        <button onClick={handleReset} className="btn-reset">
          새로 풀기
        </button>
      </div>
    </div>
  );
}

export default CalculationProblem;