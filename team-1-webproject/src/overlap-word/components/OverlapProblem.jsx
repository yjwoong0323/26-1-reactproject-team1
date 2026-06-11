import { useState } from "react";

import ProblemImage from "./ProblemImage";
import problem1 from "../assets/problem1.png";
import problem2 from "../assets/problem2.png";
import problem3 from "../assets/problem3.png";
import problem4 from "../assets/problem4.png";
import problem5 from "../assets/problem5.png";

function OverlapProblem() {
  const problems = [
    {
      image: problem1,
      options: ["지게", "우물", "열쇠", "베개"],
      answers: ["지게", "우물"],
    },
    {
      image: problem2,
      options: ["베개", "열쇠", "우산", "의자"],
      answers: ["베개", "열쇠"],
    },
    {
      image: problem3,
      options: ["멧돼지", "호랑이", "사자", "기린"],
      answers: ["멧돼지", "호랑이"],
    },
    {
      image: problem4,
      options: ["탁자", "망치", "자동차", "비행기"],
      answers: ["탁자", "망치"],
    },
    {
      image: problem5,
      options: ["우산", "의자", "열쇠", "베개"],
      answers: ["우산", "의자"],
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState([]);
  const [score, setScore] = useState(0);

  const currentProblem = problems[currentIndex];

  const handleCheck = (option) => {
    if (selected.includes(option)) {
      setSelected(selected.filter((item) => item !== option));
    } else if (selected.length < 2) {
      setSelected([...selected, option]);
    }
  };

  const handleSubmit = () => {
    if (selected.length !== 2) {
      alert("정답 2개를 선택하세요.");
      return;
    }

    const correct =
      selected.every((item) =>
        currentProblem.answers.includes(item)
      ) &&
      currentProblem.answers.every((item) =>
        selected.includes(item)
      );

    if (correct) {
      alert("정답입니다!");
      setScore(score + 1);
    } else {
      alert(
        `오답입니다.\n정답 : ${currentProblem.answers.join(", ")}`
      );
    }

    if (currentIndex < problems.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelected([]);
    } else {
      alert(
        `퀴즈 종료!\n최종 점수 : ${score + (correct ? 1 : 0)
        } / ${problems.length}`
      );
      window.location.reload();
    }
  };

  return (
    <div
      style={{
        width: "900px",
        margin: "20px auto",
        border: "2px solid black",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        겹쳐진 글자 찾아내기
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h3>
          문제 {currentIndex + 1} / {problems.length}
        </h3>

        <h3>점수 : {score}</h3>
      </div>

      <ProblemImage image={currentProblem.image} />

      <h3>해당되는 단어 2개를 선택하세요.</h3>

      {currentProblem.options.map((option) => (
        <div
          key={option}
          style={{
            marginBottom: "15px",
            fontSize: "20px",
          }}
        >
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={() => handleCheck(option)}
          />

          <span style={{ marginLeft: "10px" }}>
            {option}
          </span>
        </div>
      ))}

      <button
        onClick={handleSubmit}
        style={{
          width: "200px",
          height: "50px",
          fontSize: "18px",
          marginTop: "20px",
        }}
      >
        제출하기
      </button>
    </div>
  );
}

export default OverlapProblem;