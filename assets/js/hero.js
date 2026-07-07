import { getActiveBanners } from "./banners.js";
import { initializeHeroSlider } from "./hero-slider.js";

export async function renderHero() {

    const container = document.getElementById("hero-section");

    if (!container) return;

    const banners = await getActiveBanners();

    if (!banners.length) return;

    container.innerHTML = `
        <section class="hero">

            <div class="container">

                <div class="hero-slider">

                    ${banners.map((banner, index) => `

                        <article class="hero-slide ${index === 0 ? "active" : ""}">

                            <div class="hero-container">

                                <div class="hero-content">

                                    <span class="hero-subtitle">
                                        ${banner.subtitle}
                                    </span>

                                    <h1 class="hero-title">
                                        ${banner.title}
                                    </h1>

                                    <p class="hero-description">
                                        ${banner.description}
                                    </p>

                                    <div class="hero-actions">

                                        <a
                                            href="${banner.buttonLink}"
                                            class="hero-button hero-button-primary">

                                            ${banner.buttonText}

                                        </a>

                                        <a
                                            href="${banner.secondaryButtonLink}"
                                            class="hero-button hero-button-secondary">

                                            ${banner.secondaryButtonText}

                                        </a>

                                    </div>

                                </div>

                                <div class="hero-image">

                                    <picture>

    <source
        media="(max-width: 767px)"
        srcset="${banner.mobileImage}">

    <img
        src="${banner.image}"
        alt="${banner.title}"
        loading="${index === 0 ? "eager" : "lazy"}">

</picture>

                                </div>

                            </div>

                        </article>

                    `).join("")}

                </div>

            </div>

        </section>
    `;

    initializeHeroSlider();

}