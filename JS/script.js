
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

const regions = {
    faenol: {
        name: "Faenol",
        emblem: "IMG/emblem/faenol.png",
        desc: "the first great city of men founded by the great leader Faen the first, known as the blightmaster for his mastery over the dangers of the blightwood forest which is the source of the riches of the kingdom Fealon of which this is the capital. The first people of Faenol forged blightstone which does not rot or crack which was used as a base for the future great city"
    },
    falon: {
        name: "Falon",
        emblem: "IMG/emblem/falon.png",
        desc: "Falon was the first colony that was build by the great city so that its lighthouse could lead lost seafarers to the lands of Errol and look out for dangers from far away"
    },
    carnar: {
        name: "Carnar",
        emblem: "IMG/emblem/carnar.png",
        desc: "This town is the main source of food for the great kingdom with it being placed on a river it has access to fishing and farming its people are often reclusive even thou it was one of the first settlements constructed on Errol even before the great kingdom as its the birthplace of the great leader Faen"
    },
    blightwood: {
        name: "Blightwood",
        emblem: "IMG/emblem/blightwood.png",
        desc: `o the blighted forest old where terrors lie unseen

o the blighted forest old where cracks spill gaias blood

o the blighted forest old where rot is unperceived

o the blighted forest old where shadows lunge at last`
    },
    midlend: {
        name: "Midlend",
        emblem: "IMG/emblem/midland.png",
        desc: "A small mining town created in the later years of the kingdom to mine out valuable resources hidden under the mountains, its residents are normally friendly and welcoming which is noted by the fact that this is the main hub for mountain climber who often go thru here  during there journey in search of adventure or treasure"
    }


}