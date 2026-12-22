console.log("เชื่อมไฟล์ JavaScript สำเร็จ");
const fullName = "ธีรภัทร โปร่งใจ";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 2;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

console.log(getGrade(95)); // A
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}
const title = document.querySelector(".site-title");
title.textContent = `${title.textContent} — ยินดีต้อนรับ`;

let likeCount = 0;
const likeBtn = document.getElementById("like-btn");
const likeDisplay = document.getElementById("like-count");

likeBtn.addEventListener("click", () => {
  likeCount = likeCount + 1;
  likeDisplay.textContent = `ถูกใจแล้ว ${likeCount} ครั้ง`;
});

class Skill {
    constructor(name, level) {
        this.name = name;
        this.level = level;
    }

    describe() {
        return `${this.name}: ระดับ ${this.level}`;
    }

    show() {
        document.getElementById("skill-output").textContent = this.describe();
    }
}

const html = new Skill("HTML", "ปานกลาง");
const css = new Skill("CSS", "ปานกลาง");
const js = new Skill("JavaScript", "เริ่มต้น");

console.log(html.describe());
console.log(css.describe());
console.log(js.describe());

const skillBtn = document.getElementById("skill-btn");

skillBtn.addEventListener("click", () => js.show());