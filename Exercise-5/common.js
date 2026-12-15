// Generate Today's date
export function getDate() {
    let curDate = new Date();
    return curDate.toLocaleDateString("en-US",{
        month: "short",
        day: "numeric",
        year: "numeric"
    })
}

// Inject color in Note panel
export function displayColors() {
    const colors = [
        "#dc6868",
        "#d29e5a",
        "#6cd346",
        "#5bd79b",
        "#563fbe"
    ];
    
    const fragment = document.createDocumentFragment();
    colors.forEach(color => {
        const element = $("<button>")
            .addClass("color")
            .attr("type","button")
            .attr("data-color", color)
            .css("background-color", color);
        fragment.append(element[0]);
    });
    
    $(".color-container").append(fragment);
}

// Close note panel and pop up
$(document).on("click", ".close-btn, .overlay", function() {
    // Check whether popUp is already open, and disable the note-panel functionalities
    if($(".pop-up").hasClass("active")) {
        return;
    }
    if(hasChanged()) {
        displayPopUp("Are you sure want to discard changes?", "discard");
        return;
    }
    $(".overlay, .note-panel, .pop-up").removeClass("active");
})

// Display PopUp for deletion
export function displayPopUp(message, type) {
    const isDiscard = (type === "discard");

    const popUp = $(".pop-up");
    popUp.html(`
        <div class="pop-up-header">
            <p>${isDiscard ? "CONFIRM DISCARD" : "CONFIRM DELETE"}</p>
            <button type="button" class="popup-close-btn" aria-label="Close Confirmation PopUp">X</button>
        </div>
        <p class="pop-up-content">${message}</p>
        <button type="button" class="btn ${isDiscard ? "confirm-discard" : "confirm-delete"}">
            ${isDiscard ? "DISCARD" : "DELETE"}
        </button>
    `);
    $(".overlay, .pop-up").addClass("active");
}

let initialVal = {};
export function setInitialValues() {
    initialVal = {
        title : $("#title").val().trim(),
        url : $("#url").val().trim(),
        content: $("#content").val().trim(),
        color: $(".color.selected").data("color") || ""
    }
}

// Check the data has been changed
export function hasChanged() {
    const curVal = {
        title : $("#title").val().trim(),
        url : $("#url").val().trim(),
        content: $("#content").val().trim(),
        color: $(".color.selected").data("color") || ""
    }
    return (curVal.title !== initialVal.title) || (curVal.url !== initialVal.url) || 
           (curVal.content !== initialVal.content) || (curVal.color !== initialVal.color);
}

// Close the PopUp using close menu
$(document).on("click", ".popup-close-btn", () => {
    $(".pop-up").removeClass("active");

    if(!$(".note-panel").hasClass("active")) {
        $(".overlay").removeClass("active");
    }
})

// Close PopUp using discard manu
$(document).on("click", ".confirm-discard", () => {
    $("#title, #url, #content").val("");
    $(".color.selected").removeClass("selected");
    $(".pop-up, .overlay, .note-panel").removeClass("active");
})