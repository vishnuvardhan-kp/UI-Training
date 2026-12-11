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
        const element = $("<div>")
            .addClass("color")
            .attr("data-color", color)
            .css("background-color", color);
        fragment.append(element[0]);
    });
    
    $(".color-container").append(fragment);
}