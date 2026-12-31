<?php
$base = 'https://api.mahdiyasser.com';
$repo = 'https://github.com/Mahdiyasser/api';
$apis = [
    'player' => [
        'name' => 'Media Player',
        'icon' => 'fa-circle-play',
        'text' => 'Turns any video element into a themed player with chapters.',
        'usage' => [
            'v1' => '<video src="video.mp4" class="vetrom-media-selected"></video>',
            'v2' => '<video src="video.mp4" class="vetrom-media"></video>',
        ],
        'features' => [
            'v1' => ['Chapters on the timeline', 'Playback speed menu', 'Thumbnail previews', 'Keyboard and touch controls', 'Fullscreen'],
            'v2' => ['Dark, light and auto themes', 'Any accent color', 'Multiple quality sources', 'Subtitles and captions', 'Chapters', 'Resumes where you stopped', 'Secure context menu'],
        ],
    ],
    'gallery' => [
        'name' => 'Gallery',
        'icon' => 'fa-images',
        'text' => 'Turns images and videos into a swipeable carousel with a lightbox.',
        'usage' => [
            'v1' => '<div class="vetrom-gallery"><img src="photo.jpg" alt=""></div>',
            'v2' => '<div class="vetrom-gallery-auto-blue" id="photos"><img src="photo.jpg" alt=""></div>',
        ],
        'features' => [
            'v1' => ['Images and videos', 'Swipeable slides', 'Lightbox', 'Matches your page background', 'CSS variable theming'],
            'v2' => ['Dark, light and auto themes', 'Video in the lightbox', 'RTL support', 'Keyboard navigation', 'Picks up new galleries automatically', 'Right-click protection'],
        ],
    ],
    'code' => [
        'name' => 'Code Engine',
        'icon' => 'fa-code',
        'text' => 'Styles code blocks with custom colors, hover effects and a copy button.',
        'usage' => [
            'v1' => '<div class="vetrom-codeblock" id="_1e293b-copy"><pre><code>Hello</code></pre></div>',
        ],
        'features' => [
            'v1' => ['Automatic text contrast', 'Copy button, always or on hover', 'Hover colors', 'Softens very bright backgrounds', 'Styles new blocks automatically'],
        ],
    ],
];

$steps = [
    ['fa-file-code', 'Add the script', 'Copy the script tag of the API you want into the head or body of your page.'],
    ['fa-wand-magic-sparkles', 'Add the class', 'Put the matching class on your video, gallery or code block.'],
    ['fa-rocket', 'Done', 'The script finds the element and builds the interface by itself.'],
];

$shortcuts = [
    'Media Player' => [
        'F' => 'Fullscreen',
        'M' => 'Mute',
        'J or Left' => 'Skip back',
        'L or Right' => 'Skip forward',
        'Up and Down' => 'Volume',
    ],
    'Gallery Lightbox' => [
        'Left and Right' => 'Previous and next',
        'Escape' => 'Close',
    ],
];

$faq = [
    'Are the APIs free?' => 'Yes. They are released under the MIT License, so you can use, change and share them as long as you keep the license notice.',
    'Do I need to install anything?' => 'No. There is no package or build step, only a script tag.',
    'Which version should I use?' => 'Use the newest one for a new project. Older versions stay available so existing sites keep working.',
    'Can I use the player inside the gallery?' => 'Yes. Include the player script and give the video inside the gallery the player class.',
    'Where is the full documentation?' => 'Every version has its own documentation page, linked next to its script tag.',
];

