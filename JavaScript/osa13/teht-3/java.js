const msg = document.querySelector('#statusMsg');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.previous');
const container = document.createElement('section');
const pageNumber = document.querySelector('#pageNumber');

let current = 1;
const params = new URLSearchParams({
    page: current,
    results: 5,
    seed: "abc"
});

async function getData(){
    setStatus("Loading...");
    try{
        const response = await fetch(`https://randomuser.me/api/?${params}`);
        if(!response.ok)
            {throw new Error(`Ei vastausta ${response.status}`)}
        const users = await response.json();
        return users;
    }
    catch(error){
        console.log(error);
    }
    finally{
        resetStatus();
    }
}

// Make it replace existing elements with new ones, instead of adding to the existing list. DONE
// Get 5 NEW users each time.

async function renderData(){
    container.replaceChildren();

    const data = await getData();
    const userData = data.results.map(user => ({
        name: `${user.name.first} ${user.name.last}`,
        email: user.email,
        city: `${user.location.city}`
    }));

    const msg = document.createElement('p');

    if(userData.length === 0){
        msg.textContent = "Ei tuloksia"

        container.replaceChildren();
        return;
    }
    msg.textContent = "";
    
    document.body.append(container);
    for(const user of userData){
        const card = document.createElement('article');
        const name = document.createElement('h1');
        const email = document.createElement('p');
        const location = document.createElement('p');

        name.textContent = user.name;
        email.textContent = user.email;
        location.textContent = user.city;

        card.append(name, email, location);
        container.append(card);
    }
}

updateBtn();
renderData();

function updateBtn(){
    if(current <= 1){ 
        prevBtn.disabled = true; 
    }
    else if(current > 1){
        prevBtn.disabled = false; }
    pageNumber.textContent = current;
}
nextBtn.addEventListener("click", () => {
    current++;
    updateBtn();
    renderData();
});

prevBtn.addEventListener("click", () => {
    current--;
    updateBtn();
    renderData();
});

function setStatus(message){
    msg.textContent = message;
}
function resetStatus(){
    msg.textContent = "";
}