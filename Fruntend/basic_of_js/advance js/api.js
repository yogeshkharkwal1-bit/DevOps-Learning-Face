// const url = "http://universities.hipolabs.com/search?name=";
// let list = document.querySelector("#output")
// let btn = document.querySelector("button");


// btn.addEventListener("click",async () =>{
//     let country = document.querySelector("input").value;

//     let data = await getclg(country);

//     show(data);
    
//     // p.innerText = data;
// })


// function show(data){
//     list.innerText = "";
//     for(college of  data){
//         let li = document.createElement("li");
//         li.innerText = college.name;
//         list.appendChild(li);
//     }
// }
// async function getclg(country){
//     try{
//         let res = await axios.get(url+country);
//         return res.data;
//     }catch(err){
//         console.log("Error :",err);
//         return [];
//     }
// }



// Note: Hardcoded URL fetches universities matching "india" — active version replaces the commented-out dynamic one
const url = "http://universities.hipolabs.com/search?name=india";
// Note: DOM references — `list` holds the <ol> container; `btn` triggers the API call on click
let list = document.querySelector("#output")
let btn = document.querySelector("button");


// Note: Async click handler — `async` allows `await` for the fetch call inside getclg()
btn.addEventListener("click",async () =>{
    let state = document.querySelector("input").value;

    let data = await getclg(state);

    show(data);
    
})


// Note: Iterates over API data array and appends each university name as a <li> element
function show(data){
    list.innerText = "";
    // Note: `for...of` loops through array elements (not indices) — cleaner than traditional for loop
    for(college of  data){
        let li = document.createElement("li");
        li.innerText = college.name;
        list.appendChild(li);
    }
}

// Note: `async/await` wraps the axios GET call — resolves to response; catch block handles network errors
async function getclg(state){
    try{
        let res = await axios.get(url+state);
        // return res.data;
        console.log(res)
    }catch(err){
        console.log("Error :",err);
        return [];
    }
}