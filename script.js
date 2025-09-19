let input = document.getElementById("todo-input");
let ekleB = document.getElementById("add-btn");
let silB = document.getElementById("clear-btn");
let liste = document.getElementById("todo-list");

ekleB.addEventListener("click", function () {
    const text = input.value.trim();
    if (text === "") return;

    const bosMesaj = document.querySelector(".empty");
    if (bosMesaj) bosMesaj.remove();

    const li = document.createElement("li");
    li.textContent = text;

    const silBtn = document.createElement("button");
    silBtn.textContent = "Sil";
    silBtn.classList.add("silbtn");
    silBtn.style.background = "#bd3335";
    silBtn.style.marginLeft = "10px";


    silBtn.addEventListener("click", function () {
        li.remove();
        if (liste.children.length === 0) {
            const bosli = document.createElement("li");
            bosli.classList.add("empty");
            bosli.textContent = "Liste Boş";
            liste.appendChild(bosli);
        }
    });

    li.appendChild(silBtn);
    liste.appendChild(li);
    input.value = "";
});
silB.addEventListener("click", function () {
    liste.innerHTML = "";
    const bosli = document.createElement("li");
    bosli.classList.add("empty");
    bosli.textContent = "Liste Boş";
    liste.appendChild(bosli);

})
function updateClock() {
    const now = new Date();
    const clock = document.getElementById('clock');
    clock.textContent = now.toLocaleTimeString('tr-TR');
}

setInterval(updateClock, 1000);
updateClock();