import {getDate, displayColors} from "./common.js"

$(document).ready( function(){

    displayColors();
    displayCard();
    let lastColor = JSON.parse(localStorage.getItem("lastselectedcolor"));
    if(lastColor) {
        $(`.color[data-color="${lastColor}"]`).addClass('selected');
    }
    // Create and add notes
    $(".new-btn").on("click", function() {
        $(".overlay, .note-panel").addClass("active");
    })
    
    // Delete the cards
    $(".delete-btn").on("click", function() {
        localStorage.removeItem("notes");
        displayCard();
    })

    // Close note panel
    $(".close-btn, .overlay").on("click", function() {
        $(".overlay, .note-panel").removeClass("active");
    })

    // Select Color in Note panel
    $(".color-container").on("click", ".color", function() {
        let color = $(this).data("color");
        localStorage.setItem("lastselectedcolor",JSON.stringify(color));
        $(".color.selected").removeClass("selected");
        $(this).addClass("selected");
    });

    // Store notes in LocalStorage
    $("#note-form").on("submit", function(e) {
        e.preventDefault();

        let notes = JSON.parse(localStorage.getItem("notes")) || [];
        let note = {
            id: crypto.randomUUID(),
            title: $("#title").val().trim(),
            date: getDate(),
            url : $("#url").val().trim(),
            content: $("#content").val().trim(),
            color: $(".color.selected").data("color")
        }

        if(!note.color) {
            alert("Please Select color");
            return;
        }

        notes.unshift(note);
        localStorage.setItem("notes",JSON.stringify(notes));
        console.log("Data saved Successfully");
        clearfields();
        displayCard();
    })

    // Clear input Field
    function clearfields() {
        $("#title").val("");
        $("#url").val("");
        $("#content").val("");
    }

    // Display card elements
    function displayCard() {
        const container = $(".card-container");
        container.empty();
        let notes = JSON.parse(localStorage.getItem("notes")) || [];
        const fragment = document.createDocumentFragment();
        notes.forEach(note => {
            const image = note.url ? `<img src="${note.url} "/>` : "";
            const card = $(`
                <div class="card" data-id="${note.id}"> 
                    <h3>${note.title}</h3>
                    <p class="day">${note.date}</p>
                    ${image}
                    <p class="content">${note.content}</p>
                </div>
            `);
            fragment.append(card[0]);
        });
        container.append(fragment);
    }

    // Open the card details
    $(".card-container").on("click",".card",  function() {
        const id = $(this).data("id");
        const notes = JSON.parse(localStorage.getItem("notes"));
        const selectedcard = notes.find(note => note.id == id)
        localStorage.setItem("selectedcard",JSON.stringify(selectedcard));
        if(selectedcard) {
            window.location.href = `details.html`;
        }
    })

})