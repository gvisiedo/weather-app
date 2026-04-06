# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the App

No build step required. Open `index.html` directly in a browser. There is no package.json, no Node.js dependency, and no dev server.

## Architecture

Vanilla HTML/CSS/JavaScript single-page app. Three files contain all application logic:

- [index.html](index.html) — Spanish-language UI with a city search input (`btn-buscar`), and a result container (`resultado`) that is hidden by default
- [js/scripts.js](js/scripts.js) — All app logic: DOM selectors, event listeners (button click + Enter key), and `obtenerTiempo()` which calls the OpenWeatherMap API (`/data/2.5/weather`) with metric units and Spanish language, then updates the DOM
- [css/style.css](css/style.css) — Minimal styling; the result div starts hidden and is shown on successful response

## API Key

The OpenWeatherMap API key is hardcoded in [js/scripts.js](js/scripts.js). If you need to change it, it's the `appid` parameter in the fetch URL inside `obtenerTiempo()`.
