const url = 'https://randomuser.me/api/?results=10&gender=female&nat=fi';
const msg = document.querySelector('#statusMsg');

function setStatus(message){
    msg.textContent = message;
}
function resetStatus(){
    msg.textContent = "";
}
async function fetchData() {
    setStatus("Loading...");
    try{
        const response = await fetch(url);
        if(!response.ok)
            {throw new Error(`Ei vastausta ${response.status}`)}
        const data = await response.json();
        
        return data;
    }
    catch(error){
        console.log(error);
    }
    finally{
        resetStatus();
    }
}

async function modelData() {
    const data = await fetchData();
    const mapUserData = data.results.map(user => ({
        name: `${user.name.first} ${user.name.last}`,
        email: user.email,
        city: `${user.location.city}`
    }));
    return mapUserData;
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
modelData();