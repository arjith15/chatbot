
function chatbot(input){
 let output ="";
 input = input.toLowerCase();
 if (input === "hello" || input === "hi"){
    output ="hi how can I help you";
 }else if(input.includes("how are you")){
    output ="im doing fine thankyou for asking "; 
 }else if(input.includes("what is your name")){
    output ="my name is jiochat bot"
 }else if(input.includes("network issue")){
    output ="(type any one of the option)  1) slow network 2) no network connected 3) installation 4) uninstallation"  
 }else if(input==="1"){
    output ="our team member will be reach you in 5pm"
 }else if(input==="2"){
    output = "our team member will be reach you in 5pm"
 }else if(input==="3"){
    output = "installation may be in few days "
 }else if(input==="4"){
    output = "uninstallation may be in few days"
 }else{
    output ="sorry i dont understand that. please try again."
 }
 return output;

}

function displayusermessage(hi){
    let chat = document.getElementById("chat")
    let usermessage= document.createElement('div')
    usermessage.classList.add('message')
    usermessage.classList.add('user')
    let uavatar= document.createElement('div')
    uavatar.classList.add('avatar')
    let usertext = document.createElement('div')
    usertext.classList.add('text')
    usertext.innerHTML=hi;
    usermessage.appendChild(uavatar)
    usermessage.appendChild(usertext)   
    chat.appendChild(usermessage)
    chat.scrolltop=chat.scrollHeight;
}


function displaybotmessage(hi){    
    let chat = document.getElementById("chat")
    let botmessage= document.createElement('div')
    botmessage.classList.add('message')
    botmessage.classList.add('bot')
    let bavatar= document.createElement('div')
    bavatar.classList.add('avatar')
    let bottext = document.createElement('div')
    bottext.classList.add('text')
    bottext.innerHTML=hi;
    botmessage.appendChild(bavatar)
    botmessage.appendChild(bottext)   
    chat.appendChild(botmessage)
    chat.scrollTop=chat.scrollHeight;


}

function sendmessage(){
    let input = document.getElementById('input').value;
    if(input){
        displayusermessage(input);
        let output = chatbot(input);
        setTimeout(function(){
            displaybotmessage(output);
        },1000);
        document.getElementById("input").value ="";
    }
}

document.getElementById("button").addEventListener("click", sendmessage);

document.getElementById("input").addEventListener("keypress", function(event){
    if(event.key === "Enter" ){
        sendmessage()
    }
});
