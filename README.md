# Muhammed Zain K P · Personal Portfolio

[Visit the portfolio](https://zainkp.github.io/) · [Explore all eight projects](https://zainkp.github.io/#archive) · [Try the Solidity demo](https://zainkp.github.io/#lab)

I’m a computer science student at Yenepoya Institute of Technology, graduating in 2028. This portfolio brings together my work in blockchain, web development and machine learning, from an encrypted inheritance vault to a furniture storefront.

[![Portfolio homepage with an orange sun above layered hills and a forest](docs/homepage.jpg)](https://zainkp.github.io/)

## Try Aevum

What happens when a vault owner misses a check-in? The [interactive demo](https://zainkp.github.io/#lab) runs the compiled [AevumVault Solidity contract](contract/AevumVault.sol) in a temporary Ethereum virtual machine in your browser.

1. Select **Run demo**, then **Claim**. The contract rejects the early claim.
2. Advance **181 days** to enter the grace period.
3. Add **30 days**, then select **Claim** again. The contract records the recovery.

Try **Check in** during the grace period to see how the owner resets the timer. The demo uses no wallet, funds or personal files. Reloading the page clears its state.

## Design and implementation

- **Landscape** — The Canvas API draws the mountain ridges and trees. CSS animates the birds and section transitions, with support for reduced motion.
- **Project galleries** — Swipe through screenshots on mobile, use arrow keys on desktop, or zoom in to inspect the interfaces.
- **Project index** — Filter projects by discipline and follow links to source code, contributions and model evaluation results.

The site uses HTML, CSS and vanilla JavaScript. It loads the EthereumJS demo bundle only when a visitor starts the demo.

## Run locally

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/zainkp/zainkp.github.io.git
cd zainkp.github.io
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/). On Windows, use `py` if `python` is unavailable. The compiled demo is included, so the site needs no build step.

## Deployment

GitHub Pages publishes the repository root from the `main` branch. Edit [index.html](index.html) for content, [styles.css](styles.css) for layout and [projects.js](projects.js) for interactions.
