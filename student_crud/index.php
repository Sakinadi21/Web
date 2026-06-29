<?php
include "db.php";
?>

<!DOCTYPE html>
<html>
<head>
<title>Student CRUD</title>
<script src="script.js"></script>
<link rel="stylesheet" href="style.css">
</head>

<body>

<h2>Student Registration</h2>

<form action="insert.php" method="POST" onsubmit="return validateForm()">

Name

<input type="text" id="name" name="name">

<br><br>

Email

<input type="email" id="email" name="email">

<br><br>

Age

<input type="number" id="age" name="age">

<br><br>
<!-- Gender -->
<div style="grid-column:1/-1; margin-bottom:18px;">
  <label>Gender</label>
  <div style="display:flex; gap:20px; margin-top:6px;">
    <label style="text-transform:none; letter-spacing:0; font-size:14.5px; font-weight:400; color:#0f172a; display:flex; align-items:center; gap:6px;">
      <input type="radio" name="gender" value="Male"> Male
    </label>
    <label style="text-transform:none; letter-spacing:0; font-size:14.5px; font-weight:400; color:#0f172a; display:flex; align-items:center; gap:6px;">
      <input type="radio" name="gender" value="Female"> Female
    </label>
  </div>
</div>

<!-- Skills -->
<div style="grid-column:1/-1; margin-bottom:18px;">
  <label>Skills</label>
  <div style="display:flex; gap:20px; flex-wrap:wrap; margin-top:6px;">
    <label style="text-transform:none; letter-spacing:0; font-size:14.5px; font-weight:400; color:#0f172a; display:flex; align-items:center; gap:6px;">
      <input type="checkbox" name="skills[]" value="PHP"> PHP
    </label>
    <label style="text-transform:none; letter-spacing:0; font-size:14.5px; font-weight:400; color:#0f172a; display:flex; align-items:center; gap:6px;">
      <input type="checkbox" name="skills[]" value="Python"> Python
    </label>
    <label style="text-transform:none; letter-spacing:0; font-size:14.5px; font-weight:400; color:#0f172a; display:flex; align-items:center; gap:6px;">
      <input type="checkbox" name="skills[]" value="Java"> Java
    </label>
  </div>
</div>

Level

<select id="level" name="level">

<option value="">Select</option>

<option>Beginner</option>

<option>Intermediate</option>

<option>Advanced</option>

</select>

<br><br>

Joining Date

<input type="date" id="joining_date" name="joining_date">

<br><br>

About

<textarea id="about" name="about"></textarea>

<br><br>

<input type="submit" value="Save">

</form>

<hr>

<h2>Student List</h2>

<table border="1">

<tr>

<th>ID</th>

<th>Name</th>

<th>Email</th>

<th>Age</th>

<th>Gender</th>

<th>Skills</th>

<th>Level</th>

<th>Date</th>

<th>About</th>

<th>Action</th>

</tr>

<?php

$result=mysqli_query($conn,"SELECT * FROM students");

while($row=mysqli_fetch_assoc($result))
{

?>

<tr>

<td><?php echo $row['id']; ?></td>

<td><?php echo $row['name']; ?></td>

<td><?php echo $row['email']; ?></td>

<td><?php echo $row['age']; ?></td>

<td><?php echo $row['gender']; ?></td>

<td><?php echo $row['skills']; ?></td>

<td><?php echo $row['level']; ?></td>

<td><?php echo $row['joining_date']; ?></td>

<td><?php echo $row['about']; ?></td>

<td>

<a href="edit.php?id=<?php echo $row['id']; ?>">Edit</a>

|

<a onclick="return confirm('Delete this student?')" href="delete.php?id=<?php echo $row['id']; ?>">Delete</a>

</td>

</tr>

<?php
}
?>

</table>

</body>
</html>