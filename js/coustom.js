// // // var a = 25, b = 3;
// // // a = 34;
// // // a++

// // // //console.log(! a==b || b==="3" && !b==3 || a==24)

// // // //console.log((num % 2 !== 0) ? " odd" : " even")
// // // /*
// // // var num = Number(prompt("Enter your age"))

// // // console.log(
// // //     (num >= 18)
// // //         ? "eligibal for driving"
// // //         : "you have to wait for " + (18 - num) + " years"
// // // );
// // // */


// // /*var num = Number(prompt("Enter your any integer" ))

// // if (num >= 0){
// //     if ( num === 0){
// //         console.log("number is neutral")
// //     }else {
// //         console.log("number is positive")

// //     }
// // }else{
// //     console.log("number is negative")
// // }*/

// // /*var num = Number (prompt("Enter your birth year"))
// // if (num<=2025 ){
// //     if (num === 2025){
// //         console.log("welcome to earth")
// //     }
// //     else{
// //     console.log("you are " + (2025 - num) + " year old" )
// // }
// // }
// // else {
// //     console.log("you are not availabe on earth! sorry. Meet you after " + (num - 2025) + " years")
// // }*/

// // var value = prompt(" enter your name")
// // switch (value) {
// //     case "admin":
// //          document.writeln(" Welcome,Admin");
// //         break;
// //     case "user":
// //        document.writeln("welcome, User");
// //         break;                                                                 
// //     default:
// //         document.writeln("Welcome," + value);
// // }

// var num = Number( prompt("Enter base number "));
// var a = Number(prompt("Enter power"));
// var result = 1;
// var i = 1;
// while(i <= a){
//     result *= num;
//         i++ ;

// }
// console.log(result);


// function name(user) {
//     console.log("bhad mai jao " + user)

// }
// function input(a) {
//     const take = prompt("enter your name")
//     a(take)

// }
// input(name)

// var a = prompt("enter your name")
// var b = Number(prompt("enter your score"))
// function score(name){
//     if(b >= 100){
//         name(" won the match")
//     }else{
//         name("  lose | better luck next time")
// }
// }
// function result(message){

//     console.log(a +  message)

// }
// score(result)

// function reverseString(str){
//     let reversed="";
//     for(let i=str.length-1; i>=0;i--){
//         reversed += str[i];
//     }
// }
// let original = prompt("enter string");
// let result = reverseString(original);
// console.log(result)


// call function


// function reverseString(str) {
//     let reversed = "";
//     for (let i = str.length - 1; i >= 0; i--) {
//         reversed += str[i];
//     }
// }

// // Calling the function
// function call(calling) {
//     let str1 = prompt("Enter a string to reverse:");
//     // let result = reverseString(original);
//     console.log("Reversed string:", reversed);
// }



/*============= dark mode light mode ================= */

var body = document.body;
// var span = document.getElementsByTagName("span")
function themeHandler() {

  // var span1 = span.getAttribute("class");


  let theme = body.getAttribute("data-bs-theme");
  let newtheme = theme === "light" ? "dark" : "light";
  body.setAttribute("data-bs-theme", newtheme
  );



  var icon = document.getElementById("iconchange");
  if (theme === "light") {
    icon.classList.remove("fa-sun")
    icon.classList.add("fa-moon")

  } else {
    icon.classList.remove("fa-moon")
    icon.classList.add("fa-sun")
  }
  // body.setAttribute("data-bs-theme","dark");
}






// ================ slider =================

var images = [
  "img/w-3.jpg",
  "img/w-8.jpg",
  "img/w-10.jpg",
  "img/w-11.jpg"
];
let index = 0;
function showImage() {
  document.getElementById("slider").src = images[index]
}

