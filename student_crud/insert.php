<?php
include "db.php";
$name=$_POST['name'];
$email=$_POST['email'];
$age=$_POST['age'];
$gender=$_POST['gender'];
$skills=implode(",",$_POST['skills']);
$level=$_POST['level'];
$date=$_POST['joining_date'];
$about=$_POST['about'];
$sql="INSERT INTO students
(name,email,age,gender,skills,level,joining_date,about)
VALUES ('$name','$email','$age','$gender','$skills','$level','$date','$about')";
if(mysqli_query($conn,$sql)){
    echo "Inserted Successfully";
}else{
    echo mysqli_error($conn);
}
?>