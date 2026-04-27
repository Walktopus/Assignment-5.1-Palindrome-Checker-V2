//This is the primary function of the program
function checker(){
    //this is the variable that triggers the for loop
var loopActivate = 0
//this variable holds the first input
var input1 = document.getElementById("input1").value;
//this holds the second input
var input2 = document.getElementById("input2").value;
//this splits the first input
var revinput = input1.split("");
//this reverses the input
revinput = revinput.reverse();
//this removes the spaces
revinput = revinput.join("");
//this defines the not a palindrome condition
if (revinput != input2)
{
    //displays the result
    document.getElementById("results").innerHTML = "Not a Palindrome";
}
//this defines the is a palindrome condition
else
{
     //displays the result
    document.getElementById("results").innerHTML = "Is a Palinedrome";
}
}
//this function controls the finished button
function loop(){
    //this for loop stays active until the loopactive variable >= 1
for (loopActivate = 0; loopActivate >= 1;)
{
    //this displays the prompt
document.getElementById("loop").innerHTML = "Please type in a word both forward and backward";
}
//this if statement changes the text to say thank you
if(loopActivate >= 1){
    //this changes the display
document.getElementById("loop").innerHTML = "Thank you";
}

}