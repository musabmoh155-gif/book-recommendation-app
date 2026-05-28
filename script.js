function recommendBook() {
 // Get selected genre
 let genre = document.getElementById("genre").value;
 // Create result variable
 let recommendation = "";
 // Check genre and recommend books
 if (genre === "adventure") {
 recommendation = "Recommended Book: Treasure Island";
 }
 else if (genre === "science") {
 recommendation = "Recommended Book: A Brief History of Time";
 }
 else if (genre === "history") {
 recommendation = "Recommended Book: Long Walk to Freedom";
 }
 else if (genre === "fantasy") {
 recommendation = "Recommended Book: Harry Potter";
 }
 else {
 recommendation = "Please select a genre.";
 }
 // Display recommendation
 document.getElementById("result").innerHTML = recommendation;
}