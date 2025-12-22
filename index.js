const nameInput=document.getElementById("Name");

const greetButton=document.querySelector(".btn");

const header=document.querySelector("h1");

greetButton.addEventListener("click",function(){
    let userName= nameInput.value;

if(userName.trim() ===''){
    header.textContent="Hello";
}
    else{
        header.textContent="Hello,"+userName;

}

});

const boxes=document.querySelectorAll(".box");

boxes.forEach(box=>{
    box.addEventListener("click",function(){
       ("Red","Blue","Green","Yellow")
       const boxcolor=box.id.toLocaleLowerCase();
       this.style.backgroundColor=boxcolor;
    });

});
