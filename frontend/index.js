var users=[
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curr=0;
function toggleUser()
{
    curr=(curr+1)%users.length;
    var username=document.getElementById("name");
    var usergender=document.getElementById("gender");
    var im=document.getElementById("image");
    username.innerHTML=users[curr].name;
    usergender.innerHTML=users[curr].gender;
    im.src=users[curr].image;
}
function randomUser(){
    fetch("https://randomuser.me/api").then(function(res){
        return res.json();
    })
    .then(function(data){
        var username=document.getElementById("name");
        var usergender=document.getElementById("gender");
        var im=document.getElementById("image");
        im.src=data.results[0].picture.large;
        username.innerHTML=data.results[0].name.first+data.results[0].name.last;
        usergender.innerHTML=data.results[0].gender;
    })
    .catch(function(err){
        console.log(err);
    })
}
