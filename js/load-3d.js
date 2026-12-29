// The 3D parts load after the shop itself is ready, and only on the pages that have them,
// so prices and phone numbers never wait for them. async = false keeps the order: the library first.
{
    const scenes = [['k3d-stage', 'js/boiler-3d.js'], ['h3d-stage', 'js/hydrant-3d.js']].filter(([id]) => document.getElementById(id)).map(([, src]) => src);
    if (scenes.length) ['js/three-r128.min.js', ...scenes].forEach((src) => {
        const el = document.createElement('script');
        el.src = src; el.async = false;
        document.body.appendChild(el);
    });
}
