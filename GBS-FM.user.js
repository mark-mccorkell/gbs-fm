// ==UserScript==
// @name         GBS-FM
// @namespace    http://tampermonkey.net/
// @version      2025-08-24
// @description  JavaScript whiplash
// @author       GoldenAppel
// @match        https://gbs.fm/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=gbs.fm
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Variable to store the song number
    let songNumber = null;

    // Function to detect if the URL contains "/song"
    function checkForSong() {
        const songMatch = window.location.href.match(/\/song\/(\d+)/);
        if (songMatch) {
            songNumber = songMatch[1]; // Store the numerical part in songNumber
            console.log("Detected song number:", songNumber); // For debugging
            addInputBox(); // Call the function to add an input box
        }
    }

    // Function to add an input box replacing the specified <td> element
    function addInputBox() {
        const tds = document.querySelectorAll('td');
        tds.forEach(td => {
            if (td.textContent.startsWith("Nice way not done")) {
                // Create the input box
                const inputBox = document.createElement('input');
                inputBox.type = 'text';
                inputBox.placeholder = 'Enter new value';
                inputBox.value = ''; // You can set a default value if needed

                // Replace the <td> content with the input box
                td.innerHTML = ''; // Clear the <td> content
                td.appendChild(inputBox); // Add the input box
            }
        });
    }

    // Check if the current URL contains "/search"
    if (!window.location.href.includes("/search")) {
        checkForSong(); // Check for "/song" if not a search URL
        return; // Exit if the URL does not contain "/search"
    }

    // Function to update the links
    function updateLinks() {
        // Find all anchor tags starting with "/search"
        const anchors = document.querySelectorAll('a[href^="/search"]');

        anchors.forEach(anchor => {
            // Get the current URL
            const url = new URL(anchor.href, window.location.origin);
            const currentPage = parseInt(url.searchParams.get('page')) || 1; // Default to 1 if not found
            const newPage = Math.max(currentPage - 2, 1); // Decrement page by 2, but not below 1

            // Change the text content of the original anchor
            anchor.textContent = `Next Page (Page ${currentPage})`;

            // Create a new anchor tag
            const newAnchor = document.createElement('a');
            newAnchor.href = `${url.pathname}?page=${newPage}${url.searchParams.toString().replace(/([?&])page=\d*/, '')}`;
            newAnchor.textContent = `Previous Page (Page ${newPage})`;
            newAnchor.style.marginRight = '10px'; // Add some spacing

            // Insert the new anchor before the original anchor
            anchor.parentNode.insertBefore(newAnchor, anchor);
        });
    }

    // Run the functions on page load
    window.addEventListener('load', () => {
        checkForSong(); // Check for "/song" on load
        updateLinks(); // Update links if on a search page
    });
})();