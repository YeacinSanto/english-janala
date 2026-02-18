
const loadLessons=()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all") //fetch always gives us a promise of responses
    .then(res=>res.json()) // promise of json data
    .then(data=>displayLessons(data.data)) // the data
}

const displayLessons=(lessons)=>{
    // get the container and make sure it is empty
    
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    // ger into every items
    for(let lesson of lessons){
        // create element
       
        const btnDiv = document.createElement("div")
        btnDiv.innerHTML = `
            <button class="btn btn-outline btn-primary">
                <img src="./assets/fa-book-open.png" alt=""><span>Lesson -${lesson.level_no}</span>
            </button>
        `;
        // append to ui
        levelContainer.append(btnDiv)
    }

}

loadLessons()

// steps to display something on ui
// 1. get the container
// 2. get into every lessons 
// 3. create element
// 4. append into container