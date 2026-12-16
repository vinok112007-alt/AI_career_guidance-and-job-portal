const weeksGrid = document.getElementById("weeksGrid");
const testModal = document.getElementById("testModal");
const weekTitle = document.getElementById("weekTitle");
const questionsContainer = document.getElementById("questionsContainer");
const submitBtn = document.getElementById("submitBtn");
const closeBtn = document.getElementById("closeBtn");

const weeklyData = Array.from({ length: 52 }, (_, i) => ({
  week: i + 1,
  topics: `Week ${i + 1}: Learn basics of ${i % 2 === 0 ? "C Programming" : "Python"}`,
  questions: [
    { q: "What is a variable?", options: ["Storage", "Loop", "Function"], answer: "Storage" },
    { q: "Which keyword defines a function?", options: ["def", "func", "method"], answer: "def" },
    { q: "What does IDE stand for?", options: ["Integrated Development Environment", "Internal Data Engine", "Input Device Emulator"], answer: "Integrated Development Environment" }
  ],
   week: i + 2,
  topics: `Week ${i + 2}: Learn basics of ${i % 2 === 0 ? "C Programming" : "Python"}`,
  
    questions: [
        { q: "Who developed C language?", options: ["Dennis Ritchie","James Gosling","Bjarne Stroustrup"], answer: "Dennis Ritchie" },
        { q: "C language was developed in?", options: ["1972","1980","1995"], answer: "1972" },
        { q: "Which function is the starting point of a C program?", options: ["main()","start()","init()"], answer: "main()" },
        { q: "Which function displays output?", options: ["printf()","scanf()","cin"], answer: "printf()" },
        { q: "Which function takes input?", options: ["scanf()","printf()","cout"], answer: "scanf()" },
        { q: "C is a _____ language.", options: ["Procedural","Markup","Query"], answer: "Procedural" },
        { q: "Header file for printf()?", options: ["stdio.h","math.h","conio.h"], answer: "stdio.h" },
        { q: "Which symbol ends a statement?", options: [";",";",":"], answer: ";" },
        { q: "Which symbol starts a block?", options: ["{","(","["], answer: "{" },
        { q: "Which keyword returns a value?", options: ["return","break","continue"], answer: "return" }
    ]


}));

weeklyData.forEach((week) => {
  const card = document.createElement("div");
  card.className = "week-card";
  card.innerHTML = `<h3>Week ${week.week}</h3><p>${week.topics}</p>`;
  card.addEventListener("click", () => openTest(week));
  weeksGrid.appendChild(card);
});

function openTest(week) {
  weekTitle.textContent = `Week ${week.week} Test`;
  questionsContainer.innerHTML = "";
  week.questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p>${i + 1}. ${q.q}</p>
      ${q.options.map(opt => `<label><input type="radio" name="q${i}" value="${opt}"> ${opt}</label>`).join("<br>")}
      <hr>`;
    questionsContainer.appendChild(div);
  });
  testModal.style.display = "flex";
}

submitBtn.addEventListener("click", () => {
  let score = 0;
  const week = weeklyData.find(w => weekTitle.textContent.includes(w.week));
  week.questions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected && selected.value === q.answer) score++;
  });
  alert(`✅ You scored ${score}/${week.questions.length}`);
});

closeBtn.addEventListener("click", () => {
  testModal.style.display = "none";
});
