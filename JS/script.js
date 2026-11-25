const faenolLabel = document.querySelector(".city-faenol")
const modal = document.getElementById("modal")
const closebutton = document.getElementById("modal-close")

function openModal() {modal.classList.remove("hidden")}

function closeModal() {modal.classList.add("hidden")}

faenolLabel.addEventListener("click",openModal)
closebutton.addEventListener("click",closeModal)