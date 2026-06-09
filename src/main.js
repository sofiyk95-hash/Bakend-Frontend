// Функция для получения данных с бэкенда
async function loadProducts() {
    try {
        const response = await fetch('http://localhost:3000/api/products');
        const data = await response.json();
        renderTable(data);
    } catch (error) {
        console.error("Ошибка при получении данных:", error);
    }
}


function renderTable(productsList) {
    const tableBody = document.getElementById('table-body');


    tableBody.innerHTML = '';

    productsList.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.price} грн</td>
            <td>${product.category}</td>
        `;

        tableBody.appendChild(row);
    });
}


loadProducts();
