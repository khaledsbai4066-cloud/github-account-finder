

//DOM ELEMENTS
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");

const profile_container=document.getElementById("profile-container")
const profileName = document.getElementById("name");
const username = document.getElementById("username");
const profileimg=document.getElementById("user-profileimg")
const bio = document.getElementById("bio");
const Location = document.getElementById("location");
const joinedDate = document.getElementById("joined-date");
const profileLink = document.getElementById("profile-link");

const followers = document.getElementById("following-users");
const following = document.getElementById("following-number");
const repositoriesCount = document.getElementById("repos-number");

const company = document.getElementById("company");
const website = document.getElementById("website");
const twitter = document.getElementById("twitter");

const reposlist = document.getElementById("repos-list");
const reposContainer = document.querySelector(".repos-container");

const loadingRepos = document.querySelector(".loading-repos");


const errorContainer = document.querySelector(".error-container");
const errorMessage = document.getElementById("error-message");

searchButton.addEventListener("click",searchuser)
document.addEventListener("keypress",(e) =>{
    if(e.key === "Enter") searchuser()
})

async function searchuser(){
    
    const username=searchInput.value.trim()
    if(username === ""){ 
        alert("please enter a valid username")
        return 
    }
    try{
        errorContainer.classList.add("hidden")
        profile_container.classList.add("hidden")
        const response=await fetch(`https://api.github.com/users/${username}`)
        const data=await response.json()
        console.log(`here is the user data`,data)
        if(response.ok) {
            displayuser(data)
            displayrepos(data)
        }
    }
    catch(error){
        profile_container.classList.remove("hidden")
        errorContainer.classList.remove("hidden")
        errorMessage.textContent=error.message
    }
}
function displayuser(user){
    errorContainer.classList.add("hidden")
    profile_container.classList.remove("hidden")
    profileimg.src=user.avatar_url
    profileName.textContent=user.login
    username.textContent=`@${user.name}`
    bio.innerHTML=`<p id="bio"><i class="fas fa-quote-left"></i>${user.bio ? user.bio :`No bio yet`}</p>`
    Location.textContent=user.location ? user.location :`Not specefied`
    joinedDate.textContent=user.created_at ? formateDATE(user.created_at) : `Not specefied`
    profileLink.href=`https://github.com/${user.login}`
    followers.textContent=user.followers
    following.textContent=user.following
    repositoriesCount.textContent=user.public_repos
    company.textContent=user.company ? user.company :"Not specefied"
    website.innerHTML=`<a href="${user.blog.startsWith("https:// || http://") ? user.blog : `https://${user.blog}`}"  id="website" target="_blank">${user.blog ? user.blog : "No website"}</a>`
    twitter.innerHTML=`<a href="${user.blog.startsWith("https://x || http://x") ? user.twitter : `https://x/${user.twitter}`}"   id="twitter" target="_blank">${user.twitter ? user.twitter : "No twitter"}</a>`

}
function formateDATE(date){
    const dateObject = new Date(date);
    return dateObject.toLocaleDateString("en-US",{
        day:"numeric",
        month:"long",
        year:"numeric"
    })
}
async function  displayrepos(data){ 
    loadingRepos.classList.remove("hidden")
    
    try{
        const response= await fetch(data.repos_url )
        const repos=await response.json()
        
        if(repos.length == 0){
            return
        }
        reposlist.innerHTML=""
        repos.forEach((repo) => {
        const iconcolors={
            HTML : "html",
            CSS : "css",
            JavaScript : "javascript",
            Python : "Python"
        }
        const languagesnames={
            HTML : "html",
            CSS : "css",
            JavaScript : "js",
            Python : "Py"
        }
            reposlist.innerHTML+=`<div class="repo">
                                        <div class="repo-name">
                                            <i class="fas fa-code-branch"></i>
                                            <a href="${repo.url}" target="_blank">${repo.name}</a>
                                        </div>
                                        <p id="repo-description"><i class="fas fa-comment"></i>${repo.description ? repo.description : `no description`}</p>
                                        <div class="repo-inf">
                                            <p><i id="${iconcolors[repo.language] ? iconcolors[repo.language] : "other" }" class="fas fa-circle"></i><span id="repo-type">${languagesnames[repo.language] ? languagesnames[repo.language] : repo.language}</span></p>
                                            <p><i id="${repo.stargazers_count >0 ? "pos" : "neg"}" class="fas fa-star"></i> <span id="repo-stars">${repo.stargazers_count}</span></p>
                                            <p><i class="fas fa-code-branch"></i> <span id="repo-forks">${repo.forks_count}</span>Forks</p>
                                            <p><i class="fas fa-clock"></i> <span id="repo-date">${formateDATE(repo.created_at)}</span></p>
                                        </div>
                                </div>`
        });
        loadingRepos.classList.add("hidden")
        

    }
    catch(error){
        errorContainer.classList.remove("hidden")
        errorMessage.textContent=error
    }
}

searchInput.value=`khaledsbai4066-cloud`
searchuser()
