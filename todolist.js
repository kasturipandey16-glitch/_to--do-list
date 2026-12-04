let arr = [];

function handleSubmit(event) {
    event.preventDefault();

    let input = document.getElementById("task");
    let data = input.value.trim();

    if (data === "") {
        alert("Please enter a task!");
        return;
    }

    arr.push(data);
    input.value = "";

    displayTasks();
}

function displayTasks() {

    let ul = document.getElementById("list");
    ul.innerHTML = "";

    arr.forEach((val, index) => {

        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = val;
        span.className = "task-text";

        span.addEventListener("click", () => {
            span.classList.toggle("completed");
        });

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete-btn";

        btn.addEventListener("click", () => {
            arr.splice(index, 1);
            displayTasks();
        });

        li.appendChild(span);
        li.appendChild(btn);

        ul.appendChild(li);
    });

    document.getElementById("count").textContent = arr.length;
}