function nextSlideHandler() {
  index = (index + 1) % images.length;
  showImage()

}
function previousSlide() {
  index = (index - 1 + images.length) % images.length;
  showImage();
}
//      let form = document.getElementById("formId");
// function clickHandler(){
//   form.innerHTML= `
//     <form class="d-flex formId flex-column
//  align-items-center justify-content-center" action="">
//       <input type="text" class="bg-light" placeholder="Enter your name">
//       <textarea class="bg-light" placeholder="Enter your name" rows="5" id=""></textarea>
//     </form>
//   `;
// }
let form = document.getElementById("formContainer");
let button = document.getElementById("formBtn");
function clickHandler() {
  button.remove();

  form.innerHTML = `
        <form class="d-flex flex-column align-items-center justify-content-center p-3">
          <input type="text" class="bg-white mb-2" placeholder="Enter your name">
          <textarea class="mb-2 bg-white" placeholder="Enter your message" rows="5"></textarea>
          <button type="submit" class="btn">Submit</button>
        </form>
      `;

}




  function openHandler() {
            newWindow = window.open("")
            newWindow.document.title = "login page"
            newWindow.document.write(`<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <title>ThemeChanger</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-LN+7fdVzj6u52u30Kp6M/trliBMCMKTyK833zpbD+pXdCLuTusPj697FH4R/5mcr" crossorigin="anonymous">


    <style>
        h1,
        h2 {
            color: antiquewhite;
            text-shadow: 1px -1px 4px #111;
        }

        .container {
            background: linear-gradient(to bottom right, rgb(219, 197, 179), peachpuff, rgb(214, 175, 142));
        }

        input {
            width: 250px;
            border-radius: 5px;
            border: none;
            height: 40px;
            padding: 3px;
        }

        input::placeholder {
            color: rgb(221, 204, 182);
            text-shadow: 0px 0px 2px #c7c4c4;


        }

        .container {
            position: relative;
            overflow-x: hidden;
        }

        a {
            text-decoration: none;
        }

        button {
            color: white !important;
            background-color: peachpuff !important;
            padding: 5px 10px !important;
            width: 130px;
            box-shadow: 0px 0px 3px #333;
            text-shadow: 0px 0px 2px #c7c4c4;

        }

        .overlay {
            background-color: peachpuff;
            position: absolute;
            top: 0px;
            left: 0px;
            width: 710px;
            overflow: hidden;
            height: 570px;
            transition: left 0.8s ease-in-out;
            animation: trnslate 2s ease-in 1;
        }

      


        .overlay img {
            height: 100%;
        }
    </style>
</head>

<body>

  



    <div id="overlay" class="container d-flex align-items-centern justify-content-center border w-100 m-1 mx-5">
        <form action="">
            <div class="form-container  d-flex gap-5 align-items-baseline m-4 justify-content-center"
                style="width: fit-content;">
                <div class="overlay"> <img src="../img/chess-FAEBD7.svg" height="528px" alt=""></div>
                <div class=" sign-up d-flex flex-column w-40 gap-4 m-5 p-3">

                    <h2>Sign-up here</h2>

                    <div class="d-flex gap-5">
                        <input onfocus="inputHandler(this)" type="text" placeholder="Enter your name">
                        <input onfocus="inputHandler(this)" type="email" placeholder="Enter your email">
                    </div>
                    <div class="d-flex gap-5">
                        <input onfocus="inputHandler(this)" type="password" placeholder="Create password">
                        <input onfocus="inputHandler(this)" type="password" placeholder="Comfirm password">
                    </div>
                    <div class="d-flex gap-5">
                        <input onfocus="inputHandler(this)" type="tel" max="10" min="10"
                            placeholder="Enter your mobile no.">
                        <button class="btn">
                            Submit
                        </button>
                    </div>
                    <div>

                        <span onclick="positionHandler()"> do you already have account <button class="btn">log
                                in</button> </span>
                    </div>

                </div>
                <div class="login-page gap-4 w-40 m-5 pe-5 p-3">


                    <div class="sign-up d-flex flex-column gap-4">
                        <h2>log-in here</h2>
                        <div class="d-flex justify-content-center align-items-center flex-column gap-5">
                            <input onfocus="inputHandler(this)" type="text" placeholder="Enter your username">
                            <input onfocus="inputHandler(this)" type="password" placeholder="Enter your password">
                            <button class="btn">
                                login
                            </button>
                            <div>

                                <span onclick="leftPositionHandler()">
                                    don't have account,
                                    <button class="btn">Sign-up</button>
                                </span>

                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </form>
    </div>
    <script>






        function inputHandler(el) {
            el.style.boxShadow = "2px 2px 4px #e1efd6, -2px -2px 4px #e1efd6";
            el.style.border = "none";
            el.style.outline = "none";
        }

      
        function leftPositionHandler() {
            document.querySelector(".overlay").style.left = "730px";
        }

        function positionHandler() {
            document.querySelector(".overlay").style.left = "0px";
        }
    </script>
</body>

</html>`)
        }