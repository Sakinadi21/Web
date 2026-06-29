<?php
include "db.php";
?>
<!DOCTYPE html>
<html>
<head>
    <title>Library Management System</title>
    <script src="script.js"></script>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h2>Book Registration</h2>
    <form action="insert.php" method="POST" onsubmit="return validateForm();">
       <label>Book Title</label>
<input type="text" id="name" name="name" onkeyup="validateTitle()">
<span id="titleError" class="error"></span>
<br><br>
 <label>Author Name</label>
        <input type="text" id="auth_name" name="auth_name" onkeyup="validateAuthor()">
<span id="authorError" class="error"></span><br><br>
       <label>ISBN Number</label> <input type="text" id="isbn" name="isbn" onkeyup="validateISBN()">
<span id="isbnError" class="error"></span><br><br>
  <label>Price</label>      <input type="text" id="price" name="price" onkeyup="validatePrice()">
<span id="priceError" class="error"></span><br><br>
        <label>Category</label><br>
        <select id="level" name="level">
            <option value="">Select Category</option>
            <option value="Programming">Programming</option>
            <option value="Science">Science</option>
            <option value="Business">Business</option>
            <option value="Literature">Literature</option>
        </select>
        <br><br>
        <label>Publication Year</label> <input type="date" id="pub_year" name="pub_year" onchange="validateDate()">
<span id="dateError" class="error"></span><br><br>
        <input type="submit" value="Save Book">
    </form>
    <hr>

    <h2>Book List</h2>

    <table border="1">
        <tr>
            <th>ID</th>
        <th>Book Title</th>
          <th>Author Name</th>
            <th>ISBN</th>
            <th>Price</th>
            <th>Category</th>
            <th>Publication Year</th>
            <th>Action</th>
        </tr>
        <?php
        $result=mysqli_query($conn, "SELECT * FROM book");
        if(mysqli_num_rows($result) > 0)
        {
            while($row = mysqli_fetch_assoc($result))
            {
        ?> <tr>
            <td><?php echo $row['id']; ?></td>
            <td><?php echo $row['name']; ?></td>
            <td><?php echo $row['auth_name']; ?></td>
            <td><?php echo $row['isbn']; ?></td>
            <td><?php echo $row['price']; ?></td>
            <td><?php echo $row['level']; ?></td>
            <td><?php echo $row['pub_year']; ?></td>
            <td><a href="edit.php?id=<?php echo $row['id']; ?>">Edit</a> |
<a href="delete.php?id=<?php echo $row['id']; ?>" onclick="return confirm('Delete this book?');">
         Delete
                </a>
            </td>
        </tr>
        <?php
            }
        }
        else
        {?>

        <tr>
            <td colspan="8" style="text-align:center;">
                No books found.
            </td>
        </tr>
        <?php
        }
        ?>
    </table>
</body>
</html>