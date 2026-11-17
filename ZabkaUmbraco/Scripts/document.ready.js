$(document).ready(function () {
    $("img.lazy").lazy({
        bind: "event",
        threshold: 200,
        effect: "fadeIn",
        effectTime: 300
    });
});
