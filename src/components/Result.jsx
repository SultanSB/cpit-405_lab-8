import React from "react";

export default function Result({ shortUrl }) {
    if (!shortUrl) return null;

    return (
        <div className="result-box">
            <h3>Your Shortened URL</h3>
            <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                {shortUrl}
            </a>
        </div>
    );
}
