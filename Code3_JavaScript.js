// Square Game JavaScript Code
// First Square Box
let s1 = document.getElementById("temp1");
s1.addEventListener("mouseenter",function(){
    let r = Math.floor(Math.random()*100);
    s1.innerHTML = `<h1>${r}</h1>`;
});
s1.addEventListener("mouseleave",function(){
    s1.innerHTML = "<h1>1</h1>";
});


// Second Square Box
let s2 = document.getElementById("temp2");
let clr = "hotpink";
s2.addEventListener("mouseenter",function(){
    if(clr == "hotpink"){
        s2.style.backgroundColor = "hotpink";
        clr = "aqua";
    }
    else{
        s2.style.backgroundColor = "aqua";
        clr = "hotpink";
    }
});
s2.addEventListener("mouseleave",function(){
    s2.style.backgroundColor = "white";
});


// Third Square Box
let s3 = document.getElementById("temp3");
s3.addEventListener("mouseenter",function(){
    let r1 = Math.floor(Math.random()*256);
    let r2 = Math.floor(Math.random()*256);
    let r3 = Math.floor(Math.random()*256);
    s3.style.backgroundColor = `rgb(${r1},${r2},${r3})`;
});
s3.addEventListener("mouseleave",function(){
    s3.style.backgroundColor = "white";
});


// Fourth Square Box
let s4 = document.getElementById("temp4");
s4.addEventListener("click",function(){
    let r1 = Math.floor(Math.random()*256);
    let r2 = Math.floor(Math.random()*256);
    let r3 = Math.floor(Math.random()*256);
    s1.style.backgroundColor = `rgb(${r1},${r2},${r3})`;
    s2.style.backgroundColor = `rgb(${r2},${r1},${r3})`;
    s3.style.backgroundColor = `rgb(${r3},${r2},${r1})`;
});
s4.addEventListener("mouseleave",function(){
    s1.style.backgroundColor = "white";
    s2.style.backgroundColor = "white";
    s3.style.backgroundColor = "white";
});