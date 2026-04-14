let todolist = [
    {
        item: "Buy Milk",
        dueDate: '2026-04-01'
    },
    {
        item: "Go TO Makkah",
        dueDate: '2026-04-01'
    }
];

displayItems();

function addTodo() {
    let inputElement = document.querySelector("#todo-input");
    let dateElement = document.querySelector("#todo-date");

    let todoitem = inputElement.value;
    let todoDate = dateElement.value;

    // correct object push
    todolist.push({
        item: todoitem,
        dueDate: todoDate
    });

    inputElement.value = "";
    dateElement.value = "";

    displayItems();
}

function deleteTodo(index) {
    todolist.splice(index, 1);
    displayItems();
}

function displayItems() {
    let containerElements = document.querySelector('.todo-container');
    let newhtml = '';

    for (let i = 0; i < todolist.length; i++) {
        let item = todolist[i].item;
        let dueDate = todolist[i].dueDate;

        newhtml += `<span>${item}</span>
        <span>${dueDate}</span>
        <button onclick="deleteTodo(${i})">Delete</button><br>`;
    }

    containerElements.innerHTML = newhtml;
}
