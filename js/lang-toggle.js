(function () {
  var toggleBtn = document.getElementById('lang-toggle');
  var introEl = document.getElementById('about-intro');
  var extraEl = document.getElementById('about-extra');
  var currentLang = 'de';

  var strings = {
    navHome: { de: 'Start', en: 'Home' },
    navAbout: { de: 'Über mich', en: 'About' },
    navPublications: { de: 'Publikationen', en: 'Publications' },
    navContact: { de: 'Kontakt', en: 'Contact' },
    availability: { de: 'Im Studium aktiv', en: 'Studying at RWTH Aachen' },
    greeting: { de: 'Hallo, ich bin Silas', en: "Hi, I'm Silas" },
    role: { de: 'Student der Elektrotechnik und Informationstechnik', en: 'Electrical Engineering and Information Technology student' },
    heroText: { de: 'Ich beschäftige mich mit Technologie, innovativen Lösungen und nachhaltigen Energietechnologien.', en: 'I am interested in technology, innovative solutions, and sustainable energy technologies.' },
    moreAbout: { de: 'Mehr über mich', en: 'About me' },
    viewPublications: { de: 'Publikationen ansehen', en: 'View publications' },
    location: { de: 'RWTH Aachen, Deutschland', en: 'RWTH Aachen, Germany' },
    aboutTitle: { de: 'Neugierig, technikbegeistert und praxisorientiert', en: 'Curious, technology-driven, and practical' },
    studyLabel: { de: 'Studium', en: 'Studies' },
    studyValue: { de: 'Elektrotechnik und Informationstechnik', en: 'Electrical Engineering and Information Technology' },
    universityLabel: { de: 'Universität', en: 'University' },
    interestsLabel: { de: 'Schwerpunkte', en: 'Interests' },
    publicationsTitle: { de: 'Ausgewählte Publikationen', en: 'Selected Publications' },
    source: { de: 'Quelle', en: 'Source' },
    blog: { de: 'Blog', en: 'Blog' },
    contactTitle: { de: 'Lass uns vernetzen', en: "Let's connect" },
    contactText: { de: 'Du erreichst mich über LinkedIn oder GitHub.', en: 'You can reach me through LinkedIn or GitHub.' }
  };

  var aboutText = {
    en: [
      "Hey! My name is Silas, I'm 23 years old and currently studying Electrical Engineering and Information Technology at RWTH Aachen University. I've always been fascinated by technology, logic, and innovative solutions that continue to drive me in my academic and personal life. My educational journey started in Düsseldorf and took me through Kempen and Mülheim, where I completed my A-levels (Abitur) in 2023, leading to my current studies at RWTH Aachen University. During this time, I gained valuable practical experience through several internships, both in technical and hands-on roles. My most recent internship at Quest One, where I worked in production, further deepened my interest in sustainable energy technologies.",
      "Outside of university, I enjoy staying active and creative. I completed training as a school paramedic, play guitar, go jogging, and enjoy programming in my free time, mostly in C++, Python, or MATLAB. I consider myself curious, open-minded, and passionate about engineering. I'm always eager to apply what I've learned in real-world settings and to keep developing both professionally and personally."
    ],
    de: [
      'Hallo! Mein Name ist Silas, ich bin 23 Jahre alt und studiere derzeit Elektrotechnik und Informationstechnik an der RWTH Aachen. Schon immer habe ich mich für Technologie, Logik und innovative Lösungen begeistert, Leidenschaften, die mich in meinem Studium und Privatleben weiter antreiben. Mein Bildungsweg begann in Düsseldorf und führte mich über Kempen und Mülheim, wo ich 2023 mein Abitur abgeschlossen habe. Während der Schulzeit sammelte ich wertvolle praktische Erfahrungen in mehreren Praktika, sowohl in technischen als auch in handwerklichen Bereichen. Mein letztes Praktikum bei Quest One in der Produktion hat mein Interesse an nachhaltigen Energietechnologien weiter vertieft.',
      'Außerhalb der Universität bleibe ich gerne aktiv und kreativ. Ich habe eine Ausbildung zum Schulsanitäter absolviert, spiele Gitarre, jogge und programmiere in meiner Freizeit meist in C++, Python oder MATLAB. Ich sehe mich als neugierig, aufgeschlossen und ingenieurbegeistert. Ich bin stets bestrebt, das Gelernte in der Praxis anzuwenden und mich sowohl beruflich als auch persönlich weiterzuentwickeln.'
    ]
  };

  function render() {
    var elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(function (element) {
      var key = element.getAttribute('data-i18n');
      if (strings[key]) {
        element.textContent = strings[key][currentLang];
      }
    });

    introEl.textContent = aboutText[currentLang][0];
    extraEl.textContent = aboutText[currentLang][1];
    introEl.setAttribute('lang', currentLang);
    extraEl.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('lang', currentLang);
    toggleBtn.textContent = currentLang === 'en' ? 'DE' : 'EN';
    toggleBtn.setAttribute('aria-label', currentLang === 'en' ? 'Auf Deutsch anzeigen' : 'Show in English');
  }

  toggleBtn.addEventListener('click', function () {
    currentLang = currentLang === 'en' ? 'de' : 'en';
    render();
  });

  render();
})();
