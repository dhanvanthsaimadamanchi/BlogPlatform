function createPost() {

    let title = document.getElementById("title").value;

    let content = document.getElementById("content").value;

    if (title === "" || content === "") {

        alert("Please fill all fields");

        return;
    }

    let blogContainer = document.getElementById("blogContainer");

    let postDiv = document.createElement("div");

    postDiv.classList.add("blog-post");

    let currentDate = new Date().toLocaleString();

    postDiv.innerHTML = `
        <h2>${title}</h2>

        <p class="date">${currentDate}</p>

        <p>${content}</p>

        <div class="comments-section">

            <h3>Comments</h3>

            <div class="comment-list"></div>

            <div class="comment-input">

                <input type="text"
                       placeholder="Write a comment">

                <button onclick="addComment(this)">
                    Add Comment
                </button>

            </div>

        </div>

        <button class="delete-btn"
                onclick="deletePost(this)">
            Delete Post
        </button>
    `;

    blogContainer.prepend(postDiv);

    document.getElementById("title").value = "";

    document.getElementById("content").value = "";
}

function addComment(button) {

    let input =
        button.previousElementSibling;

    let commentText = input.value;

    if (commentText === "") {

        alert("Enter comment");

        return;
    }

    let commentList =
        button.parentElement.previousElementSibling;

    let commentDiv =
        document.createElement("div");

    commentDiv.classList.add("comment");

    commentDiv.innerText = commentText;

    commentList.appendChild(commentDiv);

    input.value = "";
}

function deletePost(button) {

    button.parentElement.remove();
}