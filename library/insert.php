<?php
include "db.php";
if(isset($_POST['name']))
{
    $name = $_POST['name'];
    $auth_name = $_POST['auth_name'];
    $isbn = $_POST['isbn'];
    $price = $_POST['price'];
    $level = $_POST['level'];
    $pub_year = $_POST['pub_year'];
    $sql = "INSERT INTO book(name, auth_name, isbn, price, level, pub_year)
            VALUES('$name', '$auth_name', '$isbn', '$price', '$level', '$pub_year')";
    if(mysqli_query($conn, $sql))
    { echo "<script> alert('Book Added ');
                window.location='index.php'; </script>";
    }
    else
    {echo "Error: " . mysqli_error($conn);
    }
}

$check=mysqli_query($conn,"SELECT * FROM book WHERE isbn='$isbn'");

if(mysqli_num_rows($check)>0){

    echo "<script>
    alert('ISBN already exists.');
    window.location='index.php';
    </script>";

    exit();
}
$checkTitle=mysqli_query($conn,"SELECT * FROM book WHERE name='$name'");

if(mysqli_num_rows($checkTitle)>0){

    echo "<script>
    alert('Book title already exists.');
    window.location='index.php';
    </script>";

    exit();
}
?>