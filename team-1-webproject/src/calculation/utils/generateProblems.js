function getRandNum(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateProblems() {

  const problems = [];

  for (let i = 0; i < 15; i++) {
    const option = Math.random() < 0.5 ? "+" : "-";
    let n1, n2;
    if (option == "+") {
      n1 = getRandNum(1, 50);
      n2 = getRandNum(1, 50);
    } else {
      n1 = getRandNum(10, 50);
      n2 = getRandNum(1, n1);
    }

    const result = (option == "+") ? (n1 + n2) : (n1 - n2);

    problems.push({ n1, n2, option, result });
  }

  return problems;
}