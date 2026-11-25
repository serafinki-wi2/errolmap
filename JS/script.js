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
}

function closeModal() { modal.classList.add("hidden") }

modal.addEventListener("click", function(event){
    if(event.target === modal){
        closeModal()
    }
})

labels.forEach(function(label){
    label.addEventListener("click", function() {
    openModal(label.dataset.id)
    })
})
closebutton.addEventListener("click", closeModal)

const faenol = {
    name: "Faenol",
    emblem: " ",
    desc: ""
}

const regions = {
    faenol: {
        name: "Faenol",
        emblem: "IMG/emblem/faenol.png",
        desc: "the first great city of men founded by the great leader Faen the first, known as the blightmaster for his mastery over the dangers of the blightwood forest which is the source of the riches of the kingdom Fealon of which this is the capital. The first people of Faenol forged blightstone which does not rot or crack which was used as a base for the future great city"
    }

}