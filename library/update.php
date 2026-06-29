<?php
include "db.php";

if(isset($_POST['update']))
{
    $id = $_POST['id'];
    $name = $_POST['name'];
    $auth_name = $_POST['auth_name'];
    $isbn = $_POST['isbn'];
    $price = $_POST['price'];
    $level = $_POST['level'];
    $pub_year = $_POST['pub_year'];

    $sql = "UPDATE book SET
            name='$name',
            auth_name='$auth_name',
            isbn='$isbn',
            price='$price',
            level='$level',
            pub_year='$pub_year'
            WHERE id='$id'";

    if(mysqli_query($conn, $sql))
    {
        echo "<script>
                alert('Book Updated Successfully!');
                window.location='index.php';
              </script>";
    }
    else
    {
        echo "Update Failed: " . mysqli_error($conn);
    }
}
else
{
    header("Location: index.php");
    exit();
}
?>