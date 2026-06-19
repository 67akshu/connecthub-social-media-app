let currentUser =
localStorage.getItem("currentUser");

let posts =
JSON.parse(localStorage.getItem("posts")) || [];

if(currentUser){
    showApp();
}

function login(){

    const username =
    document.getElementById("username").value;

    if(!username){
        alert("Enter Username");
        return;
    }

    localStorage.setItem(
        "currentUser",
        username
    );

    currentUser = username;

    showApp();
}

function showApp(){

    document.getElementById(
"welcome"
).innerHTML =
`
👋 Welcome, ${currentUser}
<br>
<span style="font-size:14px;color:gray;">
Followers: ${Math.floor(Math.random()*500)}
 | Following: ${Math.floor(Math.random()*300)}
</span>
`;
    renderPosts();
}

function logout(){

    localStorage.removeItem(
        "currentUser"
    );

    location.reload();
}

function createPost(){

    const content =
    document.getElementById(
        "postContent"
    ).value;

    if(!content){
        alert("Write something");
        return;
    }

    const post = {

        id:Date.now(),

        user:currentUser,

        content:content,

        likes:0,

        comments:[]
    };

    posts.unshift(post);

    savePosts();

    document.getElementById(
        "postContent"
    ).value="";

    renderPosts();
}

function likePost(id){

    const post =
    posts.find(p=>p.id===id);

    post.likes++;

    savePosts();

    renderPosts();
}

function addComment(id){

    const input =
    document.getElementById(
        "comment-"+id
    );

    const text = input.value;

    if(!text) return;

    const post =
    posts.find(p=>p.id===id);

    post.comments.push({

        user:currentUser,

        text:text

    });

    savePosts();

    renderPosts();
}

function deletePost(id){

    posts =
    posts.filter(
        p=>p.id!==id
    );

    savePosts();

    renderPosts();
}

function savePosts(){

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );
}

function renderPosts(){

    let html="";

    posts.forEach(post=>{

        let commentsHTML="";

        post.comments.forEach(c=>{

            commentsHTML += `
            <div class="comment">
            <b>${c.user}</b>:
            ${c.text}
            </div>
            `;
        });

        html += `
<div class="post">

<div class="post-header">

<div class="avatar">
${post.user.charAt(0).toUpperCase()}
</div>

<div class="username">
${post.user}
</div>

</div>

<p>${post.content}</p>

            <button
            onclick="likePost(${post.id})">

            Like (${post.likes})

            </button>

            <button
            onclick="deletePost(${post.id})">

            Delete

            </button>

            <br><br>

            <input
            id="comment-${post.id}"
            placeholder="Write comment">

            <button
            onclick="addComment(${post.id})">

            Comment

            </button>

            ${commentsHTML}

        </div>
        `;
    });

    document.getElementById(
        "posts"
    ).innerHTML = html;
}