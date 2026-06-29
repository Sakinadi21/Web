<?php
include "db.php";
$id=$_GET['id'];
$result=mysqli_query($conn,"SELECT * FROM students WHERE id=$id");
$row=mysqli_fetch_assoc($result);
$skillArray=explode(",",$row['skills']);
?>

<form action="update.php" method="POST">

<input type="hidden" name="id" value="<?php echo $row['id'];?>">

Name

<input type="text" name="name" value="<?php echo $row['name'];?>">

<br><br>

Email

<input type="email" name="email" value="<?php echo $row['email'];?>">

<br><br>

Age

<input type="number" name="age" value="<?php echo $row['age'];?>">

<br><br>

Gender

<input type="radio" name="gender" value="Male"

<?php if($row['gender']=="Male") echo "checked"; ?>>Male

<input type="radio" name="gender" value="Female"

<?php if($row['gender']=="Female") echo "checked"; ?>>Female

<br><br>

Skills

<input type="checkbox" name="skills[]" value="PHP"

<?php if(in_array("PHP",$skillArray)) echo "checked"; ?>>PHP

<input type="checkbox" name="skills[]" value="Python"

<?php if(in_array("Python",$skillArray)) echo "checked"; ?>>Python

<input type="checkbox" name="skills[]" value="Java"

<?php if(in_array("Java",$skillArray)) echo "checked"; ?>>Java

<br><br>

Level

<select name="level">

<option <?php if($row['level']=="Beginner") echo "selected"; ?>>Beginner</option>

<option <?php if($row['level']=="Intermediate") echo "selected"; ?>>Intermediate</option>

<option <?php if($row['level']=="Advanced") echo "selected"; ?>>Advanced</option>

</select>

<br><br>

Joining Date

<input type="date" name="joining_date"

value="<?php echo $row['joining_date'];?>">

<br><br>

About

<textarea name="about"><?php echo $row['about'];?></textarea>

<br><br>

<input type="submit" value="Update">

</form>