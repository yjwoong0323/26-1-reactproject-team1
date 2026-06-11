function Score(props) {
  const correctCount = props.problems.filter(
    (p, i) => parseInt(props.answers[i], 10) === p.result
  ).length;

  let message;
  let grade;

  if (correctCount == 15) {
    message = "완벽해요! 훌륭합니다!";
    grade = "perfect";
  } else if (correctCount >= 10) {
    message = "잘 하셨어요!";
    grade = "good";
  } else if (correctCount >= 5) {
    message = "조금만 더 연습해요!";
    grade = "ok";
  } else {
    message = "아쉬워요, 다시 도전해 봐요!";
    grade = "low";
  }

  return (
    <div className={`score-banner ${grade}`}>
      <div className="score-number">
        {correctCount}개 <span className="score-total">/ 15개</span>
      </div>
      <div className="score-msg">{message}</div>
    </div>
  );
}

export default Score;