foreach ($apis as $slug => &$api) {
    $versions = array_map('basename', glob(__DIR__ . "/$slug/v*", GLOB_ONLYDIR) ?: []);
    natsort($versions);
    $api['versions'] = array_reverse($versions);
}
unset($api);
$total = array_sum(array_map(fn(array $api): int => count($api['versions']), $apis));

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mahdi Yasser | VetroM APIs</title>
    <meta name="description" content="Free front-end APIs by Mahdi Yasser and VetroM: media player, gallery and code engine.">
    <link rel="icon" href="vetrom.png" type="image/png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
    <style>
        :root {
            --bg: #05040d;
            --card: #0e0c1d;
            --line: #252140;
            --text: #eef0ff;
            --muted: #a3a3c2;
            --violet: #a855f7;
            --cyan: #22d3ee;
            --gradient: linear-gradient(120deg, var(--violet), var(--cyan));
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-padding-top: 92px; -webkit-text-size-adjust: 100%; }
        ::selection { background: var(--violet); color: #fff; }
        ::-webkit-scrollbar { width: 12px; height: 8px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { border: 2px solid var(--bg); border-radius: 99px; background: linear-gradient(var(--violet), var(--cyan)); }
        ::-webkit-scrollbar-thumb:hover { background: var(--cyan); }
        @supports not selector(::-webkit-scrollbar) {
            * { scrollbar-width: thin; scrollbar-color: var(--violet) var(--bg); }
        }
        body {
            min-height: 100vh;
            font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: var(--text);
            background: radial-gradient(ellipse 100% 700px at top, #1c1145, var(--bg)) no-repeat var(--bg);
        }
        a { color: inherit; text-decoration: none; }
        ul { list-style: none; }
        .wrap { margin-inline: auto; }
        nav { position: sticky; top: 12px; z-index: 2; margin: 12px auto 0; border: 1px solid var(--line); border-radius: 18px; background: rgba(14, 12, 29, .88); backdrop-filter: blur(14px); }
        nav > div { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 60px; padding: 8px; }
        nav strong { display: flex; align-items: center; gap: 10px; padding-left: 12px; }
        nav img { width: 32px; height: 32px; border-radius: 50%; }
        .links { display: flex; gap: 24px; padding-right: 12px; color: var(--muted); }
        .links a { display: flex; align-items: center; gap: 8px; transition: color .2s; }
        .links a:hover, .links a.active { color: var(--cyan); }
        .menu { display: none; }
        .progress { position: absolute; left: 18px; right: 18px; bottom: -1px; height: 2px; background: var(--gradient); transform-origin: left; transform: scaleX(0); }
        .avatars { display: flex; justify-content: center; gap: 20px; }
        .avatars a { aspect-ratio: 1; padding: 3px; border-radius: 50%; background: var(--gradient); transition: transform .25s; }
        .avatars img { display: block; width: 100%; height: 100%; border-radius: 50%; object-fit: cover; background: #000; }
        h1 { line-height: 1.12; }
        h1 span { background: linear-gradient(90deg, var(--violet), var(--cyan), var(--violet)) 0 0 / 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; }
        header p { max-width: 520px; margin-block: 16px 28px; text-wrap: balance; color: var(--muted); }
        .actions { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; max-width: 420px; }
        .button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 13px 12px;
            border: 1px solid var(--line);
            border-radius: 10px;
            font-weight: 600;
            transition: border-color .2s, transform .2s, box-shadow .2s;
        }
        .primary { border-color: transparent; background: var(--gradient); color: var(--bg); }
        .stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); max-width: 640px; padding: 16px 0; border: 1px solid var(--line); border-radius: 18px; background: var(--card); color: var(--muted); line-height: 1.3; text-align: center; }
        .stats li { padding-inline: 4px; }
        .stats li + li { border-left: 1px solid var(--line); }
        .stats b { display: block; margin-bottom: 2px; color: var(--text); font-size: 1.7rem; }
        main { display: grid; grid-template-columns: minmax(0, 1fr); }
        section { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
        section > h2 { text-align: center; font-size: 1.8rem; }
        section > h2::after { content: ''; display: block; width: 48px; height: 4px; margin: 8px auto 4px; border-radius: 99px; background: var(--gradient); }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 20px; }
        article, #faq details { padding: 28px; border: 1px solid var(--line); border-radius: 16px; background: var(--card); transition: border-color .25s, transform .25s, box-shadow .25s; }
        h3 { display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 1.25rem; }
        h3 i { color: var(--violet); }
        #apis article, .steps article { text-align: center; }
        #apis h3, .steps h3 { flex-direction: column; }
        #apis h3 i.fa-solid, .steps h3 i.fa-solid { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 16px; background: linear-gradient(135deg, rgba(168, 85, 247, .25), rgba(34, 211, 238, .2)); color: var(--text); }
        article > p, #faq p { color: var(--muted); }
        summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; font-weight: 600; list-style: none; }
        summary::-webkit-details-marker { display: none; }
        summary > i { color: var(--cyan); transition: rotate .35s ease; }
        .version summary { justify-content: center; pointer-events: none; }
        .version summary > i, .version summary small { display: none; }
        .tag { padding: 2px 12px; border: 1px solid var(--violet); border-radius: 99px; font-size: .8rem; font-weight: 700; }
        .docs { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; margin-top: 14px; border-radius: 12px; background: var(--gradient); color: var(--bg); font-weight: 600; }
        .features { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin-top: 12px; color: var(--muted); font-size: .85rem; line-height: 1.35; text-align: center; }
        .features li { display: grid; place-content: center; min-height: 52px; padding: 8px; border: 1px solid var(--line); border-radius: 12px; }
        .features li:last-child:nth-child(odd) { grid-column: 1 / -1; }
                .snippet { display: flex; align-items: center; gap: 12px; margin-top: 12px; padding: 8px 8px 8px 14px; border-radius: 12px; background: var(--bg); text-align: left; }
        code { flex: 1; min-width: 0; overflow-x: auto; overflow-wrap: anywhere; font: .82rem/1.7 Consolas, monospace; }
        button {
            display: inline-flex;
            flex: none;
            align-items: center;
            justify-content: center;
            width: 44px;
            min-height: 44px;
            border: 1px solid var(--line);
            border-radius: 8px;
            background: var(--card);
            color: var(--text);
            cursor: pointer;
            transition: border-color .2s, transform .15s;
        }
        button:active { transform: scale(.94); }
        .keys li { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 12px; color: var(--muted); }
        kbd { white-space: nowrap; padding: 0 10px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); color: var(--text); font-family: Consolas, monospace; }
        #faq details { overflow: hidden; }
        #faq summary { cursor: pointer; }
        #faq details[open]:not(.closing) summary > i, .version[open] summary > i { rotate: 180deg; }
        #faq p { margin-top: 12px; }
        .profile { display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center; }
        .profile > img, .profile > .badge { width: 96px; height: 96px; border-radius: 50%; border: 3px solid var(--violet); object-fit: cover; background: #000; }
        .profile > .badge { display: grid; place-items: center; font-size: 2.8rem; }
        .profile .button { margin-top: auto; }
        footer { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 24px; padding: 24px 56px; border-top: 1px solid var(--line); color: var(--muted); }
        footer a:hover { color: var(--cyan); }
        .top { position: fixed; right: 20px; bottom: 20px; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--gradient); color: var(--bg); opacity: 0; visibility: hidden; transform: translateY(16px); transition: opacity .25s, transform .25s, visibility .25s; }
        .top.show { opacity: 1; visibility: visible; transform: none; }
        @media (hover: hover) {
            .avatars a:hover { transform: scale(1.08); }
            .button:hover { border-color: var(--cyan); transform: translateY(-3px); box-shadow: 0 8px 24px rgba(34, 211, 238, .2); }
            article:hover, #faq details:hover { border-color: var(--violet); transform: translateY(-4px); box-shadow: 0 12px 40px rgba(168, 85, 247, .18); }
            button:hover { border-color: var(--cyan); }
        }
        @media (max-width: 1023px) {
            nav { width: calc(100% - 24px); }
            nav strong { padding-left: 4px; }
            main { gap: 56px; padding-bottom: 48px; }
            section { gap: 14px; }
            section > h2 { font-size: 1.55rem; }
            article, #faq details { padding: 20px; }
            .snippet button span { display: none; }
            footer { font-size: .85rem; }
        }
        @media (min-width: 641px) {
            header { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 40px; }
            header > :not(.avatars) { grid-column: 1; }
            .avatars { grid-column: 2; grid-row: 1 / span 4; }
            .stats { margin-top: 40px; }
            .versions { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); align-items: start; column-gap: 24px; }
        }
        @media (min-width: 641px) and (max-width: 1023px) {
            .wrap { width: calc(100% - 48px); }
            .links { gap: 18px; padding-right: 10px; }
            .links i { display: none; }
            header { padding: 48px 0 40px; }
            .avatars { flex-direction: column; }
            .avatars a { width: 128px; }
            h1 { font-size: clamp(2.2rem, 6vw, 3.4rem); }
            .version { margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--line); }
            .steps, .people { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
            .steps article, .people article { padding: 20px 12px; }
            .people .button { align-self: stretch; padding-inline: 4px; font-size: .75rem; }
        }
        @media (max-width: 640px) {
            .wrap { width: calc(100% - 32px); }
            .menu { display: inline-flex; font-size: 1.1rem; }
            .links { position: absolute; top: calc(100% + 8px); left: 0; right: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 10px; border: 1px solid var(--line); border-radius: 18px; background: var(--card); box-shadow: 0 20px 50px rgba(0, 0, 0, .6); opacity: 0; visibility: hidden; translate: 0 -8px; transition: opacity .2s, translate .2s, visibility .2s; }
            .links.open { opacity: 1; visibility: visible; translate: 0 0; }
            .links a { flex-direction: column; justify-content: center; padding: 14px 8px; border: 1px solid var(--line); border-radius: 12px; }
            .links a:last-child:nth-child(odd) { grid-column: 1 / -1; }
            .links a.active { background: var(--bg); }
            header { padding: 36px 0 32px; text-align: center; }
            header p, .actions { margin-inline: auto; }
            .avatars { margin-bottom: 28px; }
            .avatars a { width: 100px; }
            h1 { font-size: clamp(2.2rem, 11vw, 3rem); }
            h1 span { display: block; }
            .stats { margin: 24px auto 0; font-size: .72rem; }
            .stats b { font-size: 1.35rem; }
            .version { margin-top: 12px; padding: 0 10px; border: 1px solid var(--line); border-radius: 14px; }
            .version[open] { padding-bottom: 10px; }
            .version summary { justify-content: space-between; min-height: 52px; pointer-events: auto; cursor: pointer; }
            .version summary > i { display: inline-block; width: 44px; text-align: center; }
            .version summary .tag { width: 44px; padding-inline: 0; text-align: center; }
            .version summary small { display: inline; color: var(--muted); font-weight: 400; }
            .docs { margin-top: 0; }
            code { font-size: .74rem; }
        }
        @media (min-width: 1024px) {
            .wrap, nav { width: min(1120px, 100% - 64px); }
            header { padding: 88px 0 80px; column-gap: 64px; }
            .avatars a { width: 200px; }
            h1 { font-size: clamp(3.2rem, 5vw, 4.5rem); }
            main { gap: 80px; padding-bottom: 80px; }
            #faq { width: min(800px, 100%); justify-self: center; }
            .versions { margin-top: 24px; }
            .version + .version { padding-left: 24px; border-left: 1px solid var(--line); }
            .snippet button { width: auto; padding-inline: 14px; }
            footer { justify-content: space-between; }
        }
        @media (prefers-reduced-motion: no-preference) {
            html { scroll-behavior: smooth; }
            header > * { animation: rise .7s ease both; }
            header > :nth-child(2) { animation-delay: .1s; }
            header > :nth-child(3) { animation-delay: .2s; }
            header > :nth-child(4) { animation-delay: .3s; }
            header > :nth-child(5) { animation-delay: .4s; }
            .avatars a:first-child { animation: float 4s ease-in-out infinite; }
            .avatars a:last-child { animation: float 4s ease-in-out -2s infinite; }
            h1 span { animation: shine 5s linear infinite; }
        }
        @keyframes rise { from { opacity: 0; translate: 0 24px; } }
        @keyframes float { 50% { translate: 0 -10px; } }
        @keyframes shine { to { background-position: 200% 0; } }
    </style>
