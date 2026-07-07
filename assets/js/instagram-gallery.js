import { getInstagramGallery } from "./instagram.js";

export async function renderInstagramGallery() {

    const container = document.getElementById("instagram-gallery");

    if (!container) return;

    const posts = await getInstagramGallery();

    if (!posts.length) return;

    container.innerHTML = `
        <section class="section">

            <div class="container">

                <div class="section-header text-center">

                    <h2 class="section-title">
                        Follow Us On Instagram
                    </h2>

                    <p class="section-description">
                        Explore our latest boutique collections and customer moments.
                    </p>

                </div>

                <div class="grid grid-4">

                    ${posts.map(post => `

                        <a
                            href="${post.instagramUrl}"
                            target="_blank"
                            rel="noopener"
                            class="image-zoom rounded">

                            <img
                                src="${post.image}"
                                alt="${post.alt}"
                                loading="lazy">

                        </a>

                    `).join("")}

                </div>

            </div>

        </section>
    `;

}