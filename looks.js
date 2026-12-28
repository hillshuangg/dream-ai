/* Example ads and words that make one like them. The homepage shows a few, the Examples page shows them all. */
const SETS = {
  'Beauty': [['curls.webp', 'Curl cream', 'A woman with big healthy curls holding my curl cream in a bright bathroom', '50% 40%'], ['story-marble.webp', 'Perfume on marble', 'Put my perfume on white marble in soft window light', '50% 60%'], ['roller.webp', 'Ice roller', 'A woman in a white robe using my ice roller in a calm bathroom', '50% 40%']],
  'Food': [['tea.webp', 'Green tea', 'A man in a dark, cozy kitchen holding a mug and my green tea tin', '50% 45%'], ['30-coffee-beans.webp', 'Coffee beans', 'Coffee beans falling past my black coffee bag, warm light from behind', '50% 55%'], ['16-burger-cover.webp', 'Cheeseburger', 'Our cheeseburger on a steel tray, cheese melting, the kitchen soft behind it', '50% 52%']],
  'Home': [['19-string-lights-cover.webp', 'String lights', 'A man hanging my warm string lights on a balcony at dusk', '50% 50%'], ['room-after.jpg', 'Living room', 'Furnish this empty living room, keep the walls and the window as they are', '50% 66%'], ['27-candle-cover.webp', 'Candle', 'A match lighting my candle on a dark wooden stool, warm light all around', '50% 50%']],
  'Fashion': [['city.webp', 'Street style', 'A woman on a city street showing my white sneakers, soft daylight', '50% 24%'], ['heels.webp', 'New heels', 'A smiling woman holding my pale blue heels over an open shoe box', '50% 30%'], ['28-sneaker-drop-cover.webp', 'Sneaker', 'My white sneaker landing on cracked asphalt with a puff of dust', '50% 50%']],
  'Real estate': [['room-after.jpg', 'Living room', 'Furnish this empty living room, keep the walls and the window as they are', '50% 66%'], ['loft-after.jpg', 'Loft', 'Furnish this empty loft with a leather sofa, a wool rug and two plants', '50% 70%']],
  'Pets': [['treat.webp', 'Dog treats', 'A woman giving her golden retriever one of my dog treats at home', '50% 48%'], ['sticker.jpg', 'Fox sticker', 'A friendly little fox sticker for my shop, thick clean lines', '50% 50%']],
  'Jewelry': [['chain.webp', 'Gold chain', 'My thin gold necklace up close on a woman in an open white shirt, bright sun', '50% 70%'], ['sea.webp', 'By the sea', 'My thin gold necklace on a woman by the sea, bright natural light', '50% 40%']],
  'Events': [['poster.jpg', 'Show poster', 'An event poster in huge silver letters on deep purple', '50% 38%'], ['podcast.webp', 'Podcast', 'A woman talking into a podcast microphone in a warm, dark room', '50% 40%']],
};
const MORE = [ // only on the Examples page: [kind of business, picture, name, words, where to crop it]
  ['Beauty', 'story-sky.webp', 'Morning light', 'Show my perfume in soft morning light', '50% 62%'], ['Beauty', 'story-night.webp', 'Midnight', 'Show my perfume at midnight, deep blue', '50% 60%'], ['Beauty', 'story-sand.webp', 'Warm sand', 'Show my perfume on warm, sunny sand', '50% 60%'],
  ['Home', 'samples-blender.jpg', 'Blender', 'My green blender on a kitchen counter in clean morning light', '50% 50%'],
];
const BEFORE = { 'story-marble.webp': 'story-desk.webp', 'story-sky.webp': 'story-desk.webp', 'story-night.webp': 'story-desk.webp', 'story-sand.webp': 'story-desk.webp', 'room-after.jpg': 'room-before.jpg', 'loft-after.jpg': 'loft-before.jpg' }; // the photo it started from
const ASK = [ // what shoppers want to know: [question, how to answer it, picture, name, words, where to crop it]
  ['How big is it?', 'Put it in someone’s hand.', 'curls.webp', 'In a hand', 'A smiling woman holding my curl cream up beside her face, bright bathroom', '50% 40%'],
  ['When would I use it?', 'Catch the minute it gets used.', '27-candle-cover.webp', 'The right minute', 'A match lighting my candle on a dark wooden stool, warm light all around', '50% 50%'],
  ['What’s inside?', 'Show the inside next to the outside.', '30-coffee-beans.webp', 'Inside and out', 'Coffee beans falling past my black coffee bag, warm light from behind', '50% 55%'],
  ['Would it suit me?', 'Put it on a person, somewhere real.', 'city.webp', 'On a person', 'A woman on a city street showing my white sneakers, soft daylight', '50% 24%'],
  ['Why does it cost that much?', 'Get close enough to see the work.', 'front-laces-after.webp', 'Up close', 'A close-up of the laces and stitching on my white sneaker, soft light from one side', '50% 50%'],
  ['What’s the deal?', 'Say one thing in big words.', 'poster.jpg', 'One big offer', 'A poster in huge silver letters on deep purple that says SALE ENDS SUNDAY', '50% 38%'],
];
