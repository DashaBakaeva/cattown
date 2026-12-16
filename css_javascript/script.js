ymaps.ready(init);

function init() {
    var myMap = new ymaps.Map("map", {
        center: [59.9343, 30.3351], // коорд питера
        zoom: 16,
        controls: ['zoomControl', 'fullscreenControl']
    });
    
    var myPlacemark = new ymaps.Placemark([59.9343, 30.3351], {
        hintContent: 'CatTown',
        balloonContent: 'Котокафе CatTown'
    }, {
        preset: 'islands#violetDotIconWithCaption' //фиолетовая метка
    });
    
    myMap.geoObjects.add(myPlacemark);
}


function submitForm() {
    const form = document.querySelector('.contact-form');
    const dialog = document.getElementById('successDialog');
    if (!form.checkValidity()) {
        form.reportValidity();
    } else {
        dialog.showModal();
        form.reset();
    }
}

function closeDialog() {
    const dialog = document.getElementById('successDialog');
    dialog.close();
}

document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.getElementById('successDialog');
    
    dialog.addEventListener('click', function(event) {
        const rect = dialog.getBoundingClientRect();
        const isInDialog = (rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
                             rect.left <= event.clientX && event.clientX <= rect.left + rect.width);
        if (!isInDialog) {
            dialog.close();
        }
    });
});