function login(){

let id = document.getElementById("studentId").value

if(id===""){
alert("Enter Student ID")
return
}

document.getElementById("portal").style.display="block"


// RANDOM DATA LIST

let names=["Gaurav Dubey","Abhishek Pal","Abhinav Tiwari","Rohit Kumar","Sneha Patel"]

let sessions=["Session1","Session2","Session3"]

let courseSessions=["Data Science","Web Development","AI Basics"]

let devices=["Mobile","Laptop","Tablet"]


// RANDOM VALUES

let randomName=names[Math.floor(Math.random()*names.length)]

let randomSession=sessions[Math.floor(Math.random()*sessions.length)]

let randomCourse=courseSessions[Math.floor(Math.random()*courseSessions.length)]

let randomDevice=devices[Math.floor(Math.random()*devices.length)]

let attendance=Math.floor(Math.random()*40)+60



// ADMIN DASHBOARD KE LIYE EVENT SAVE

let events = JSON.parse(localStorage.getItem("events")) || []

let event = {

timestamp: Date.now(),
studentId: id,
sessionId: randomSession,
eventType: "LOGIN",
deviceId: randomDevice

}

events.push(event)

localStorage.setItem("events",JSON.stringify(events))



// STUDENT PROFILE SHOW

document.getElementById("profile").innerHTML=

"ID : "+id+
"<br>Name : "+randomName+
"<br>Department : Computer Science"


document.getElementById("attendance").innerText=

attendance+" %"


document.getElementById("session").innerText=

randomCourse


document.getElementById("device").innerText=

randomDevice



// ACTIVITY LIST

let activity=document.getElementById("activity")

activity.innerHTML=""

let acts=[

"LOGIN SUCCESSFUL",
"VIEW ATTENDANCE",
"CHECK SESSION DETAILS",
"DOWNLOAD NOTES"

]

acts.forEach(a=>{

let li=document.createElement("li")

li.innerText=a

activity.appendChild(li)

})



// CLASS SCHEDULE

let schedule=document.getElementById("schedule")

schedule.innerHTML=""

let classes=[

"10:00 AM - Data Science",

"12:00 PM - Web Technology",

"2:00 PM - Machine Learning",

"4:00 PM - AI Lab"

]

classes.forEach(c=>{

let li=document.createElement("li")

li.innerText=c

schedule.appendChild(li)

})

}