var text = ["Database Administrator", "Web Application Developer", "Data Architect", "Freelance"];
var counter = 0;
var elem = $("#jobs");
setInterval(change, 2000);
function change() {
    elem.fadeOut(function(){
        elem.html(text[counter]);
        counter++;
        if(counter >= text.length) { counter = 0; }
        elem.fadeIn();
    });
}