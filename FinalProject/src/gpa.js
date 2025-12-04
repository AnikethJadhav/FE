window.onload = function () {
  document.getElementById("credit1").focus();
};

function calculateAvgGrade() {
  const creditInputs = document.querySelectorAll(".credit-input");
  const gradeInputs = document.querySelectorAll(".grade-input");

  const validGradePoints = { a: 4, b: 3, c: 2, d: 1 };
  let coursePoints = 0;
  let totalCreditHours = 0;
  let requiredCourses = 0;

  for (idx = 0; idx < 5; idx++) {
    creditInputValue = parseInt(creditInputs[idx]["value"]);
    gradeInputValue = gradeInputs[idx]["value"];

    if (
      creditInputValue != "" &&
      gradeInputValue != "" &&
      creditInputValue > 0 &&
      /^[a-d]$/.test(gradeInputValue.toLowerCase())
    ) {
      requiredCourses += 1;
      coursePoints +=
        creditInputValue * validGradePoints[gradeInputValue.toLowerCase()];
      totalCreditHours += creditInputValue;
    } else {
      creditInputs[idx]["value"] = "";
      gradeInputs[idx]["value"] = "";
    }
  }

  if (requiredCourses >= 2) {
    document.getElementById("average-gpa").value = (
      coursePoints / totalCreditHours
    ).toFixed(2);
  }
}

function clearAll() {
  const creditInputs = document.querySelectorAll(".credit-input");
  const gradeInputs = document.querySelectorAll(".grade-input");

  creditInputs.forEach((creditInput) => {
    creditInput["value"] = "";
  });
  gradeInputs.forEach((gradeInput) => {
    gradeInput["value"] = "";
  });

  document.getElementById("average-gpa").value = "";
  document.getElementById("credit1").focus();
}
