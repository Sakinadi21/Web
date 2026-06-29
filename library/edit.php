<?php
include "db.php";
if(isset($_GET['id']))
{
    $id = $_GET['id'];
    $result = mysqli_query($conn, "SELECT * FROM book WHERE id='$id'");
    $row = mysqli_fetch_assoc($result);
    if(!$row)
    { die("Book not found.");  }
}
else
{ die("Invalid Request.");}
?>
<!DOCTYPE html>
<html>
<head>
    <title>Edit Book</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<h2>Edit Book</h2>
<form action="update.php" method="POST">
    <input type="hidden" name="id" value="<?php echo $row['id']; ?>">
    Book Title<br>
    <input type="text" name="name" value="<?php echo $row['name']; ?>"> <br><br>
    Author Name<br>
    <input type="text" name="auth_name" value="<?php echo $row['auth_name']; ?>">  <br><br>
    ISBN Number<br>
    <input type="text" name="isbn" value="<?php echo $row['isbn']; ?>"> <br><br>
    Price<br> <input type="text" name="price" value="<?php echo $row['price']; ?>"><br><br>
    Category<br> <select name="level">
        <option value="Programming" <?php if($row['level']=="Programming") echo "selected"; ?>>Programming</option>
        <option value="Science" <?php if($row['level']=="Science") echo "selected"; ?>>Science</option>
        <option value="Business" <?php if($row['level']=="Business") echo "selected"; ?>>Business</option>
        <option value="Literature" <?php if($row['level']=="Literature") echo "selected"; ?>>Literature</option>
    </select>  <br><br>
    Publication Year<br>
    <input type="date" name="pub_year" value="<?php echo $row['pub_year']; ?>">
    <br><br>
    <input type="submit" name="update" value="Update Book">
    <input type="button" value="Back" onclick="window.location='index.php';">
</form>
</body>
</html>