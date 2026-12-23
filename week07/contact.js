function isValidName(name) {
  return name.trim().length >= 2;
}

// ตรวจตัวเอง: ทั้ง 3 บรรทัดต้องไม่แสดงข้อความ "Assertion failed" ใน Console
// (console.assert พิมพ์ข้อความเตือนเมื่อเงื่อนไขในวงเล็บเป็น false ถ้าเป็น true จะไม่พิมพ์อะไร)
console.assert(isValidName("กอ") === true);
console.assert(isValidName("ก") === false);
console.assert(isValidName("  ก ") === false);

const contactForm = document.getElementById("contact-form");
const nameError = document.getElementById("name-error");

contactForm.addEventListener("submit", (event) => {
  const name = document.getElementById("name").value;

  if (!isValidName(name)) {
    event.preventDefault();
    nameError.textContent = "กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร";
  } else {
    nameError.textContent = "";
  }
});