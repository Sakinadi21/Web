function validateForm(){

if(document.getElementById("name").value==""){
alert("Enter Name");
return false;
}

if(document.getElementById("email").value==""){
alert("Enter Email");
return false;
}

if(document.getElementById("age").value==""){
alert("Enter Age");
return false;
}

let gender=document.getElementsByName("gender");

let ok=false;

for(let i=0;i<gender.length;i++){

if(gender[i].checked){

ok=true;

}

}

if(!ok){

alert("Select Gender");

return false;

}

let skills=document.getElementsByName("skills[]");

let skill=false;

for(let i=0;i<skills.length;i++){

if(skills[i].checked){

skill=true;

}

}

if(!skill){

alert("Select Skill");

return false;

}

if(document.getElementById("level").value==""){

alert("Select Level");

return false;

}

if(document.getElementById("joining_date").value==""){

alert("Choose Joining Date");

return false;

}

if(document.getElementById("about").value==""){

alert("Write About Yourself");

return false;

}

return true;

}