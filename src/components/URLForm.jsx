import React, { useState } from "react";
import urlDatabase from "../data";

export default function URLForm({ setShortUrl }) {
    const [longUrl, setLongUrl] = useState("");
    const [customAlias, setCustomAlias] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!longUrl.trim()) {
            alert("Please enter a URL");
            return;
        }

        const alias = customAlias.trim() || Math.random().toString(36).substring(2, 7);

        urlDatabase[alias] = longUrl;

        setShortUrl(`https://short.ly/${alias}`);

        setLongUrl("");
        setCustomAlias("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter long URL..."
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
            />

            <br /><br />

            <input
                type="text"
                placeholder="Custom alias (optional)"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
            />

            <button type="submit">Shorten URL</button>
        </form>
    );
}
