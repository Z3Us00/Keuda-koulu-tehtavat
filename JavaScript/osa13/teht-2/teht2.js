const search = document.querySelector('#search');
const sort = document.querySelector('#sort');
const cardContainer = document.querySelector('#container');

async function fetchAPI() {
    const url = "https://real-time-amazon-data.p.rapidapi.com/search?query=phone"
    const options = {
        method: "GET",
        headers: {
            "accept": "application/json",
            "x-rapidapi-host": "real-time-amazon-data.p.rapidapi.com",
            "x-rapidapi-key": "44c3af474bmsh551f89be5f67030p1bc725jsnda95f27d370d",
        },
    };
    
    try{
        const response = await fetch(url, options, {
            signal: AbortSignal.timeout(10000)
        });
        if(!response.ok)
            {throw new Error(`Ei vastausta ${response.status}`)}
        const data = await response.json();
        return data;
    }
    catch(error){
        console.log(error);
    }
}

async function modelProducts(){
    const productsData = await fetchAPI();
    
    const products = productsData.data.products.map((data) => ({
        name: `${data.product_title}`,
        price: `${data.product_price}`
    }));
    return products;
}

async function renderProducts(list) {    
    cardContainer.replaceChildren();
    list.forEach(p => {
        const card = document.createElement('article');
        const title = document.createElement('p');
        const price = document.createElement('p');
        
        title.textContent = p.name;
        price.textContent = p.price
        card.append(title, price);
        cardContainer.append(card);
    });
}

async function init(){
    products = await modelProducts();
    search.addEventListener("change", () =>{
        const query = search.value.trim().toLowerCase();   
        const filtered = products.filter(t => t.name.toLowerCase().includes(query));
        
        renderProducts(filtered);
    });
}
init();
    