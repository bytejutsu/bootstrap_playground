
$(document).ready(function() {
    $('#btn').click(function() {
        // Apply a jQuery UI effect to the heading
        $('#heading').effect('bounce', { times: 3, distance: 40 }, 500);
    });

    $('#box').draggable();

});
