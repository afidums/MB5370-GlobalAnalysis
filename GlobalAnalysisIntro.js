// This is a comment (//)
/* use / astericks and astericks slash to make comments that go through multiple lines 

 like this -> */
 
print ('Hello World') // within '' if it is text - it is a string, if it it is numbers then it is called a numeric type (types of data)
print ('Hello World 2')
print ('32') // numeric type data
// everything within '' is printed exactly 

var /*need to include that is is a variable*/ the_answer = 42; // putting the number in a variable you can better remember or tells us what it is/needs 
print(the_answer); // a number so it is numeric data 

var name_1 = 'nick'; //string data 
print(name_1); // semicolon to say this is the end of the command - because lines can go through multiple lines - tells google earth engine when the end of that line's code is 

var cities = ['Brisbane', 'Sydney', 'Adelaide'] // everything within a [] makes it a list 
print (cities)

var cityData = {
  'city': 'Brisbane',
  'coords': [-12.1, 37.7],
  'population': 20000 };
  
print(cityData)

// Get Earth Engine (EE) working 
var a = 1 
var b = 2
print (a+b) // java script 

var c = ee.Number(1) // EE number 
var d = ee.Number(2)

var result = c.add(d) // object first (c) then the function (add) and then thing we are doing (d) - basically saying to c, add d 
print(result)

