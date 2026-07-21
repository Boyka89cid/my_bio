(function () {
    var SECTION_FILES = [
        'about.html',
        'experience.html',
        'skills.html',
        'education.html',
        'research.html',
        'projects.html',
        'hobbies.html'
    ];

    var content = document.getElementById('page-content');

    Promise.all(
        SECTION_FILES.map(function (file) {
            return fetch(file).then(function (res) {
                if (!res.ok) throw new Error('Failed to load ' + file);
                return res.text();
            });
        })
    )
        .then(function (htmlParts) {
            content.innerHTML = htmlParts.join('\n');
            setupScrollSpy();
        })
        .catch(function (err) {
            content.innerHTML = '<p style="text-align:center;">Could not load page content. Please try again later.</p>';
            console.error(err);
        });

    function setupScrollSpy() {
        var navLinks = document.querySelectorAll('nav a[href^="#"]');
        var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
        if (!('IntersectionObserver' in window) || sections.length === 0) return;

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        navLinks.forEach(function (link) {
                            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
                        });
                    }
                });
            },
            { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
        );

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    var backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();
