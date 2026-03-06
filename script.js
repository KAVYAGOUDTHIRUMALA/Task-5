// Default predefined blogs

let defaultBlogs = [
{
title:"The Future of Artificial Intelligence",
content:"Artificial Intelligence is transforming industries by enabling machines to learn from data and automate complex tasks.",
likes:0
},
{
title:"Why JavaScript is Important for Web Development",
content:"JavaScript allows developers to build interactive websites and dynamic web applications used by millions of users.",
likes:0
},
{
title:"Responsive Web Design Principles",
content:"Responsive design ensures that websites look good and function properly on mobile phones, tablets, and desktops.",
likes:0
}
];


// Load blogs from LocalStorage
let blogs = JSON.parse(localStorage.getItem("blogs"));


// If LocalStorage is empty → use default blogs
if(!blogs || blogs.length === 0){
blogs = defaultBlogs;
localStorage.setItem("blogs", JSON.stringify(blogs));
}




function displayBlogs(){

let container = document.getElementById("blogContainer");

container.innerHTML="";

blogs.forEach((blog,index)=>{

container.innerHTML += `
<div class="blog-card">

<h3>${blog.title}</h3>

<p>${blog.content}</p>

<div class="actions">

<button onclick="likeBlog(${index})">❤️ ${blog.likes}</button>

<button onclick="deleteBlog(${index})">Delete</button>

</div>

</div>
`;

});

}



displayBlogs();



function addBlog(){

let title = document.getElementById("title").value;
let content = document.getElementById("content").value;

if(title==="" || content===""){
alert("Please enter title and content");
return;
}

blogs.push({
title:title,
content:content,
likes:0
});

localStorage.setItem("blogs", JSON.stringify(blogs));

displayBlogs();

document.getElementById("title").value="";
document.getElementById("content").value="";
}



function likeBlog(index){

blogs[index].likes++;

localStorage.setItem("blogs", JSON.stringify(blogs));

displayBlogs();
}



function deleteBlog(index){

blogs.splice(index,1);

localStorage.setItem("blogs", JSON.stringify(blogs));

displayBlogs();
}



document.getElementById("search").addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let cards=document.querySelectorAll(".blog-card");

cards.forEach(card=>{

let title=card.querySelector("h3").innerText.toLowerCase();

card.style.display = title.includes(value) ? "block":"none";

});

});
// Dark / Light Theme Toggle

let themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function(){

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){
themeButton.innerText = "☀️";
}else{
themeButton.innerText = "🌙";
}

});