</head>
<body>
    <nav>
        <div>
            <strong><img src="vetrom.png" alt="">VetroM APIs</strong>
            <button type="button" class="menu" aria-label="Menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
            <div class="links">
                <a href="#start"><i class="fa-solid fa-bolt"></i><span>Quick Start</span></a>
                <a href="#apis"><i class="fa-solid fa-cubes"></i><span>APIs</span></a>
                <a href="#shortcuts"><i class="fa-solid fa-keyboard"></i><span>Shortcuts</span></a>
                <a href="#faq"><i class="fa-solid fa-circle-question"></i><span>FAQ</span></a>
                <a href="#about"><i class="fa-solid fa-user"></i><span>About</span></a>
            </div>
        </div>
        <span class="progress"></span>
    </nav>
    <header class="wrap">
        <div class="avatars">
            <a href="https://mahdiyasser.com" aria-label="Mahdi Yasser"><img src="mahdi.png" alt="Mahdi Yasser"></a>
            <a href="https://vetrom.mahdiyasser.com" aria-label="VetroM"><img src="vetrom.png" alt="VetroM"></a>
        </div>
        <h1>Mahdi Yasser's <span>APIs</span></h1>
        <p>Drop-in front-end tools from VetroM, my digital company. Add one script tag, add a class, done.</p>
        <div class="actions">
            <a class="button primary" href="#apis"><i class="fa-solid fa-cubes"></i>Browse APIs</a>
            <a class="button" href="<?= e($repo) ?>" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i>GitHub</a>
        </div>
        <ul class="stats">
            <li><b><?= count($apis) ?></b>APIs</li>
            <li><b><?= $total ?></b>Versions</li>
            <li><b>1</b>Script tag</li>
            <li><b>MIT</b>License</li>
        </ul>
    </header>
    <main class="wrap">
        <section id="start">
            <h2>Quick Start</h2>
            <div class="grid steps">
                <?php foreach ($steps as [$icon, $title, $text]): ?>
                <article>
                    <h3><i class="fa-solid <?= e($icon) ?>"></i><?= e($title) ?></h3>
                    <p><?= e($text) ?></p>
                </article>
                <?php endforeach; ?>
            </div>
        </section>
        <section id="apis">
            <h2>APIs</h2>
            <?php foreach ($apis as $slug => $api): ?>
            <article>
                <h3><i class="fa-solid <?= e($api['icon']) ?>"></i><?= e($api['name']) ?></h3>
                <p><?= e($api['text']) ?></p>
                <div class="versions">
                    <?php foreach ($api['versions'] as $index => $version): ?>
                    <details class="version" open>
                        <summary><span class="tag"><?= e(strtoupper($version)) ?></span><small><?= $index === 0 ? 'Latest' : 'Older' ?></small><i class="fa-solid fa-chevron-down"></i></summary>
                        <a class="docs" href="<?= e("$slug/$version/") ?>">Documentation <i class="fa-solid fa-arrow-right"></i></a>
                        <div class="snippet">
                            <code><?= e("<script src=\"$base/$slug/$version/$slug.js\"></script>") ?></code>
                            <button type="button" aria-label="Copy"><i class="fa-regular fa-copy"></i><span>Copy</span></button>
                        </div>
                        <?php if (isset($api['usage'][$version])): ?>
                        <div class="snippet">
                            <code><?= e($api['usage'][$version]) ?></code>
                            <button type="button" aria-label="Copy"><i class="fa-regular fa-copy"></i><span>Copy</span></button>
                        </div>
                        <?php endif; ?>
                        <ul class="features">
                            <?php foreach ($api['features'][$version] ?? [] as $feature): ?>
                            <li><?= e($feature) ?></li>
                            <?php endforeach; ?>
                        </ul>
                    </details>
                    <?php endforeach; ?>
                </div>
            </article>
            <?php endforeach; ?>
        </section>
        <section id="shortcuts">
            <h2>Keyboard Shortcuts</h2>
            <div class="grid">
                <?php foreach ($shortcuts as $group => $keys): ?>
                <article>
                    <h3><i class="fa-solid fa-keyboard"></i><?= e($group) ?></h3>
                    <ul class="keys">
                        <?php foreach ($keys as $key => $action): ?>
                        <li><span><?= e($action) ?></span><kbd><?= e($key) ?></kbd></li>
                        <?php endforeach; ?>
                    </ul>
                </article>
                <?php endforeach; ?>
            </div>
        </section>
        <section id="faq">
            <h2>FAQ</h2>
            <?php foreach ($faq as $question => $answer): ?>
            <details>
                <summary><?= e($question) ?><i class="fa-solid fa-chevron-down"></i></summary>
                <p><?= e($answer) ?></p>
            </details>
            <?php endforeach; ?>
        </section>
        <section id="about">
            <h2>About</h2>
            <div class="grid people">
                <article class="profile">
                    <img src="mahdi.png" alt="Mahdi Yasser">
                    <h3>Mahdi Yasser</h3>
                    <p>The developer who builds and maintains these APIs.</p>
                    <a class="button" href="https://mahdiyasser.com"><i class="fa-solid fa-user"></i>mahdiyasser.com</a>
                </article>
                <article class="profile">
                    <img src="vetrom.png" alt="VetroM">
                    <h3>VetroM</h3>
                    <p>Mahdi Yasser's digital company and the name behind every API here.</p>
                    <a class="button" href="https://vetrom.mahdiyasser.com"><i class="fa-solid fa-globe"></i>vetrom.mahdiyasser.com</a>
                </article>
                <article class="profile">
                    <span class="badge"><i class="fa-brands fa-github"></i></span>
                    <h3>Open Source</h3>
                    <p>Every version is public on GitHub under the MIT License.</p>
                    <a class="button" href="<?= e($repo) ?>" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-code-branch"></i>Source code</a>
                </article>
            </div>
        </section>
    </main>
    <footer class="wrap">
        <span><i class="fa-regular fa-copyright"></i> <?= date('Y') ?> <a href="https://mahdiyasser.com">Mahdi Yasser</a></span>
        <a href="https://vetrom.mahdiyasser.com"><i class="fa-solid fa-globe"></i> VetroM</a>
        <span><i class="fa-solid fa-scale-balanced"></i> MIT License</span>
    </footer>
    <a class="top" href="#" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></a>
    <script>
        const progress = document.querySelector('.progress');
        const topButton = document.querySelector('.top');
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - innerHeight;
            progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
            topButton.classList.toggle('show', scrollY > 400);
        };
        addEventListener('scroll', onScroll, { passive: true });
        addEventListener('resize', onScroll);
        onScroll();
        if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
            const reveal = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
                if (!isIntersecting) return;
                reveal.unobserve(target);
                target.style.opacity = '';
                target.animate([{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }], { duration: 600, easing: 'ease' });
            }));
            document.querySelectorAll('section > h2, article, #faq details').forEach(element => {
                element.style.opacity = '0';
                reveal.observe(element);
            });
            document.querySelectorAll('#faq details').forEach(details => {
                const summary = details.querySelector('summary');
                let animation;
                summary.addEventListener('click', event => {
                    event.preventDefault();
                    const from = details.offsetHeight;
                    animation?.cancel();
                    const closing = details.open && !details.classList.contains('closing');
                    details.classList.toggle('closing', closing);
                    details.open = true;
                    const full = details.offsetHeight;
                    const collapsed = full - details.querySelector('p').offsetHeight - parseFloat(getComputedStyle(details.querySelector('p')).marginTop);
                    animation = details.animate({ height: [`${from}px`, `${closing ? collapsed : full}px`] }, { duration: 350, easing: 'ease' });
                    animation.onfinish = () => {
                        details.open = !closing;
                        details.classList.remove('closing');
                    };
                });
            });
        }
        const phone = matchMedia('(max-width: 640px)');
        const syncVersions = () => document.querySelectorAll('.versions').forEach(group => {
            group.querySelectorAll('.version').forEach((version, index) => {
                version.open = !phone.matches || index === 0;
                version.querySelector('summary').tabIndex = phone.matches ? 0 : -1;
            });
        });
        phone.addEventListener('change', syncVersions);
        syncVersions();
        const menu = document.querySelector('.menu');
        const panel = document.querySelector('.links');
        const setMenu = open => {
            panel.classList.toggle('open', open);
            menu.setAttribute('aria-expanded', open);
            menu.firstElementChild.className = `fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`;
        };
        menu.addEventListener('click', () => setMenu(!panel.classList.contains('open')));
        document.addEventListener('click', event => {
            if (!menu.contains(event.target)) setMenu(false);
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') setMenu(false);
        });
        const links = panel.querySelectorAll('a');
        const spy = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            links.forEach(link => link.classList.toggle('active', link.hash === `#${target.id}`));
        }), { rootMargin: '-45% 0px -50% 0px' });
        document.querySelectorAll('section').forEach(section => spy.observe(section));
        document.querySelectorAll('.snippet button').forEach(button => {
            button.addEventListener('click', async () => {
                await navigator.clipboard.writeText(button.previousElementSibling.textContent);
                const [icon, label] = button.children;
                icon.className = 'fa-solid fa-check';
                label.textContent = 'Copied';
                setTimeout(() => {
                    icon.className = 'fa-regular fa-copy';
                    label.textContent = 'Copy';
                }, 1500);
            });
        });
    </script>
</body>
</html>