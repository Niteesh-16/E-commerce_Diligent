import arcjet,{ tokenBucket, shield, detectBot} from "@arcjet/node";

import "dotenv/config"; // same as import dotenv from "dotenv"; dotenv.config();


// Initialize Arcjet 

export const aj = arcjet({
    key: process.env.ARCJET_KEY,// Your Arcjet API key
    characteristics:["ip.src"], // Characteristics to use for rate limiting and bot detection
    rules:[
        //SHIELD protects your application from sql injection, cross-site scripting (XSS), and other common web attacks.
        shield({ mode:"LIVE"}),
        detectBot({mode:"LIVE",
            //block all bots except for those in the allowlist
            allow:[
                "CATEGORY:SEARCH_ENGINES", // Allow search engine bots
            ]

        }), // Detects bots and malicious traffic

        //RATE_LIMITING
        tokenBucket({
            mode: "LIVE", // Use LIVE mode for production
            refillRate: 5, // Refill rate per second
            interval:10,
            capacity: 10 // Maximum number of requests allowed
        }),     
    ]
});