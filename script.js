let streamInterval;
let chart;

let events = []

let activeStudents = new Map()

let sessionAttendance = {
Session1:0,
Session2:0,
Session3:0
}

let deviceUsage = {
Mobile:0,
Laptop:0,
Tablet:0
}


window.onload = function(){

chart = new Chart(document.getElementById("chart"),{

type:"bar",

data:{
labels:["Session1","Session2","Session3"],
datasets:[{
label:"Attendance",
backgroundColor:["#ff7a18","#4facfe","#43e97b"],
data:[0,0,0]
}]
}

})

// LOCAL STORAGE SE EVENTS LOAD

let savedEvents = JSON.parse(localStorage.getItem("events")) || []

savedEvents.forEach(e=>{
processEvent(e)
})

updateClock()

}


function updateChart(){

chart.data.datasets[0].data=[
sessionAttendance.Session1,
sessionAttendance.Session2,
sessionAttendance.Session3
]

chart.update()

}


function randomDevice(){

let d=["Mobile","Laptop","Tablet"]

return d[Math.floor(Math.random()*3)]

}


function processEvent(event){

events.push(event)

if(event.eventType==="LOGIN"){

activeStudents.set(event.studentId,event)

sessionAttendance[event.sessionId]++

deviceUsage[event.deviceId]++

}

else{

activeStudents.delete(event.studentId)

}

updateDashboard()

addActivity()

updateChart()

}


function studentPortalLogin(){

let id=document.getElementById("studentId").value

if(id===""){

alert("Enter Student ID")

return

}

let sessions=["Session1","Session2","Session3"]

let session=sessions[Math.floor(Math.random()*3)]

let event={

timestamp:Date.now(),

studentId:id,

sessionId:session,

eventType:"LOGIN",

deviceId:randomDevice()

}

processEvent(event)

showStudentPortal(id,session)

}


function showStudentPortal(id,session){

let names=["Gaurav Dubey","Abhishek Pal","Abhinav Tiwari","Rohit Kumar","Sneha Patel"]

let name=names[Math.floor(Math.random()*names.length)]

let attendance=Math.floor(Math.random()*40)+60

document.getElementById("portal").style.display="block"

document.getElementById("profile").innerHTML=

"ID : "+id+
"<br>Name : "+name+
"<br>Department : Computer Science"

document.getElementById("attendance").innerText=attendance+" %"

document.getElementById("session").innerText=session

document.getElementById("device").innerText=randomDevice()

}


function loginStudent(){

let student=document.getElementById("studentId").value

let session=document.getElementById("sessionSelect").value

let event={

timestamp:Date.now(),

studentId:student,

sessionId:session,

eventType:"LOGIN",

deviceId:randomDevice()

}

processEvent(event)

}


function logoutStudent(){

let student=document.getElementById("studentId").value

let session=document.getElementById("sessionSelect").value

let event={

timestamp:Date.now(),

studentId:student,

sessionId:session,

eventType:"LOGOUT",

deviceId:"Laptop"

}

processEvent(event)

}


function updateDashboard(){

document.getElementById("activeCount").innerText=activeStudents.size

document.getElementById("eventCount").innerText=events.length

renderStudents()

renderDevices()

showTopSession()

}


function renderStudents(){

let list=document.getElementById("activeStudents")

list.innerHTML=""

activeStudents.forEach((v,k)=>{

let li=document.createElement("li")

li.innerText=k+" ("+v.sessionId+")"

list.appendChild(li)

})

}


function renderDevices(){

let d=document.getElementById("deviceUsage")

d.innerHTML=""

for(let device in deviceUsage){

let li=document.createElement("li")

li.innerText=device+" : "+deviceUsage[device]

d.appendChild(li)

}

}


function addActivity(){

let now=Date.now()

let list=document.getElementById("activity")

list.innerHTML=""

events
.filter(e=>now-e.timestamp<=300000)
.slice(-10)
.reverse()

.forEach(e=>{

let li=document.createElement("li")

li.innerText=e.studentId+" "+e.eventType+" "+e.sessionId

list.appendChild(li)

})

}


function showTopSession(){

let top=Object.keys(sessionAttendance).reduce((a,b)=>

sessionAttendance[a]>sessionAttendance[b]?a:b

)

document.getElementById("topSession").innerText=top

}


function simulateEvents(){

let sessions=["Session1","Session2","Session3"]

for(let i=1;i<=1000;i++){

let event={

timestamp:Date.now(),

studentId:"STU"+Math.floor(Math.random()*500),

sessionId:sessions[Math.floor(Math.random()*3)],

eventType:Math.random()>0.5?"LOGIN":"LOGOUT",

deviceId:randomDevice()

}

processEvent(event)

}

}


function autoStream(){

if(streamInterval) return

let sessions=["Session1","Session2","Session3"]

streamInterval=setInterval(()=>{

let event={

timestamp:Date.now(),

studentId:"STU"+Math.floor(Math.random()*500),

sessionId:sessions[Math.floor(Math.random()*3)],

eventType:Math.random()>0.5?"LOGIN":"LOGOUT",

deviceId:randomDevice()

}

processEvent(event)

},1000)

}


function stopStream(){

clearInterval(streamInterval)

streamInterval=null

}


function updateClock(){

let now=new Date()

let clock=document.getElementById("clock")

if(clock){

clock.innerText=now.toLocaleTimeString()

}

}

setInterval(updateClock,1000)



function searchStudent(){

let id=document.getElementById("searchStudent").value.trim()

if(id===""){

alert("Enter Student ID")

return

}

let student=demoStudents[id]

let names=["Gaurav Dubey","Abhishek Pal","Abhinav Tiwari","Rohit Kumar","Sneha Patel","Arjun Mehta"]

let sessions=["Session1","Session2","Session3"]

let devices=["Mobile","Laptop","Tablet"]

if(!student){

student={

name:names[Math.floor(Math.random()*names.length)],

session:sessions[Math.floor(Math.random()*sessions.length)],

attendance:(Math.floor(Math.random()*40)+60)+"%",

status:Math.random()>0.5?"Active":"Offline",

device:devices[Math.floor(Math.random()*devices.length)],

history:[

"LOGIN - "+sessions[Math.floor(Math.random()*3)],

"VIEW ATTENDANCE",

"CHECK SESSION",

"LOGOUT"

]

}

}

document.getElementById("studentDetails").innerHTML=

"Student ID : "+id+
"<br>Name : "+student.name+
"<br>Session : "+student.session+
"<br>Attendance : "+student.attendance+
"<br>Status : "+student.status

let list=document.getElementById("studentHistory")

list.innerHTML=""

student.history.forEach(h=>{

let li=document.createElement("li")

li.innerText=h

list.appendChild(li)

})

}



let demoStudents={

42969:{
name:"Gaurav Dubey",
session:"Session1",
attendance:"95%",
status:"Active",
history:[
"LOGIN - Session1",
"LOGOUT - Session1",
"LOGIN - Session1"
]
},

42846:{
name:"Abhishek Pal",
session:"Session2",
attendance:"78%",
status:"Offline",
history:[
"LOGIN - Session2",
"LOGOUT - Session2"
]
},

44014:{
name:"Abhinav Tiwari",
session:"Session3",
attendance:"92%",
status:"Active",
history:[
"LOGIN - Session3",
"LOGIN - Session3"
]
}

}