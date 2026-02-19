
const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all") //fetch always gives us a promise of responses
        .then(res => res.json()) // promise of json data
        .then(data => displayLessons(data.data)) // the data
}

const removeActive = () =>{
    const lessonButtons = document.querySelectorAll(".lesson-btn");
    lessonButtons.forEach(btn=>{
        btn.classList.remove("active")
    })
}

const loadLevelWord = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`

    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActive();
            const clickBtn = document.getElementById(`lesson-btn-${id}`)
            
            clickBtn.classList.add("active")
            displayLevelWord(data.data)
        })
};

const loadWordDetail = async(id)=>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordModal(details.data)
}

const displayWordModal=(details)=>{
    const detailsModal = document.getElementById("Modal-Container")
    detailsModal.innerHTML = `
        <div class="">
            <h2 class="text-2xl font-bold">${details.word}</h2>
        </div>
        <div class="">
            <h2 class="font-bold">Meaning</h2>
            <p>${details.meaning}</p>
        </div>
        <div class="">
            <h2 class="font-bold">Example</h2>
            <p>${details.sentence}</p>

        </div>
    `
    document.getElementById("my_modal_1").showModal( )
}

const displayLevelWord = (words) => {
    // get the container and make sure it is empty
    const levelWord = document.getElementById("word-container")
    levelWord.innerHTML = "";

    if(words.length==0){
        levelWord.innerHTML = `
            
            <div class="bg-gray-100 col-span-full text-center font-bangla rounded-xl py-8 space-y-3">
            <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class=" text-lg font-medium">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="text-4xl font-semibold ">নেক্সট Lesson এ যান</h2>
    </div>
        `;
    }


    // get into every items
    for (let word of words) {
    const card = document.createElement("div")
    card.innerHTML = `
        <div class="card bg-white text-black-content rounded-xl shadow-xl cursor-pointer" onclick="loadWordDetail(${word.id })">
            <div class="card-body items-center text-center">
                <h2 class="card-title">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
                <p>Meaning / Pronunciation</p>
                <h2>${word.meaning ? word.meaning : "Meaning not found"}</h2>
            </div>
        </div>
    `
    levelWord.append(card)
}

}

const displayLessons = (lessons) => {
    // get the container and make sure it is empty

    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    // get into every items
    for (let lesson of lessons) {
        // create element

        const btnDiv = document.createElement("div")
        btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}"  onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn">
                <img src="./assets/fa-book-open.png" alt=""><span>Lesson -${lesson.level_no}</span>
            </button>
        `;
        // append to ui
        levelContainer.append(btnDiv)
    }

};



loadLessons()

// steps to display something on ui
// 1. get the container
// 2. get into every lessons
// 3. create element
// 4. append into container