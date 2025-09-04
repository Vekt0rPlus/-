// Пшдключаемо юзерів з проміса
async function fetchUsers() {
    const result = await fetch("https://jsonplaceholder.typicode.com/users");
    return result.json();
}

// Список користувачів, name
async function renderList() {
    const users = await fetchUsers();
    // await зачекае щоб підключились юзери
    const ul = document.querySelector(".userList");
    // достукались до класа userList
    for (const user of users) {
        // пробігаемось по списку створюем для кожного
        const li = document.createElement("li");
        li.classList.add("userListItem");
        // создали клас для li
        li.innerHTML = user.name;
        ul.appendChild(li);
        // в ul создаемо li
    }

}

function filterUsers(e) {
    const usersListItems = document.getElementsByClassName("userListItem");
    if (e.target.value.length === 0) {
        // умова якщо імпут пуст === 0
        [...document.getElementsByClassName("hidden")].forEach((item) => {
            // псевдо масив робим масив щоб заробив forEach
            item.classList.remove("hidden");
            // видаляемо все ітеми
        });
        return;
        // стоп
    }
    for (const user of usersListItems) {
        // пробігаемось по масиву юзер
        if (!user.innerHTML.startsWith(e.target.value)) {
            // перевірка що ти водиш в імпуте   startsWith-перевіряе з чого поченаеться рядок
            user.classList.add("hidden");
            // в класе hidden дісплей нан топто все зникне
        } else {
            user.classList.remove("hidden");
        }
    }
}

renderList();

document.querySelector(".input").addEventListener("keyup", filterUsers);