window.MoshavilleData = {
    accommodation: [
        {
            name: "Classic Room",
            category: "OVERNIGHT ACCOMMODATION",
            description: "A comfortable self-catering room for two guests sharing one double bed. Enjoy your own private garden, kitchenette and essential room facilities.",
            capacity: "2 Guests",
            price: null,
            unit: "price to be confirmed",

            amenities: [
                "1 double bed",
                "Private garden",
                "Private bathroom with shower",
                "Hot water",
                "Kitchenette",
                "Fridge and stove",
                "Wi-Fi",
                "Television"
            ],

            images: [
                { label: "Bedroom", placeholder: true },
                { label: "Private Bathroom", placeholder: true },
                { label: "Kitchenette", placeholder: true },
                { label: "Private Garden", placeholder: true }
            ],

            service: "Daily room service",
            cleaningDetails: "Room service is provided daily. Soap and toilet paper are replenished when finished.",

            image: "../images/accommodation/classic-room.jpg",
            bookingLink: "reservations.html?room=Classic%20Room"
        },

        {
            name: "Twin Room",
            category: "OVERNIGHT ACCOMMODATION",
            description: "Comfortable self-catering accommodation with two beds, suitable for families or small groups of up to four guests.",
            capacity: "Up to 4 Guests",
            price: null,
            unit: "price to be confirmed",

            amenities: [
                "2 beds",
                "Private garden",
                "Private bathroom with shower",
                "Hot water",
                "Kitchenette",
                "Fridge and stove",
                "Wi-Fi",
                "Television"
            ],

            images: [
                { label: "Sleeping Area", placeholder: true },
                { label: "Private Bathroom", placeholder: true },
                { label: "Kitchenette", placeholder: true },
                { label: "Private Garden", placeholder: true }
            ],

            service: "Daily room service",
            cleaningDetails: "Room service is provided daily. Soap and toilet paper are replenished when finished.",

            image: "../images/accommodation/twin-room.jpg",
            bookingLink: "reservations.html?room=Twin%20Room"
        },

        {
            name: "Long-Stay Room",
            category: "STAYS OVER 30 DAYS",
            description: "Self-catering accommodation designed for guests staying longer than 30 days, offering essential facilities and a comfortable extended-stay experience.",
            capacity: "Stays Over 30 Days",
            price: null,
            unit: "price to be confirmed",

            amenities: [
                "Furnished accommodation",
                "Private garden",
                "Private bathroom with shower",
                "Hot water",
                "Kitchenette",
                "Fridge and stove",
                "Wi-Fi",
                "Television"
            ],

            images: [
                { label: "Bedroom", placeholder: true },
                { label: "Private Bathroom", placeholder: true },
                { label: "Kitchenette", placeholder: true },
                { label: "Private Garden", placeholder: true }
            ],

            service: "Weekly room service",
            cleaningDetails: "Weekly room service includes room cleaning and bedding changes.",

            image: "../images/accommodation/long-stay-room.jpg",
            bookingLink: "reservations.html?room=Long-Stay%20Room"
        }
    ],

    accommodationPolicies: {
        checkIn: "11:00",
        latestArrival: "20:00",
        checkOut: "11:00",
        breakfast: "Not included",
        mealArrangement: "All accommodation is self-catering.",
        bathroom: "All rooms have private bathrooms with showers and hot water."
    },

    halls: [
        {
            name: "Lapa / Thatch",
            description: "A relaxed event setting for gatherings, celebrations and memorable occasions.",
            image: "../images/events/lapa.jpg",
            bookingLink: "reservations.html?hall=Lapa%20%2F%20Thatch"
        },
        {
            name: "Balcony",
            description: "An elevated setting for intimate gatherings and special occasions.",
            image: "../images/events/balcony.jpg",
            bookingLink: "reservations.html?hall=Balcony"
        },
        {
            name: "Prayer Hall",
            description: "A dedicated venue for prayer meetings and faith gatherings.",
            image: "../images/events/prayer-hall.jpg",
            bookingLink: "reservations.html?hall=Prayer%20Hall"
        },
        {
            name: "Conference Hall",
            description: "A professional setting for meetings, workshops and corporate events.",
            image: "../images/events/conference-hall.jpg",
            bookingLink: "reservations.html?hall=Conference%20Hall"
        },
        {
            name: "Great Hall",
            description: "A spacious venue for larger functions, celebrations and group events.",
            image: "../images/events/great-hall.jpg",
            bookingLink: "reservations.html?hall=Great%20Hall"
        }
    ],

    catering: [
        {
            name: "Kiddies Meal",
            description: "Mince burger, chips, kiddies juice, plus salad or dessert.",
            price: 140,
            unit: "per meal",
            image: "../images/catering/kiddies-meal.jpg"
        },
        {
            name: "Buffet",
            description: "Two meats, two starches, salad and gravy. Book at least one week in advance.",
            price: 200,
            unit: "per person",
            image: "../images/catering/buffet.jpg"
        },
        {
            name: "Braai Meal",
            description: "Meat with one starch and one salad. Choose your meat option.",
            price: null,
            unit: "from R80",
            image: "../images/catering/braai-meal.jpg"
        }
    ],

    braaiPrices: [
        { label: "1 meat", price: 80 },
        { label: "2 meats", price: 130 },
        { label: "3 meats", price: 190 },
        { label: "4 meats", price: 240 }
    ]
};