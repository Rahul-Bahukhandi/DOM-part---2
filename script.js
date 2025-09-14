// getElementsByTagName
let tag = document.getElementsByTagName("h1");
console.log(tag[0].innerHTML);
tag[0].style.color = "darkred";
tag[0].style.backgroundColor = "darkgoldenrod";
tag[0].textContent= "My Website";

// getElementById
let id = document.getElementById("D-one");
console.log(id.innerHTML);
id.style.color = "blue";
id.style.backgroundColor = "lightgrey";
id.textContent = "This is my first div";

// getElementsByClassName
let className = document.getElementsByClassName("d-two");
console.log(className[0].innerHTML);
className[0].style.color = "green";
className[0].style.backgroundColor = "yellow";
className[0].textContent = "This is my second div";

// querySelector
let para = document.querySelector("p");
console.log(para.innerHTML);
para.style.color = "purple";
para.style.backgroundColor = "lightpink";
para.textContent = "This is my paragraph";

// querySelectorAll
let button = document.querySelectorAll("button");
console.log(button[0].innerHTML);
button[0].style.color = "white";
button[0].style.backgroundColor = "lightseagreen";
button[0].textContent = "Click Me";