
$(document).ready(function() {
    $('#btn').click(function() {
        // Apply a jQuery UI effect to the heading
        $('#heading').effect('bounce', { times: 3, distance: 40 }, 500);
    });

    $('#sub1').draggable({axis: "x"});
    $('#sub2').draggable({axis: "y"});
    $('#sub3').draggable({containment: "#main"});

});
