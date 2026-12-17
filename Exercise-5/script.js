import {getDate, displayColors, displayPopUp, setInitialValues} from "./common.js"

$(document).ready( function(){
    let cardCount = 10;
    displayColors();
    displayCard();

    
    // Create and add notes
    $(".new-btn").on("click", () => {
        clearfields();
        $(".color.selected").removeClass("selected");
        let lastColor = JSON.parse(localStorage.getItem("lastselectedcolor"));
        if(lastColor) {
            $(`.color[data-color="${lastColor}"]`).addClass('selected');
        }
        $(".overlay, .note-panel").addClass("active");
        setInitialValues();
    })
    
    // Delete the cards
    $(".delete-btn").on("click", () => {
        const notes = JSON.parse(localStorage.getItem("notes"));
        if(notes.length > 0) {
            displayPopUp("Are you sure want to delete all arts?");
        }
    })

    // Confirmation button
    $(".pop-up").on("click", ".confirm-delete", () => {
        $(".overlay, .pop-up").removeClass("active");
        localStorage.removeItem("notes");
        cardCount = 10;
        displayCard();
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

        if(!note.title || !note.content) {
            alert("Title and Content cannot be empty");
            return;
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
        $(".overlay, .note-panel").removeClass("active");
    })

    // Clear input Field
    function clearfields() {
        $("#title").val("");
        $("#url").val("");
        $("#content").val("");
    }

    // Display the Cards
    function displayCard() {
        const container = $(".card-container");
        container.empty();
        let notes = JSON.parse(localStorage.getItem("notes")) || [];
        let visibleNotes = notes.slice(0,cardCount);

        if(cardCount >= notes.length) {
            $(".load-button").hide();
        } else {
            $(".load-button").show();
        }

        // Empty container message
        if(notes.length == 0) {
            $(".delete-btn").css("visibility","hidden");
            container.html(`
                <div class="empty-msg">
                    <img src="./assets/empty-state.png" alt="Empty container"/>
                    <p>Notes you add appear here</p>
                </div>
            `)
            return;
        } else {
            $(".delete-btn").css("visibility","visible");
        }

        const fragment = document.createDocumentFragment();
        visibleNotes.forEach(note => {
            const image = note.url ? `<img src="${note.url} "/>` : "";
            const contentClass = note.url ? "content has-img" : "content no-img";
            
            const card = $(`
                <div class="card" data-id="${note.id}"> 
                    <h3>${note.title}</h3>
                    <p class="day">${note.date}</p>
                    ${image}
                    <p class="${contentClass}">${note.content}</p>
                </div>
            `);
            fragment.append(card[0]);
        });
        container.append(fragment);
    }

    // Load More cards
    $(".load-btn").on("click", () => {
        cardCount += 10;
        displayCard();
    })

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