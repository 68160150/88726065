const products = [
    { name: "เสื้อยืด", price: 250, inStock: true },
    { name: "กระเป๋า", price: 890, inStock: false },
    { name: "หมวก", price: 180, inStock: true },
    { name: "รองเท้า", price: 1200, inStock: true },
];

function calculateTotalOld(price) {
    return price * 1.07;
}

const calculateTotal = (price) => price * 1.07;

console.log(calculateTotalOld(250)); // 267.5
console.log(calculateTotal(250));    // 267.5

function showProduct({ name, price }) {
    console.log(`${name}: ${price} บาท`);
}

products.forEach(showProduct); // forEach เรียก showProduct กับสินค้าทีละชิ้น

// เพิ่ม property discount ให้ "หมวก" โดยไม่แก้ไข object เดิมใน products
const hat = products.find((p) => p.name === "หมวก");
const hatOnSale = { ...hat, discount: 20 };
console.log(hatOnSale); // { name: "หมวก", price: 180, inStock: true, discount: 20 }
console.log(hat);       // ยังเป็นค่าเดิม ไม่มี discount

const inStockProducts = products.filter((p) => p.inStock);
const productList = document.getElementById("product-list");

const itemsHtml = inStockProducts.map((p) => `<li>${p.name} - ${p.price} บาท</li>`);
productList.innerHTML = itemsHtml.join("");

async function loadUsers() {
    const userList = document.getElementById("user-list");

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error(`เซิร์ฟเวอร์ตอบกลับสถานะ ${response.status}`);
        }
        const users = await response.json();

        const items = users.map((u) => {
            const li = document.createElement("li");
            li.textContent = u.name;
            return li;
        });
        userList.replaceChildren(...items);
    } catch (error) {
        const li = document.createElement("li");
        li.textContent = "โหลดข้อมูลไม่สำเร็จ";
        userList.replaceChildren(li);
        console.error(error);
    }
}

document.getElementById("load-users-btn").addEventListener("click", loadUsers);