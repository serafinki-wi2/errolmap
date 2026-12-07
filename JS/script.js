
const labels = document.querySelectorAll(".city-label")
const modal = document.getElementById("modal")
const closebutton = document.getElementById("modal-close")
const modalTitle = document.getElementById("modal-title")
const modalEmblem = document.getElementById("modal-emblem")
const modalDesc = document.getElementById("modal-desc")

function openModal(regionId) {
    const region = regions[regionId]
    modalTitle.textContent = region.name
    modalEmblem.src = region.emblem
    modalDesc.textContent = region.desc
    modal.classList.remove("hidden")
    markexplored(regionId)
}

function closeModal() { modal.classList.add("hidden") }

modal.addEventListener("click", function(event){
    if(event.target === modal){
        closeModal()
    }
})

closebutton.addEventListener("click", closeModal)

let regions = {}

async function loadregions() {
    const response = await fetch("regions.json")
    regions = await response.json()

    labelclick()

    updateprogress()
}

loadregions()

function labelclick() {
    
labels.forEach(function(label){
    label.addEventListener("click", function() {
    openModal(label.dataset.id)
    })
})
}

function getexplored() {
    const saved= localStorage.getItem("explored")
    return saved ? JSON.parse(saved) : []
}

function markexplored(regionId) {
    const explored = getexplored()
    if (!explored.includes(regionId)) {
        explored.push(regionId)
        localStorage.setItem("explored", JSON.stringify(explored))
    
}

    updateprogress()
}

function updateprogress() {
    const explored = getexplored()
    const total = Object. keys(regions).length
    document.getElementById("progress").textContent = 
    "explored: "+ explored.length + " / "+ total;
    labels.forEach(function(label){
        if (explored.includes(label.dataset.Id)){
            label.classList.add("explored")
        }
    })
}

const themeToggle = document.getElementById("theme-toggle")

if (localStorage.getItem("theme") === "night") {
    document.body.classList.add("night")
}

themeToggle.addEventListener("click", function(){
    document.body.classList.toggle("night")
    const mode = document.body.classList.contains("night") ? "night" : "day"
    localStorage.setItem("theme", mode)
})