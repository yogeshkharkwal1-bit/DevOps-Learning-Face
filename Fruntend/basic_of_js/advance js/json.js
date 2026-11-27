// how to work with json data 


let jsonRes = 
'{"productId": "PROD-2024-001","name": "Wireless Bluetooth Headphones","category": "Electronics"}'

// Note: JSON.parse() converts a JSON string into a usable JavaScript object
let validRes = JSON.parse(jsonRes);
console.log(validRes);

let student = {
    name:"student name",
    class:"bca"
};
console.log(student)


// JS object to JSON data convert 
// Note: JSON.stringify() converts a JS object back into a string — useful for sending data to a server
let jsonData = JSON.stringify(student);
console.log(jsonData)

// how to use apis using fetch 
let url = "https://catfact.ninja/fact";

// Note: fetch() returns a Promise — first .then() gets the Response object, second .then() parses it as JSON
fetch(url)
    .then((responce) => {
        console.log(responce);
        return responce.json()       
    })
    .then((data) =>{
        console.log(data);
    })
// Note: .catch() handles network or parsing errors at any point in the Promise chain
    .catch((err) =>{
        console.log(`Error : ${err}`);
    });


// how to use the axios function for the API 
// Note: axios is a third-party library (loaded via CDN) — returns data directly, no need to call .json()
let btn = document.querySelector("button");
let output = document.querySelector("#output");

btn.addEventListener("click",async () =>{
    let fact = await getfact();
    output.innerText = fact;
    
});
// Note: `async/await` wraps the axios GET call — await blocks until the response arrives; catch handles errors
async function getfact(){
    try{
        let res = await axios.get(url);
        return res.data.fact;
    }catch(e){
        console.log("error :",e)
        return "No fact found"
    }

}

