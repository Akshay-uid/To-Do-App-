const Addbtn = document.querySelector("#button");
const input = document.querySelector(".userInput");
const listIteamul = document.querySelector(".listIteam ul");

Addbtn.addEventListener('click', () => {
    const taskInput = input.value.trim();

    if (taskInput === "") {
        alert("Please Enter Your Task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="checkInput">
                            <input type="checkbox" name="" class="check">
                            <p>${taskInput}</p>
                        </div>
                        <div class="crudOp">
                            <button class="editBtn">Edit</button>
                            <button type="" style="background-color: brown;" class="deleteBtn">delete</button>
                        </div>`;


    listIteamul.appendChild(li);
    input.value = "";
})

listIteamul.addEventListener("click", (e) => {
    if (e.target.classList.contains("deleteBtn")) {
        e.target.closest("li").remove();
    }

    if (e.target.classList.contains("editBtn")) {
        const p = e.target.closest("li").querySelector("p");
        const newText = prompt("Edit your task:", p.textContent);
        if (newText !== null && newText.trim() !== "") {
            p.textContent = newText.trim();
        }
    }
    if (e.target.classList.contains("check")) {

        const p = e.target.closest("li").querySelector("p");
        p.style.textDecoration = e.target.checked ? "line-through" : "none";
    }
})








