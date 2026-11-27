// Note: Captures a <p> DOM element to modify its text color dynamically
let p = document.querySelector("p");
// Note: Returns a Promise that changes the <p> color after `delay` ms — setTimeout is wrapped in a Promise to enable async/await chaining
function change_clr (color,delay){
    return new Promise((resolve,reject) =>{
        setTimeout(() =>{
            p.style.color = color;
            console.log(`the color was change by ${color}`);
            resolve("color changed");
    },delay)
    })
    
}

// Note: `async/await` chains the color changes sequentially — each `await` blocks until the Promise resolves
async function demo(){
    try{
        await change_clr("red",1000);
        await change_clr("blue",1000);
        await change_clr("green",1000);
        await change_clr("yellow",1000);
    }catch{
        console.log("error caught");
    }
}

// Note: Kick off the async color sequence on script load
demo();