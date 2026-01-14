let derece = prompt("temperaturun veziyyeti");

if (derece < 0) {
  console.log("donur");
} else if (derece >= 0 && derece <= 20) {
  console.log("soyuq");
} else if (derece >= 21 && derece <= 35) {
  console.log("isti");
} else if (derece > 36) {
  console.log("cox istidir");
}

