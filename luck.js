document.getElementById('submit').addEventListener('click', function() {
    let random = Math.random();

    if (random < 0.0001) {
        window.location.href = "yes.html";
    } else {
        window.location.href = "no.html";
    }});