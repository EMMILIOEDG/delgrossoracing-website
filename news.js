/* DEL GROSSO RACING — news.js
   2026 GB4 Championship race reports and news.
   Each post loads on /post/{slug}/ pages. */

var POSTS = {
  'snetterton-podium-in-gb4-100th-race': {
    title: 'Snetterton Podium in GB4\u2019s 100th Race',
    date: '16 Aug 2026',
    readTime: '2 min read',
    badge: 'Podium',
    image: '/assets/podium_3rd.jpg',
    content: '<p>Snetterton delivered my third podium of the 2026 GB4 season \u2014 and it came in a race that will go down in the history books: GB4\u2019s landmark 100th race.</p><h2>Race 1 \u2014 P6</h2><p>A clean and consistent start to the weekend. I brought the car home in sixth, banking strong points in a hugely competitive 28-car field.</p><h2>Race 2 \u2014 P9</h2><p>Right in the thick of a massive top-10 battle. A train of cars fighting wheel to wheel the whole way, and I came out of it in ninth after a hard-fought race.</p><h2>Race 3 \u2014 P3 Podium</h2><p>The big one. Starting fifth on the grid for the reverse-grid finale, I climbed my way to third in GB4\u2019s historic 100th race. Josh McLean took the win, Enzo Hallman was second, and I completed the podium \u2014 the Venezuelan flag flying on the rostrum once again.</p><p>Three podiums now in my rookie single-seater season. The consistency is there, the speed is there, and the trajectory is clear. Onto the next one.</p>'
  },
  'donington-fighting-through-the-field': {
    title: 'Donington: Fighting Through The Field',
    date: '28 Jun 2026',
    readTime: '2 min read',
    badge: 'Race Report',
    image: 'https://static.wixstatic.com/media/135b3d_9df6b433c29648d08c5cbc0cc299fab9~mv2.jpg',
    content: '<p>Donington was a weekend built on fightback drives \u2014 starting deep in the field and carving my way forward.</p><h2>Race 1 \u2014 P25 to P12</h2><p>Starting all the way back in 25th, I put my head down and climbed 13 places to finish 12th and back into the points. A strong recovery to open the weekend.</p><h2>Race 2 \u2014 P22 to P7</h2><p>The drive of the weekend. From 22nd on the grid, I fought through to seventh \u2014 15 places gained, overtake after overtake, right in the thick of the battle. This is the kind of racing I love.</p><h2>Race 3 \u2014 DNF</h2><p>The cruel one. A six-car incident at Goddards on the opening lap ended my race before it really began \u2014 collected in a collision that wasn\u2019t of my making, with no chance to take the restart. Nothing to do but reset and come back stronger.</p><p>Two serious recovery drives and one to forget. The pace was clear all weekend.</p>'
  },
  'oulton-park-second-gb4-podium': {
    title: 'Oulton Park: Second GB4 Podium & Fastest Lap',
    date: '10 May 2026',
    readTime: '2 min read',
    badge: 'Podium',
    image: 'https://static.wixstatic.com/media/135b3d_dc6db6fb0c0a47c09f45c1a1d04cd1d4~mv2.jpg',
    content: '<p>Two events into my first GB4 season, two podiums. Oulton Park added a third-place finish and the fastest lap of the race to the Silverstone P2 \u2014 an incredible start to life in single-seaters.</p><h2>The Race</h2><p>Starting from third, I held my position despite intense pressure within a tightly packed battle for the final podium places. The fight for third was ferocious \u2014 I crossed the line just over two tenths ahead of the car behind, with another car right on my tail.</p><h2>Fastest Lap</h2><p>On top of the podium, I set the fastest lap of the race \u2014 proof of the outright pace in a slicks-and-wings car, and a real confidence boost heading deeper into the season.</p><p>Two podiums from my first two GB4 events. The adaptation to single-seaters has been everything I hoped for.</p>'
  },
  'venezuelan-podium-at-silverstone-strong-gb4-debut': {
    title: 'Venezuelan Podium at Silverstone: Strong GB4 Debut',
    date: '27 Apr 2026',
    readTime: '2 min read',
    badge: 'GB4 Debut',
    image: '/assets/hero.jpeg',
    content: '<p>I began my 2026 GB4 campaign with a second-place finish at Silverstone, securing a one-two result for Elite Motorsport in the opening race of the season.</p><h2>The Race</h2><p>After a strong start and gaining positions in the opening corners, I established myself in second place and maintained a consistent pace throughout. I briefly applied pressure to the race leader in the early stages before settling in and managing the race to the finish to secure the podium.</p><h2>For Venezuela</h2><p>Standing on that podium with the Venezuelan flag meant everything. It has been a long time since Venezuela had a voice at this level of motorsport. For everyone back home watching \u2014 thank you. I am going to represent you at the top, I promise, one day.</p><p>A podium on debut in GB4, and a one-two for the team. The perfect way to start.</p>'
  },
  'gb4-the-next-step': {
    title: 'GB4: The Next Step',
    date: '25 Feb 2026',
    readTime: '1 min read',
    badge: 'Announcement',
    image: 'https://static.wixstatic.com/media/135b3d_dc6db6fb0c0a47c09f45c1a1d04cd1d4~mv2.jpg',
    content: '<p>I am excited to announce that I will be stepping up into the GB4 Championship for the 2026 season, contesting the series with Elite Motorsport.</p><p>This marks a significant milestone in my racing journey \u2014 my first full season in single-seaters. GB4 is one of the most competitive junior single-seater championships in Britain, with a record grid for 2026. The level is high, the circuits are serious, and the opportunity to show what I can do at the front is real.</p><p>I have been working toward this for a long time. I cannot wait to get started.</p>'
  }
};

(function(){
  var postContainer = document.querySelector('[data-post-container]');
  if(postContainer){
    var parts = window.location.pathname.replace(/\/$/, '').split('/');
    var slug = parts[parts.length - 1];
    var post = POSTS[slug];
    if(post){
      var titleEl = document.getElementById('postTitle');
      if(titleEl){
        var words = post.title.split(' ');
        var half = Math.ceil(words.length / 2);
        titleEl.innerHTML = words.slice(0,half).join(' ') + '<br><em>' + words.slice(half).join(' ') + '</em>';
      }
      var summaryEl = document.getElementById('postSummary');
      if(summaryEl) summaryEl.textContent = post.date + ' \u00b7 ' + post.readTime;
      var imgEl = document.getElementById('postHeroImage');
      if(imgEl && post.image){ imgEl.src = post.image; imgEl.alt = post.title; imgEl.classList.remove('hidden'); }
      document.title = post.title + ' | Del Grosso Racing';
      postContainer.innerHTML = '<div class="news-meta">' + post.date + ' \u00b7 ' + post.readTime + '</div>' + post.content;
    }
  }
})();
