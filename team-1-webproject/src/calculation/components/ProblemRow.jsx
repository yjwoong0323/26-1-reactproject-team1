function ProblemRow(props) {
  const { n1, n2, option, result } = props.problem;

  const isCorrect = props.isGraded && parseInt(props.userAnswer) === result;
  const isWrong = props.isGraded && parseInt(props.userAnswer) !== result;

  return (
    <div className={`row ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}`}>
      <span className="prob-num">{props.index + 1}.</span>
      <span className="prob-expr">
        {n1} {option} {n2}
      </span>
      <span className="prob-eq">=</span>
      <div className="answer-wrap">
        <span className="paren">(</span>
        <input
          type="number"
          value={props.userAnswer}
          onChange={(e) => props.onChange(props.index, e.target.value)}
          disabled={props.isGraded}
          className={`answer-input ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}`}
        />
        <span className="paren">)</span>
        {props.isGraded && (
          <span className={`result-icon ${isCorrect ? "correct" : "wrong"}`}>
            {isCorrect ? "✓" : "✗"}
          </span>
        )}
      </div>
    </div>
  );
}

export default ProblemRow;