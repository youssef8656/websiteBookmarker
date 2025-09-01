
var siteInputURL=document.getElementById("inputURL");
var siteInputName=document.getElementById("inputName");
var websiteContainer=document.getElementById("container");
var regex = {
                inputURL:/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)/,
                inputName:/^[A-Za-z0-9][A-Za-z0-9]{2,}$/
            }

if(!localStorage.getItem("sites")){
    localStorage.setItem("sites","[]")
}
var sites=JSON.parse(localStorage.getItem("sites"));

display();

function ADDWebsite(){
    var site={
        name:siteInputName.value,
        url:siteInputURL.value
    }
    if(varification(siteInputName)&&varification(siteInputURL)){
        sites.push(site);
        console.log(sites);
        localStorage.setItem("sites",JSON.stringify(sites));
        display();
        clear();
        varification(siteInputURL);
        varification(siteInputName);
    }
}
function varification(that){
    if(that.value==""){
        that.classList.remove("is-invalid");
        that.classList.remove("is-valid");
        return false;
    }
    else if(regex[that.id].test(that.value)){
        that.classList.add("is-valid");
        that.classList.remove("is-invalid");
        return true;
    }
    else{
        that.classList.add("is-invalid");
        that.classList.remove("is-valid");
        return false;
    }
}
function clear(){
    siteInputURL.value='';
    siteInputName.value='';
}
function display(){
    var result=`<table class="w-100 text-center">
                    <thead class="">
                        <tr>
                            <th class="py-3">Index</th>
                            <th>Website Name</th>
                            <th>Visit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody class="border-top ">`;
    for(i=0;i<sites.length;i++){
        result+=`<tr>
                    <td class="py-3">${i+1}</td>
                    <td>${sites[i].name}</td>
                    <td>
                        <a class="btn btn-warning" href="${sites[i].url}" target="blank"><i class="fa-solid fa-eye"></i> Visit</a>
                    </td>
                    <td>
                        <button class="btn btn-warning" onclick="deleteSite(${i})"><i class="fa-solid fa-trash"></i> Delete</button>
                    </td>
                </tr>`
    }
    result+=`   </tbody>
            </table>`;
    container.innerHTML=result;
}

function deleteSite(index){
    sites.splice(index,1);
    localStorage.setItem("sites",JSON.stringify(sites));
    console.log(sites);
    display();
}

// console.log(isValidUrl('https://www.example.com'));