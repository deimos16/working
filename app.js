function getNames() {
    let data = localStorage.getItem("names");
    return data ? JSON.parse(data) : [];
}

function saveNames(names) {
    localStorage.setItem("names", JSON.stringify(names));
}

function addName() {
    let input = document.getElementById("nameInput");
    let name = input.value.trim();

    if (name === "") {
        alert("Enter a name");
        return;
    }

    let names = getNames();
    names.push(name);
    saveNames(names);

    input.value = "";
    alert("Name added");
}

function showNames() {
    let list = document.getElementById("nameList");
    let names = getNames();

    list.innerHTML = "";
    names.forEach(n => {
        let li = document.createElement("li");
        li.textContent = n;
        list.appendChild(li);
    });
}

function showDeleteNames() {
    let list = document.getElementById("deleteList");
    let names = getNames();

    list.innerHTML = "";
    names.forEach((n, i) => {
        let li = document.createElement("li");
        li.textContent = n + " ";

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.onclick = () => {
            names.splice(i, 1);
            saveNames(names);
            showDeleteNames();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}
