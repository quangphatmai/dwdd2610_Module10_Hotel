import { hotelData } from "../data/hotel_data.js";

console.log(hotelData);

// Nav
const hamburgerButton = document.querySelector("#hamburgerButton");
const pageWrapper = document.querySelector("#pageWrapper");

hamburgerButton.addEventListener("click", () => {
    pageWrapper.classList.toggle("moveOver")
    
})


// Dynamically create hotel cards and append to the hotels container

const hotelsContainer = document.querySelector("#hotelsContainer");

hotelData.forEach(hotel => {
    const hotelCard = document.createElement('div')
    hotelCard.classList.add('hotel-card');

    const hotelImage = document.createElement('img');
    hotelImage.src = hotel.hotel_image;
    hotelImage.alt = hotel.hotel_name;

    const hotelName = document.createElement('h2');
    hotelName.textContent = hotel.hotel_name;

    const hotelPhone = document.createElement('a');
    hotelPhone.href = `tel:${hotel.hotel_phone}`;
    hotelPhone.textContent = `Phone: ${hotel.hotel_phone}`;

    const hotelAddress = document.createElement('address');
    hotelAddress.innerHTML = `${hotel.hotel_address[0]}<br>${hotel.hotel_address[1]}`;

    const hotelButton = document.createElement('button');
    hotelButton.type = 'button';
    hotelButton.textContent = 'Learn More';

    hotelCard.appendChild(hotelImage);
    hotelCard.appendChild(hotelName);
    hotelCard.appendChild(hotelPhone);
    hotelCard.appendChild(hotelAddress);
    hotelCard.appendChild(hotelButton);
    hotelsContainer.appendChild(hotelCard);
})