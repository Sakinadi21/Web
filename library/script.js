function validateTitle(){

    let title=document.getElementById("name").value.trim();
    let msg=document.getElementById("titleError");

    let regex=/^[A-Za-z ]+$/;

    if(title==""){
        msg.innerHTML="Book title is required";
        return false;
    }

    if(!regex.test(title)){
        msg.innerHTML="Only letters and spaces allowed";
        return false;
    }

    msg.innerHTML="";
    return true;
}
function validateAuthor(){

    let author=document.getElementById("auth_name").value.trim();
    let msg=document.getElementById("authorError");

    let regex=/^[A-Za-z ]+$/;

    if(author==""){
        msg.innerHTML="Author name is required";
        return false;
    }

    if(!regex.test(author)){
        msg.innerHTML="Only letters and spaces allowed";
        return false;
    }

    msg.innerHTML="";
    return true;
}
function validateISBN(){

    let isbn=document.getElementById("isbn").value.trim();
    let msg=document.getElementById("isbnError");

    let regex=/^\d{13}$/;

    if(isbn==""){
        msg.innerHTML="ISBN is required";
        return false;
    }

    if(!regex.test(isbn)){
        msg.innerHTML="ISBN must contain exactly 13 digits";
        return false;
    }

    msg.innerHTML="";
    return true;
}
function validatePrice(){

    let price=document.getElementById("price").value.trim();
    let msg=document.getElementById("priceError");

    if(price==""){
        msg.innerHTML="Price required";
        return false;
    }

    if(isNaN(price)||Number(price)<=100){
        msg.innerHTML="Price must be greater than 100";
        return false;
    }

    msg.innerHTML="";
    return true;
}
function validateDate(){

    let date=document.getElementById("pub_year").value;
    let msg=document.getElementById("dateError");

    let currentYear=new Date().getFullYear();

    if(date==""){
        msg.innerHTML="Select publication date";
        return false;
    }

    let year=new Date(date).getFullYear();

    if(year<2000||year>currentYear){
        msg.innerHTML="Year must be between 2000 and "+currentYear;
        return false;
    }

    msg.innerHTML="";
    return true;
}
function validateForm(){

    if(!validateTitle()) return false;
    if(!validateAuthor()) return false;
    if(!validateISBN()) return false;
    if(!validatePrice()) return false;
    if(!validateDate()) return false;

    return true;
}