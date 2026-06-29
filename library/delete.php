<?php
include "db.php";
if(isset($_GET['id']))
{
    $id = $_GET['id'];
    $sql = "DELETE FROM book WHERE id='$id'";
    if(mysqli_query($conn, $sql))
    {
        echo "<script> alert('Book Deleted');
            window.location='index.php'; </script>";
    }
    else
    {echo "Delete Failed: " . mysqli_error($conn);
    }
}
else
{
    header("Location: index.php");
    exit();
}
?>


CREATE TABLE book (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    auth_name VARCHAR(100),
    isbn VARCHAR(50),
    price DECIMAL(10,2),
    level VARCHAR(50),
    pub_year DATE
);