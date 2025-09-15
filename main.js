const regExp = /^\d+$/  
const containsOnlyDigits = (str) => {
    return regExp.test(str)
}
console.log(containsOnlyDigits("12345")); 
console.log(containsOnlyDigits("12a45"));




setInterval(() => {
    console.log("прошла секунда");
    
}, 1000);


const count = () => {
    let i = 1;
    const interval = setInterval(() => {
        console.log(i);
        if (i === 10) {
            clearInterval(interval); 
        }
        i++;
    })
}
count()



const block = document.querySelector(".block");

block.style.height = "150px";
block.style.width = "150px";


block.addEventListener("click", () => {
    block.classList.toggle("color");
});

const getKeys = () => {
  fetch("main.json")
    .then((response) => response.json())
    .then((data) => console.log(data));
};
getKeys();
