let userdiv = document.querySelector(".user-box")
let herdiv = document.querySelector(".her-box")
let userinput = document.querySelector("#userinput")
let herinput = document.querySelector("#herinput")
let Usersubmit = document.querySelector("#userbutton")
let hersubmit = document.querySelector("#herbutton")


Usersubmit.addEventListener("click",(dets)=>{
userdiv.innerHTML += "<li style='text-align:right;color:blue'>"+userinput.value+"</li>"
herdiv.innerHTML +="<li style = 'color:green;'>"+userinput.value+"</li>"
userinput.value = ""

})

hersubmit.addEventListener("click",() =>{
    herdiv.innerHTML += "<li style='text-align:right; color:blue;'>"+herinput.value+"</li>"
   userdiv.innerHTML += "<li style = 'color:green;'>"+herinput.value+"</li>" 
 herinput.value = ""
  


})