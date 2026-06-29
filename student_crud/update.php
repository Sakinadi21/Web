<?php
include "db.php";
$id=$_POST['id'];
$name=$_POST['name'];
$email=$_POST['email'];
$age=$_POST['age'];
$gender=$_POST['gender'];
$skills=implode(",",$_POST['skills']);
$level=$_POST['level'];
$date=$_POST['joining_date'];
$about=$_POST['about'];
$sql="UPDATE students
SET
name='$name',
email='$email',
age='$age',
gender='$gender',
skills='$skills',
level='$level',
joining_date='$date',
about='$about'
WHERE id=$id";
mysqli_query($conn,$sql);
header("Location:index.php");
?>