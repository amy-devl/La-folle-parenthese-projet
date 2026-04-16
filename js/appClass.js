/* appClass.js
   JavaScript-only solution: inject views from internal templates when opened locally (file://)
   Works without modifying HTML. Handles clicks on menu links and toggles image descriptions.
*/

(function () {
    'use strict';

    const INTERNAL_VIEWS = {
        'accueil': `
            <section class="article">
                <h2>La Classe</h2>
                <p>Au voisinage du petit port de pêche de la ville de Mèze, le Club "La folle parenthèse" de l'année en toute convivialité.</p>
                <p>Notre équipe vous permettra de profiter pleinement de vos vacances dans ce cadre d'exception. Sur les bords du Bassin de Thau, d'une superficie de 2 Ha entièrement clôturé, le village est composé de 60 maisonnettes de 2 à 7 personnes en rez-de-chaussée ou en étage avec vue imprenable sur la mer, ainsi que 8 chambres entièrement rénovées de 2 à 4 personnes.</p>
                <p>Site d'une grande tranquillité, complètement sécurisé avec portillons électriques, accès direct à la mer (plage sous surveillance) et centre-ville à 5 minutes.</p>
                <p>Parking véhicule à l'intérieur du centre.</p>
            </section>
            <section class="products">
                <div class="product-card">
                    <div class="product-image">
                        <img id="img1" src="public/images/420-281.jpg" alt="Vue de la mer">
                        <a class="lien" id="PlusDetail1" href="#">Description</a>
                    </div>
                    <div id="imgDescription1" class="product-info">
                        <h5>Description de l'image :</h5>
                        <h4>Vue de la mer</h4>
                    </div>
                </div>
                <div class="product-card">
                    <div class="product-image">
                        <img id="img2" src="public/images/420-280.jpg" alt="Vue de la piscine">
                        <a class="lien" id="PlusDetail2" href="#">Description</a>
                    </div>
                    <div id="imgDescription2" class="product-info">
                        <h5>Description de l'image :</h5>
                        <h4>Vue de la Piscine</h4>
                    </div>
                </div>
                <div class="product-card">
                    <div class="product-image">
                        <img id="img3" src="public/images/chambre-2-personnes0.jpg" alt="Chambre 2 personnes">
                        <a class="lien" id="PlusDetail3" href="#">Description</a>
                    </div>
                    <div id="imgDescription3" class="product-info">
                        <h5>Description de l'image :</h5>
                        <h4>Vue de la Chambre 2 Personnes</h4>
                    </div>
                </div>
            </section>
        `,
        'presentation': `
            <section class="article">
                <p>Au voisinage du petit port de pêche de la ville de Mèze, le Club "La folle parenthèse" de l'année en toute convivialité.</p>
                <p>Notre équipe vous permettra de profiter pleinement de vos vacances dans ce cadre d'exception. Sur les bords du Bassin de Thau, d'une superficie de 2 Ha entièrement clôturé, le village est composé de 60 maisonnettes de 2 à 7 personnes en rez-de-chaussée ou en étage avec vue imprenable sur la mer, ainsi que 8 chambres entièrement rénovées de 2 à 4 personnes.</p>
                <p>Site d'une grande tranquillité, complètement sécurisé avec portillons électriques, accès direct à la mer (plage sous surveillance) et centre-ville à 5 minutes.</p>
                <p>Parking véhicule à l'intérieur du centre.</p>
            </section>
            <section class="article">
                <p>Ouvert toute l'année, nous vous proposons différentes formules :</p>
                <ul>
                    <li>La location</li>
                    <li>La demi-pension</li>
                    <li>La pension complète</li>
                </ul>
                <p>Vous pouvez opter pour forfait semaine ou un séjour à la nuitée hors saison.</p>
            </section>
        `,
        'formules': `
            <section class="article">
                <p>Ouvert toute l'année nous vous proposons différentes formules :</p>
                <ul>
                    <li>La location</li>
                    <li>La demi-pension</li>
                    <li>La pension complète</li>
                </ul>
                <p>Vous pouvez opter pour forfait semaine ou un séjour à nuitée hors saison.</p>
            </section>
            <section class="container">
                <h1>OBTENEZ UN DEVIS DE LOCATION</h1>
                <form class="my-form">
                    <label for="txtNbJours">NB jours de location</label>
                    <input class="ligne" type="number" id="txtNbJours">
                    <label for="lstTypeChambre">Type de chambre</label>
                    <select class="ligne" id="lstTypeChambre">
                    </select>
                    <br>
                    <input class="btn" type="submit" id="btnCalcul">
                </form>
                <ul id="reponse"></ul>
            </section>
        `,
        'prestations': `
            <section class="article">
                <p>Des prestations adaptées à vos besoins :</p>
                <ul>
                    <li>Vacances, séjours familles</li>
                    <li>Séjours groupes</li>
                    <li>Séminaires, séminaires team building</li>
                    <li>Journée d'étude</li>
                    <li>Repas d'affaires</li>
                    <li>Assemblées générales</li>
                    <li>Formations</li>
                    <li>Salles de réunion</li>
                    <li>Banquets</li>
                    <li>Dîners améliorés</li>
                    <li>Réunions de famille</li>
                    <li>Stages</li>
                    <li>Compétitions sportives</li>
                    <li>Week-end et courts séjours</li>
                </ul>
            </section>
        `,
        'equipe': `
            <section class="article">
                <div>
                    <p>Vous souhaitez intégrer une entreprise dynamique ayant le sens des valeurs, du travail en équipe, de la relation clients et de l'efficacité, alors n'hésitez pas rejoignez nous vite.<br>A très bientôt au sein de notre équipe !</p>
                </div>
            </section>
        `,
        'candidature': `
            <section class="container">
                <h1>Votre candidature</h1>
                <form action="#" method="post" class="my-form">
                    <label for="nom">Nom :</label>
                    <input class="ligne" type="text" id="nom" name="nom" placeholder="Votre nom"/>
                    <label for="prenom">Prénom :</label>
                    <input class="ligne" type="text" id="prenom" name="prenom" placeholder="Votre prénom"/>
                    <label for="tel">Téléphone :</label>
                    <input class="ligne" type="tel" id="tel" name="tel" placeholder="Le téléphone de contact"/>
                    <label for="email">Courriel :</label>
                    <input class="ligne" type="email" id="email" name="email" placeholder="Le courriel de contact"/>
                    <label for="site">URL :</label>
                    <input class="ligne" type="text" id="site" name="site" placeholder="Adresse de votre portefeuille de compétences"/>
                    <label for="cv">Transmettre votre CV :</label>
                    <input class="ligne" type="file" id="cv" name="cv"/><br/>
                    <input class="btn" type="submit" id="candidature" value="Envoyer votre candidature">
                </form>
            </section>
        `,
        'simulation': `
            <section class="container">
                <form class="my-form" id="simuler">
                    <label for="datedeb">Date début de séjour :</label>
                    <input id="datedeb" type="date" name="datedeb" placeholder="Date début de séjour"/>
                    <label for="nbjrs">Nombre de jours de location :</label>
                    <input type="number" id="nbjrs" name="nbjrs" value="1" min="1" placeholder="Nombre de jours de location">
                    <label for="chambre">Choisissez le type de chambre</label>
                    <select id="chambre" name="chambre">
                    </select>
                    <input class="btn"  type="submit" value="Simuler" id="button"/>
                </form>
            </section>
            <div id="saison"></div>
        `
    };
    
    const CHAMBRES_FALLBACK = {
        "Chambre simple": 65,
        "Chambre double": 75,
        "Chambre triple": 90
    };
    const CHAMBRES_SAISON_FALLBACK = {
        "Basse Saison": {
            "Chambre simple": 65,
            "Chambre double": 75,
            "Chambre triple": 90
        },
        "Haute Saison": {
            "Chambre simple": 75,
            "Chambre double": 85,
            "Chambre triple": 105
        }
    };

    class Product {
        constructor(link) {
            this.link = link;
            this.infoId = (link && link.id) ? link.id.replace('PlusDetail', 'imgDescription') : null;
            this.infoEl = this.infoId ? document.getElementById(this.infoId) : null;
            this.hideInfo();
            this.bind();
        }

        hideInfo() {
            if (this.infoEl) this.infoEl.style.display = 'none';
        }

        bind() {
            if (!this.link) return;
            this.link.addEventListener('click', (e) => {
                e.preventDefault();
                if (!this.infoEl) return;
                this.infoEl.style.display = (this.infoEl.style.display === 'none' || !this.infoEl.style.display) ? 'block' : 'none';
            });
        }
    }

    class App {
        constructor() {
            this.contentSelector = 'section.contenu';
            this.navSelector = 'a.nav';
        }

        init() {
            this.attachNavHandlers();
            this.showDemoDate();
            // Load accueil by default
            this.showView('accueil');
        }

        attachNavHandlers() {
            const navLinks = document.querySelectorAll(this.navSelector);
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    let href = link.getAttribute('href') || '';
                    // Extract view name (last part)
                    const name = href.split('/').pop().replace('.html', '') || 'accueil';
                    this.showView(name);
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                });
            });
        }

        showView(name) {
            const contentEl = document.querySelector(this.contentSelector);
            if (!contentEl) return;

            // If internal view exists, use it immediately (works for file://)
            if (INTERNAL_VIEWS[name]) {
                contentEl.innerHTML = INTERNAL_VIEWS[name];
                this.initProductHandlers();
                this.initViewHandlers(name);
                return;
            }

            // Otherwise try to fetch the view (when served from a server)
            const url = `./views/${name}.html`;
            fetch(url)
                .then(resp => {
                    if (!resp.ok) throw new Error(resp.status + ' ' + resp.statusText);
                    return resp.text();
                })
                .then(html => {
                    // fix paths like ../public/ -> public/
                    html = html.replace(/src=\"\.\.\/public\//g, 'src="public/');
                    html = html.replace(/href=\"\.\.\/public\//g, 'href="public/');
                    contentEl.innerHTML = html;
                    this.initProductHandlers();
                    this.initViewHandlers(name);
                })
                .catch(err => {
                    contentEl.innerHTML = `<p style="color:darkred">Impossible de charger la vue ${name}: ${err.message}</p>`;
                    console.error('Failed to load view', err);
                });
        }

        initProductHandlers() {
            const infoEls = document.querySelectorAll('.product-info');
            infoEls.forEach(i => i.style.display = 'none');
            const links = document.querySelectorAll('a.lien[id^="PlusDetail"]');
            links.forEach(l => new Product(l));
        }

        // Initialize handlers specific to views (forms, selects, etc.)
        initViewHandlers(name) {
            if (name === 'formules') {
                const select = document.getElementById('lstTypeChambre');
                const form = document.querySelector('.my-form');
                const reponse = document.getElementById('reponse');

                function populate(data) {
                    if (!select) return;
                    select.innerHTML = '';
                    Object.keys(data).forEach(key => {
                        const opt = document.createElement('option');
                        opt.value = data[key];
                        opt.textContent = key + ' — ' + data[key] + ' € / nuit';
                        select.appendChild(opt);
                    });
                }

                // Try fetching the JSON; fallback to embedded data on failure
                fetch('./model/chambre.json')
                    .then(resp => {
                        if (!resp.ok) throw new Error(resp.statusText);
                        return resp.json();
                    })
                    .then(json => populate(json))
                    .catch(err => {
                        console.warn('Fetch chambre.json failed, using fallback', err);
                        populate(CHAMBRES_FALLBACK);
                    });

                if (form) {
                    form.addEventListener('submit', (e) => {
                        e.preventDefault();
                        const nb = parseInt(document.getElementById('txtNbJours').value, 10) || 0;
                        const price = parseFloat(select.value) || 0;
                        const total = nb * price;
                        if (reponse) {
                            reponse.innerHTML = '';
                            const li = document.createElement('li');
                            li.textContent = `Montant à payer : ${total.toFixed(2)} € (${nb} nuitées à ${price} €)`;
                            reponse.appendChild(li);
                        }
                    });
                }
            }
            if (name === 'candidature') {
                const contentEl = document.querySelector(this.contentSelector);
                const form = contentEl ? contentEl.querySelector('.my-form') : document.querySelector('.my-form');
                if (!form) return;
                // remove previous result if any
                const existing = contentEl.querySelector('.candidature-result');
                if (existing) existing.remove();
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const emailInput = form.querySelector('#email') || form.querySelector('input[name="email"]');
                    const email = emailInput ? emailInput.value.trim() : '';
                    let result = contentEl.querySelector('.candidature-result');
                    if (!result) {
                        result = document.createElement('div');
                        result.className = 'candidature-result';
                        result.style.marginTop = '12px';
                        result.style.padding = '8px';
                        result.style.background = '#f0f8ff';
                        result.style.border = '1px solid #cce';
                        form.parentNode.appendChild(result);
                    }
                    if (email) {
                        result.textContent = `Email reçu : ${email}`;
                    } else {
                        result.textContent = 'Aucun email fourni.';
                    }
                });
            }
            if (name === 'simulation') {
                const select = document.getElementById('chambre');
                const form = document.getElementById('simuler');
                const saisonDiv = document.getElementById('saison');

                function populateSeason(data) {
                    if (!select) return;
                    select.innerHTML = '';
                    Object.keys(data).forEach(season => {
                        const optgroup = document.createElement('optgroup');
                        optgroup.label = season;
                        const rooms = data[season];
                        Object.keys(rooms).forEach(room => {
                            const opt = document.createElement('option');
                            opt.value = JSON.stringify({ price: rooms[room], season: season, room: room });
                            opt.textContent = `${room} — ${rooms[room]} € / nuit`;
                            optgroup.appendChild(opt);
                        });
                        select.appendChild(optgroup);
                    });
                }

                fetch('./model/chambreSaison.json')
                    .then(resp => {
                        if (!resp.ok) throw new Error(resp.statusText);
                        return resp.json();
                    })
                    .then(json => populateSeason(json))
                    .catch(err => {
                        console.warn('Fetch chambreSaison.json failed, using fallback', err);
                        populateSeason(CHAMBRES_SAISON_FALLBACK);
                    });

                if (form) {
                    form.addEventListener('submit', (e) => {
                        e.preventDefault();
                        const nb = parseInt(document.getElementById('nbjrs').value, 10) || 0;
                        const opt = select.options[select.selectedIndex];
                        if (!opt) return;
                        let meta;
                        try { meta = JSON.parse(opt.value); } catch (err) { meta = { price: parseFloat(opt.value) || 0, season: '' }; }
                        const total = nb * meta.price;
                        if (saisonDiv) {
                            saisonDiv.innerHTML = `<p>Formule: ${meta.season} — Montant à payer : ${total.toFixed(2)} € (${nb} nuitées à ${meta.price} €)</p>`;
                        }
                    });
                }
            }
        }

        showDemoDate() {
            const demo = document.getElementById('demo');
            if (!demo) return;
            const now = new Date();
            demo.textContent = now.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        const app = new App();
        app.init();
    });

})();


