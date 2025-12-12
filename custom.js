 <script>
        document.addEventListener("DOMContentLoaded", () => {

            // 1. ДАНІ
            const banner = {
                title: 'Лізинг',
                breadcrumbs: [
                    { label: 'Головна', link: '/' },
                    { label: 'Лізинг', link: '/leasing' }
                ],
                image: 'https://cdn.prod.website-files.com/68f626a75240e7ab91988113/68ff687eab1eb345f303426d_Avatr-07_2-2048x1138.png'
            };

            // Посилання на DOM-елементи
            const bannerRoot = document.getElementById("hero-banner-root");

            // 2. ФУНКЦІЇ

            /**
             * Ініціалізує банер: створює HTML-розмітку
             */
            function initBanner() {
                // Генеруємо HTML для хлібних крошок
                const breadcrumbsHTML = banner.breadcrumbs.map((crumb, index) => {
                    if (crumb.link) {
                        return `<a href="${crumb.link}">${crumb.label}</a>`;
                    } else {
                        return `<span>${crumb.label}</span>`;
                    }
                }).join('<span>/</span>');

                // Генеруємо HTML для банера
                const bannerHTML = `
                    <div class="banner">
                        <div class="banner-bg" style="background-image: url('${banner.image}')"></div>
                        
                        <div class="banner-content-wrapper">
                            <div class="container">
                                <div class="content-box">
                                    <div class="breadcrumbs">${breadcrumbsHTML}</div>
                                    <h1 class="banner-title">${banner.title}</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                `;

                // Вставляємо згенерований HTML в DOM
                bannerRoot.innerHTML = bannerHTML;
            }

            // 3. ЗАПУСК
            initBanner();

        });
    </script>
