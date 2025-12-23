// Project-1
// Author: Dylan Burnham
// Date: 2025-03-16

// Server setup
const express = require("express");
const server = express();
const port = 3000;

// Getting data from file
const listings = require("./data/listings");

// Middleware
server.use(express.static("public"));
server.set("view engine", "ejs");

// Make server listen on port
server.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});

// get route for neighborhood
server.get("/:neighborhood", (request, response) => {
    // get neighborhood from the params in the url
    const { neighborhood } = request.params;

    // get query from the url to determine sorting type if there is one
    const { sort } = request.query;

    // get the listings for the neighbourhood based on the location provided by the url
    const listingsForNeighborhood = listings[neighborhood];

    // check if the listings for the neighbourhood are available give the url params
    if (listingsForNeighborhood === undefined) {
        // if not render the not found page
        response.render("notFoundPage");
    } else {
        // Regular expression for all occurences of where a number is not present
        // https://stackoverflow.com/questions/2991901/regular-expression-any-character-that-is-not-a-letter-or-number
        const priceRegex = /[^0-9]/g;
        // Sorting elements based on the query params, includes replace method for replacing a letter in a string
        if (sort === "ascending") {
            listingsForNeighborhood.sort((a, b) => a.price.replace(priceRegex, "") - b.price.replace(priceRegex, ""));
        } else if (sort === "descending") {
            listingsForNeighborhood.sort((a, b) => b.price.replace(priceRegex, "") - a.price.replace(priceRegex, ""));
        }
        // if listings for neighbourhood found render the neighbourhood page and send location and the listings
        response.render("neighborhoodPage", { neighborhood, listingsForNeighborhood });
    }
});

// get route for neighborhood with an id
server.get("/:neighborhood/:id", (request, response) => {
    // get neighborhood and id from the params in the url
    const { neighborhood, id } = request.params;

    // Find the proper listing based off of the id, use of the ? operator for optional chaining to avoid errors
    // Find function might execute regardless on an undefined object if wrong params used which will cause an error
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining
    const listing = listings[neighborhood]?.find((l) => l.id === id);

    // Check if a listing is found or not
    if (listing === undefined) {
        // If not display not found page
        response.render("notFoundPage");
    } else {
        // If so render the listing page and send listing object
        response.render("listingPage", { listing });
    }
});
