let percentages = 85;

if (percentages < 0 || percentages > 100) {
    console.log("Invalid percentage");
}
else if (percentages >= 90) {
    console.log("Grade: A");
}
else if (percentages >= 80) {
    console.log("Grade: B");
}
else if (percentages >= 70) {
    console.log("Grade: C");
}
else if (percentages >= 60) {
    console.log("Grade: D");
}
else if (percentages >= 40) {
    console.log("Grade: E");
}
else {
    console.log("Grade: F");
}
