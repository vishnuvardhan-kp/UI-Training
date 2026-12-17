$(document).ready(function () {
    // Render Video Section
    function renderVideo(videoData) {
        console.log(videoData);
        const fragment = document.createDocumentFragment();
        const profile = $(".profile");
        const video = $(".video-container");
        
        const profileElement = $(`
            <p> ${videoData.media.profilename} </p>
            <img src="${videoData.media.profilelogo}" alt = 'Profile' class="profile-logo"/>
        `);
        fragment.append(...profileElement.toArray());
        profile.append(fragment);
        
        const videoElement = $(`
            <video controls autoplay muted loop aria-label = 'Sun setting under the sea' >
                <source src="${videoData.media.video}" type="video/mp4">
            </video>
            <section class="video-description">
                <p class="title"> ${videoData.bookInfo.title} </p>
                <p> ${videoData.bookInfo.description} </p> 
            </section>
        `)
        fragment.append(...videoElement.toArray());
        video.append(fragment);
    }
    
    // Render Comment and Image Section
    function renderComment(commentData) {
        console.log(commentData);
        const fragment = document.createDocumentFragment();
        const comment = $(".comment-container");
        const image = $(".image-section");
        
        $.each(commentData.comments, function(index, value) {
            const commentElement = $(`
                <section class="comments">
                    <img src="${value.profileImage}" alt="${value.username} profile" class="profile-logo"/>
                    <section class="comment">
                        <p class="title username"> ${value.username} </p>
                        <p> ${value.comment} </p>
                    </section>
                </section>
            `)
            fragment.append(...commentElement.toArray());
        })
        comment.append(fragment);
        
        $.each(commentData.sidebarImages, function(index, value) {
            const imageElement = $(`
                <img src="${value}" alt="Book cover ${index+1}"/>
            `)
            fragment.append(imageElement[0]);
        })
        image.append(fragment);
    }
    
    // Request Video Data
    const videoRequest = $.ajax({
        url : "https://www.myjsons.com/v/42755465",
        method : "GET",
        dataType : "json",
        timeout : 10000,
        
        beforeSend: function() {
            console.log("Data Fetching...");
        }
    });
    
    // Request Comment and Image Data
    const commentRequest = $.ajax({
        url : "https://www.myjsons.com/v/3b5e5466",
        method : "GET",
        dataType : "json",
        timeout : 10000,

        beforeSend: function() {
            console.log("Data Fetching...");
        }
    });

    $.when(videoRequest,commentRequest) 
        .done(function(videoData,commentData) {
            const video = videoData[0];
            const comment = commentData[0];

            renderVideo(video);
            renderComment(comment);
    })
    
    .fail(function(xhr, status, error) {
        console.log("Request failed");
        console.log("Status: ",status);
        console.log("Error: ",error);
        
        // Display Error message 
        $(".container").html(`
            <section class="error-message">
                <h2> Something went wrong. </h2>
                <p> Unable to load the content. Please try again later.</p>
            </section>
        `)
    })

    .always(function() {
        $(".spinner-overlay").hide();
    })
});