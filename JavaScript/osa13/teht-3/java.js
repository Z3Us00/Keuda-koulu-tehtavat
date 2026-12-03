const msg = document.querySelector('#statusMsg');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.previous');
let current = 1;
const params = new URLSearchParams({
    page: current,
    limit: 2,
    results: 10,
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
async function modelData() {
    const data = await getData();
    const userData = data.results.map(user => ({
        name: `${user.name.first} ${user.name.last}`,
        email: user.email,
        city: `${user.location.city}`
    }));
    return userData;
}

async function renderData(){
    const container = document.createElement('section');
    const users = await modelData();
    const msg = document.createElement('p');
    if(users.length === 0){
        msg.textContent = "Ei tuloksia"

        container.replaceChildren();
        return;
    }
    msg.textContent = "";
    
    document.body.append(container);
    for(const user of users){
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
}
nextBtn.addEventListener("click", () => {
    current++;
    updateBtn();
});

prevBtn.addEventListener("click", () => {
    current--;
    updateBtn();
});

function setStatus(message){
    msg.textContent = message;
}
function resetStatus(){
    msg.textContent = "";
}