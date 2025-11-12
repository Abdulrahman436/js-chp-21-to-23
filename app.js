
// // ans no 1

// // let firstName = "Abdul"
// // let lastName = "Rahman"
// // let fullName = firstName + " " + lastName

// // console.log(fullName)


// // ans no 2

// let phone = "Sumsung Salaxy S6 Edge Plus"
// console.log("My favorite phone is " + phone)
// console.log("length of string " + phone.length)


// // ans no 3

// let word = "Pakistani"
// let index = word.indexOf("n")
// console.log(word)
// console.log("index of 'n': " + index)


// // ans no 4

// let strings = "Hello World"
// let lastIndex = strings.lastIndexOf("l")
// console.log(strings)
// console.log("index of 'l': " + lastIndex)


// // ans no 5

// let country = "Pakistani"
// let index3 = word.slice(3, 4)
// console.log(index3)


// // ans no 6

// let firstName = "Abdul"
// let lastName = "Rahman"
// let fullName = firstName.concat(" ", lastName)

// console.log("Hello " + fullName)



// // asn no 7

// let city = "Hyderabad"
// let newCity = city.replace("Hyder", "Islam")

// console.log("city " + city)
// console.log("After replace " + newCity);



// // ans no 8

// let msg = "Ali and Sami are best friends and they play circket together."
// console.log(msg)

// let newMsg = msg.replace(/ and /g, " & ")

// console.log(newMsg)



// // ans no 9

// let str = "472";
// let num = Number(str)

// console.log("value " + str + typeof str)
// console.log("value " + num + typeof num)


// // ans no 10

// let userInput = "peanuts"
// console.log(userInput.toUpperCase())


// // ans no 11

// let tittleCase = "javascript"
// let name = tittleCase[0].toUpperCase()+tittleCase.slice(1)
// console.log(name)


// ans no 12

// let num = 35.36;
// let str = num.toString().replace(".","");

// console.log(str)


// // ans no 13

// let userName = prompt("Enter your name");

// for (let i = 0; i < userName.length; i++) {
//   if (userName.charAt(i) == "!" || userName.charAt(i) == "," || userName.charAt(i) == "." || userName.charAt(i) == "@") {
//     console.log("invalid")
//     break;
//   }

//   else {
//   console.log("good");
// }
// }


// ans no 14

let flag = false;
let bakeryItems = ["cake","apple pie","cookie","chips","patties"];
let searchItems = prompt("Enter your bakery item!").toLowerCase()

for (let i = 0 ; i < bakeryItems.length ; i++){
    if(searchItems == bakeryItems[i])
    {
        console.log("Available in our bakery")
        flag = true
        }
}
   if (flag == false){
    console.log("Not available")
   }

 
