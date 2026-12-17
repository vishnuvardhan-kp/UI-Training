import {getDate, displayColors, displayPopUp} from './common.js';

$(document).ready(function() {

    displayColors();
    displayContent();
    // Navigate to previous page
    $(".back-btn").on("click", resetValues);
    $(".delete-btn").css("visibility","visible");

    
    function resetValues() {
        localStorage.removeItem("selectedcard");
        window.location.href = `index.html`;
    }

    // Display the Cards
    function displayContent() {
        const card = JSON.parse(localStorage.getItem("selectedcard"));
        if (!card) {
            window.location.href = "index.html";
            return;
        }
        const container = $(".container");
        const img = card.url ? `<img class = "card-img" src="${card.url}"/>` : "";
        
        const content = `
            <div class="card-header">
                <span id="color-indicator"></span>
                <div class="card-title">
                    <h2> ${card.title} </h2>
                    <p> ${card.date} </p>
                </div>
            </div>
            
            <div class="card-content">
                ${img}
                <p class="content"> ${card.content} </p>
            </div>
        `
        container.html(content);
        // Indication of Selected color in card header
        $("#color-indicator").css("background-color", card.color);
    }
    
    // Delete the card
    $(".delete-btn").on("click" ,() => {
        displayPopUp("Are you sure want to delete this art?", "delete");
    })
    
    // Confirmation delete button
    $(".pop-up").on("click", ".confirm-delete", () => {
        filterCards();
        resetValues();
    })

    // Display Colors in Note panel
    $(".color-container").on("click", ".color", function() {
        $(".color.selected").removeClass("selected");
        $(this).addClass("selected");
    });

    // Remove the Selected card
    function filterCards() {
        const card = JSON.parse(localStorage.getItem("selectedcard"));
        const notes = JSON.parse(localStorage.getItem("notes"));
        const filtered = notes.filter(note => note.id !== card.id);
        localStorage.setItem("notes",JSON.stringify(filtered));
    }

    // Edit the card
    $(".edit-btn").on("click", () => {

        $(".overlay, .note-panel").addClass("active");
        const card = JSON.parse(localStorage.getItem("selectedcard"));
        $("#title").val(`${card.title}`);
        $("#url").val(`${card.url}`);
        $("#content").val(`${card.content}`);
        $(".color.selected").removeClass("selected");
        $(`.color[data-color="${card.color}"]`).addClass("selected");
        setInitalValues();
    })

    // Adding the card after editing
    $("#note-form").on("submit", function(e) {

        e.preventDefault();
        console.log("Edit form submitted");
        filterCards();

        const card = JSON.parse(localStorage.getItem("selectedcard"));
        const notes = JSON.parse(localStorage.getItem("notes"));

        const note = {
            id: card.id,
            title: $("#title").val().trim(),
            date: getDate(),
            url : $("#url").val().trim(),
            content: $("#content").val().trim(),
            color: $(".color.selected").data("color")
        }

        notes.unshift(note);
        localStorage.setItem("notes",JSON.stringify(notes));
        resetValues();
    })

})