// Every story on the site. The Stories menu in the header and the /stories index page are both built from this
// list, and each story is read at /stories/<id>, so a new story only needs an entry here (plus its images in
// public/stories/<id>/).
export const STORIES = [
  {
    id: 'potatos-big-adventure',
    to: '/stories/potatos-big-adventure',
    title: "Potato's Big Adventure",
    menuLabel: "Potato's Big Adventure",
    author: 'Potato Tashner',
    tagline: 'Where was Potato? On vacation!',
    description:
      'Potato the corgi was not lost. She flew from Richmond to Paris, Texas, Times Square, Florence, Bruges and Paris, France, and came home with new stickers on her suitcase.',
    tags: ['Picture book', 'Printable', 'Read aloud'],
    image: '/stories/potatos-big-adventure/00.jpg',
    imageAlt: 'Potato the corgi in a cowboy hat pulling a suitcase through Richmond International Airport',
    imagePosition: 'center 40%',
    printPdf: '/stories/potatos-big-adventure/potatos-big-adventure-booklet.pdf',
    pages: [
      {
        heading: 'Hello!',
        text: "Hi, I'm Potato! Have you noticed I wasn't on my favorite spot on the couch? Don't worry. I wasn't lost, and I wasn't missing. I was on VACATION!",
        image: '/stories/potatos-big-adventure/01.jpg',
        imageAlt: 'Potato the corgi lying on the arm of the couch',
      },
      {
        heading: 'Up, Up, and Away!',
        text: 'I packed my suitcase, my coziest blanket, and my best little buddy. Then I flew away from Richmond International Airport. I was so sleepy that I snoozed above the pink clouds. Zzzzz...',
        image: '/stories/potatos-big-adventure/02.jpg',
        imageAlt: 'Potato asleep on an airplane in a sleep mask, hugging a tiny corgi toy, with a sunset sky outside the window',
      },
      {
        heading: 'Stop 1: Paris, Texas',
        text: 'First, I went to Paris, Texas! They have their very own Eiffel Tower, and it wears a giant cowboy hat! I wore my cowboy hat, too. Yeehaw!',
        image: '/stories/potatos-big-adventure/07.jpg',
        imageAlt: 'Potato in a cowboy hat and red bandana sitting in front of the Eiffel Tower with a cowboy hat in Paris, Texas',
      },
      {
        heading: 'Stop 2: Times Square',
        text: 'Next, I zoomed to Times Square in New York City. The lights were so big and bright, it felt like daytime at bedtime! My tail wagged and wagged.',
        image: '/stories/potatos-big-adventure/03.jpg',
        imageAlt: 'Potato looking back over her shoulder in Times Square with giant glowing signs and a yellow taxi',
      },
      {
        heading: 'Stop 3: Florence, Italy',
        text: 'Then I flew over the ocean to Florence, Italy. I trotted on bumpy cobblestones past a giant red dome. Everything smelled yummy. Ciao, Florence!',
        image: '/stories/potatos-big-adventure/04.jpg',
        imageAlt: 'Potato trotting on cobblestones in front of the red dome of the Florence cathedral',
      },
      {
        heading: 'Stop 4: Bruges, Belgium',
        text: 'In Bruges, I rode in a little boat on the canals. Pretty white swans floated right past me, and flowers hung from every window. It was so peaceful.',
        image: '/stories/potatos-big-adventure/06.jpg',
        imageAlt: 'Potato in a wooden boat on a canal in Bruges with a bell tower and a swan',
      },
      {
        heading: 'Stop 5: Paris, France',
        text: 'My last stop was the other Paris, in France! I had a picnic under the Eiffel Tower with a croissant, strawberries, and cheese. Bonjour! That means hello.',
        image: '/stories/potatos-big-adventure/05.jpg',
        imageAlt: 'Potato on a picnic blanket with a croissant, strawberries and cheese in front of the Eiffel Tower',
      },
      {
        heading: 'Home Sweet Home',
        text: 'After so many adventures, I was ready to go home. I trotted back through Richmond International Airport with new stickers and lots of stories.',
        image: '/stories/potatos-big-adventure/08.jpg',
        imageAlt: 'Potato from behind, pulling her sticker-covered suitcase through Richmond International Airport at sunset',
      },
    ],
    narration: [
      { src: '/podcast/stories/potatos-big-adventure/studio-ch01-v2.mp3', pages: [0] },
      { src: '/podcast/stories/potatos-big-adventure/studio-ch02.mp3', pages: [1] },
      { src: '/podcast/stories/potatos-big-adventure/studio-ch03.mp3', pages: [2] },
      { src: '/podcast/stories/potatos-big-adventure/studio-ch04.mp3', pages: [3] },
      { src: '/podcast/stories/potatos-big-adventure/studio-ch05.mp3', pages: [4] },
      { src: '/podcast/stories/potatos-big-adventure/studio-ch06.mp3', pages: [5] },
      { src: '/podcast/stories/potatos-big-adventure/studio-ch07.mp3', pages: [6] },
      { src: '/podcast/stories/potatos-big-adventure/studio-ch08.mp3', pages: [7] },
      { src: '/podcast/stories/potatos-big-adventure/studio-ch09-v2.mp3', pages: ['end'] },
    ],
    logTitle: "Potato's Travel Log",
    log: [
      { place: 'Richmond, Virginia', hello: 'Hello, home!' },
      { place: 'Paris, Texas', hello: 'Howdy!' },
      { place: 'New York City', hello: 'Hey there!' },
      { place: 'Florence, Italy', hello: 'Ciao!' },
      { place: 'Bruges, Belgium', hello: 'Hallo!' },
      { place: 'Paris, France', hello: 'Bonjour!' },
      { place: 'Richmond, Virginia', hello: "I'm back!" },
    ],
    ending: {
      heading: 'The End',
      text: "So that's why I was gone. I wasn't missing. I was exploring! Now I'm back on my favorite spot, dreaming about where to go next. Love, Potato",
      image: '/stories/potatos-big-adventure/01.jpg',
      imageAlt: 'Potato the corgi back on the arm of the couch',
    },
  },
  {
    id: 'camilles-great-vacation',
    to: '/stories/camilles-great-vacation',
    title: "Camille's Great Vacation",
    menuLabel: "Camille's Great Vacation",
    author: 'Camille',
    tagline: 'Nine stops. One suitcase. Zero boring days!',
    description: 'Camille took a golden ticket around the world: cherry blossoms in Tokyo, an eagle in Mongolia, a luau in Hawaii, tea in London, a reef in Mexico and deep-dish pizza in Chicago, before a bike ride at home.',
    tags: [
      'Picture book',
      'Printable',
      'Longer read',
      'Read aloud',
    ],
    image: '/stories/camilles-great-vacation/01.jpg',
    imageAlt: 'Camille the doll in a pink kimono with a pink cherry-blossom suitcase in front of the giant red lantern at Senso-ji in Tokyo',
    imagePosition: 'center 30%',
    printPdf: '/stories/camilles-great-vacation/camilles-great-vacation-booklet.pdf',
    pages: [
      {
        heading: 'Hello, World!',
        headingSilent: true,
        text: "Hi, I'm Camille! If you peeked into my bedroom in Richmond, Virginia, you might have noticed my bed was empty. Don't worry. I wasn't lost, and I wasn't missing. I was on the biggest adventure of my whole life!\n\nIt all began with one very boring Tuesday. Then I found a shiny golden ticket tucked inside my suitcase. It said: ONE TRIP AROUND THE WORLD. NO BORING DAYS ALLOWED. I grabbed my suitcase, tucked my stuffed corgi under my arm, and whispered, \"Let's go!\"",
        notes: [
          {
            label: 'RULE 1',
            text: 'Try one brand new food in every place.',
          },
          {
            label: 'RULE 2',
            text: 'Dance whenever there is music.',
          },
          {
            label: 'RULE 3',
            text: 'Say hello to everybody.',
          },
        ],
      },
      {
        heading: 'Stop 1: Tokyo, Japan',
        text: "WHOOSH! The ticket glowed, and I landed in Tokyo in a swirl of pink cherry blossoms. Under a giant red lantern, I said my first \"Konnichiwa!\" That means hello.\n\nThe old Asakusa market was crowded with shops and every one of them smelled delicious. A shopkeeper taught me how to bow, and I bowed so many times my hair bounced.\n\nI bought a warm, fish-shaped cake called taiyaki, stuffed with sweet red beans. Just then, a group of drummers started a thunderous taiko beat. I danced right in the middle of the street, and everyone clapped!",
        image: '/stories/camilles-great-vacation/01.jpg',
        imageAlt: 'Camille the doll in a pink kimono with a pink cherry-blossom suitcase in front of the giant red lantern at Senso-ji in Tokyo',
        notes: [
          {
            label: 'EAT',
            text: 'Taiyaki, a fish-shaped cake with sweet red beans',
          },
          {
            label: 'HEAR',
            text: 'Taiko drums that rumbled all the way to my toes',
          },
          {
            label: 'MEET',
            text: "Yuki, who taught me to say \"Oishii!\" (delicious)",
          },
        ],
      },
      {
        heading: 'Stop 2: Mongolia',
        text: "Next I zoomed to the windy grasslands of Mongolia, where a golden eagle named Altan landed on my arm. Sain baina uu! (Hello!)\n\nA herder family invited me into their round white tent, called a ger. It was warm inside and smelled like woodsmoke. Grandmother Naran handed me a bowl of salty milk tea and a plate of steamed dumplings called buuz. I ate five!\n\nAfter dinner, the cousins played a fiddle with a carved horse head on top. They taught me a galloping dance, and we stomped until the whole ger shook. Then we lay in the grass and counted more stars than I knew existed.",
        image: '/stories/camilles-great-vacation/02.jpg',
        imageAlt: 'Camille in a fur hat and blue coat on a horse, holding a bow, with a golden eagle on her arm on the Mongolian grassland',
        notes: [
          {
            label: 'EAT',
            text: 'Buuz, steamed dumplings with juicy meat inside',
          },
          {
            label: 'HEAR',
            text: 'The morin khuur, a fiddle with a horse-head top',
          },
          {
            label: 'MEET',
            text: 'Altan, a golden eagle with a very serious stare',
          },
        ],
      },
      {
        heading: 'Stop 3: The Maldives',
        text: "A seaplane splashed down in the Maldives, a sparkling chain of more than a thousand tiny islands. My hut stood on stilts right over the water. I could watch fish swim by from my hammock!\n\nI sipped a fruity punch with a pink umbrella, and then I put on a mask and snorkeled. A sea turtle paddled beside me, and a manta ray as wide as a trampoline glided underneath.\n\nThat night, a fisherman named Hassan grilled tuna right on the beach. Drummers began a boduberu, with big drums and clapping that got faster and faster. The waves in the lagoon even glowed blue, like someone had spilled glitter in the sea.",
        image: '/stories/camilles-great-vacation/03.jpg',
        imageAlt: 'Camille in a hammock with a fruity drink with a pink umbrella, in front of overwater huts in the Maldives',
        notes: [
          {
            label: 'EAT',
            text: 'Fresh grilled tuna with sweet coconut',
          },
          {
            label: 'HEAR',
            text: 'Boduberu drums that make everyone dance faster',
          },
          {
            label: 'MEET',
            text: 'Hassan, a fisherman who let me steer his boat',
          },
        ],
      },
      {
        heading: 'Stop 4: Honolulu, Hawaii',
        text: "Aloha! I touched down on Waikiki Beach just as the sun began to set. Someone placed a necklace of flowers, called a lei, around my neck. A luau was about to begin!\n\nThe hula dancers told whole stories with their hands. I saw rain falling, waves rolling, and birds flying. A dancer named Leilani pulled me up to join them, and I swayed my hips like the ocean.\n\nThe feast was amazing: sweet pineapple, pork cooked slowly in an underground oven, and shave ice in every color. A musician strummed a tiny ukulele. Its name means \"jumping flea\" because the fingers hop so fast. Mahalo means thank you, and I said it about a hundred times.",
        image: '/stories/camilles-great-vacation/04.jpg',
        imageAlt: 'Camille in flower leis and a grass skirt dancing hula at sunset on Waikiki Beach with Diamond Head behind her',
        notes: [
          {
            label: 'EAT',
            text: 'Shave ice and juicy fresh pineapple',
          },
          {
            label: 'HEAR',
            text: "A ukulele, which means \"jumping flea\"",
          },
          {
            label: 'MEET',
            text: 'Leilani, a dancer who taught me the hula',
          },
        ],
      },
      {
        heading: 'Stop 5: London, England',
        text: "Next I popped up beside the River Thames, right under Big Ben! The clock tower bonged, red buses zoomed past, and two guards in scarlet and gold posed for a photo with me.\n\nDid you know the guards in red are called Beefeaters? One of them, Mr. Hargrove, told me secrets about an old castle full of ravens. Then I rode in the very front seat on top of a double-decker bus and pretended I was driving.\n\nFor afternoon tea, I stirred my cup with my pinky out. I ate fluffy scones with jam and thick cream. (People argue about which goes on first!) A street singer played a Beatles song on the guitar, and the whole crowd sang along.",
        image: '/stories/camilles-great-vacation/05.jpg',
        imageAlt: 'Camille with a plaid scarf and a Union Jack flag in front of Big Ben with two red-uniformed Beefeater guards',
        notes: [
          {
            label: 'EAT',
            text: 'A warm scone with strawberry jam and cream',
          },
          {
            label: 'HEAR',
            text: 'A street singer and a whole crowd singing along',
          },
          {
            label: 'MEET',
            text: 'Mr. Hargrove, a Beefeater who loved my jokes',
          },
        ],
      },
      {
        heading: 'Stop 6: Florida',
        text: "After so much city, I wanted sand! I hopped to a Florida beach and built a sandcastle with four towers. Then I found a giant shell, held it to my ear, and heard the ocean whisper hello.\n\nA girl named Marisol spotted my castle and said it needed a moat. We dug and dug until the moat was as long as a jump rope. When a wave crashed over it, we shrieked and laughed and started all over again.\n\nLater, we shared a slice of key lime pie that was tangy and sweet and cold. At sunset, a band played steel drums that sounded like bubbling water. We danced barefoot in the sand while dolphins jumped in the waves.",
        image: '/stories/camilles-great-vacation/06.jpg',
        imageAlt: 'Camille in a flowery swimsuit on a Florida beach next to a sandcastle, holding a big pink shell',
        notes: [
          {
            label: 'EAT',
            text: 'Key lime pie, tangy and sweet and ice cold',
          },
          {
            label: 'HEAR',
            text: 'Steel drums that sounded like bubbling water',
          },
          {
            label: 'MEET',
            text: 'Marisol, an expert sandcastle engineer',
          },
        ],
      },
      {
        heading: 'Stop 7: Alaska',
        text: "Brrr! I swapped sand for snow in the mountains of Alaska. I zipped into a pink snowsuit and signed up for ski school. My first run was wobblier than a bowl of jelly!\n\n\"Make a pizza, not french fries!\" called my instructor, Sam. That means point your skis in a wedge to slow down. I wobbled, I wiggled, and I fell on my bottom six times. But by the afternoon, I was zigzagging down the mountain like a pro.\n\nAt the lodge, I had hot chocolate piled with marshmallows. That night, the sky filled with ribbons of green and purple light. They were the northern lights! Everyone around the fire stopped talking, and the only sound was a fiddle playing softly.",
        image: '/stories/camilles-great-vacation/07.jpg',
        imageAlt: 'Camille in a pink snowsuit and helmet skiing downhill with a ski instructor behind her in the Alaskan mountains',
        notes: [
          {
            label: 'EAT',
            text: 'Hot chocolate with a mountain of marshmallows',
          },
          {
            label: 'HEAR',
            text: 'A fiddle by a crackling fire',
          },
          {
            label: 'MEET',
            text: 'Sam, a ski teacher who never stopped smiling',
          },
        ],
      },
      {
        heading: 'Stop 8: Cozumel, Mexico',
        text: "From snowflakes to bubbles! In Mexico, I strapped on a tank, flippers, and a mask and dove into the warm sea. \"Hola!\" I tried to say, but only bubbles came out.\n\nThe coral reef was a whole city under the water. Yellow and blue fish zipped past, a sea turtle glided by, and a moray eel peeked out of a cave. Then a shark swam right over my head! My heart did a flip, but my guide, Lucía, gave me the OK signal. Sharks are mostly curious, not hungry.\n\nBack on the dock, I tried tacos with pineapple and the creamiest guacamole ever. A mariachi band marched up with trumpets and violins, and I danced until my flippers fell off.",
        image: '/stories/camilles-great-vacation/08.jpg',
        imageAlt: 'Camille scuba diving in pink flippers and goggles over a coral reef with colorful fish, a sea turtle and a shark',
        notes: [
          {
            label: 'EAT',
            text: 'Tacos al pastor with fresh guacamole',
          },
          {
            label: 'HEAR',
            text: 'Mariachi trumpets and violins on the dock',
          },
          {
            label: 'MEET',
            text: 'Lucía, a guide who knows every fish by name',
          },
        ],
      },
      {
        heading: 'Stop 9: Chicago, Illinois',
        text: "My last stop was the Windy City! My hotel room had a window full of twinkling skyscrapers and a river that sparkled like jewelry. I was tired in the very best way.\n\nBefore bed, I took a boat ride down the Chicago River. The buildings were so tall I had to lean all the way back to see the tops. Our guide pointed out the Willis Tower, which scrapes the clouds.\n\nFor dinner, I ate deep-dish pizza so thick it needed a fork. The cheese stretched out as long as my arm! In a park nearby, a blues band wailed on a saxophone and a harmonica. A doorman named Frank handed me a warm cookie and wished me goodnight.",
        image: '/stories/camilles-great-vacation/09.jpg',
        imageAlt: 'Camille asleep in a hotel bed hugging a stuffed corgi, with the Chicago skyline glowing in the window',
        notes: [
          {
            label: 'EAT',
            text: 'Deep-dish pizza with cheese that stretched for miles',
          },
          {
            label: 'HEAR',
            text: 'A blues band with a saxophone and a harmonica',
          },
          {
            label: 'MEET',
            text: 'Frank, a doorman with the best warm cookies',
          },
        ],
      },
      {
        heading: 'Home Sweet Home',
        text: "The last whoosh landed me in my own bed in Richmond, Virginia. My own pillow. My own butterfly night-light. I fell asleep before I finished my yawn.\n\nDo you know the best part of a big adventure? Coming home to the people and things you love.\n\nI slept for a very long time, and I dreamed of everywhere at once. I dreamed of drums in Japan, a golden eagle in Mongolia, and a shark that wanted to be friends. In my dream, they were all dancing together in a big circle, and I was dancing right in the middle.\n\nMy suitcase was full of seashells, flags, and stories, and I couldn't wait to share every single one.",
        image: '/stories/camilles-great-vacation/10.jpg',
        imageAlt: 'Camille asleep in her purple bedroom with a stuffed corgi, a glowing butterfly night-light and a basket of toys',
      },
      {
        heading: 'The Next Morning',
        text: "I woke up with sand in my shoes and, I'm pretty sure, a tiny bit of Hawaiian sunshine in my hair. I put on my green helmet, hopped on my pink bike, and zoomed out of the driveway!",
        image: '/stories/camilles-great-vacation/00.jpg',
        imageAlt: 'Camille in a green helmet riding a pink bike down her driveway in front of her house',
      },
    ],
    // Clips live in S3 under podcast/ (audio is not stored in git, and that prefix survives deploys). One clip per
    // part of the story, in reading order. A clip can cover several spreads (page index or 'end').
    narration: [
      { src: '/podcast/stories/camilles-great-vacation/studio-ch01.mp3', pages: [0], readsNotes: true },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch02.mp3', pages: [1] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch03.mp3', pages: [2] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch04.mp3', pages: [3] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch05.mp3', pages: [4] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch06.mp3', pages: [5] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch07.mp3', pages: [6] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch08.mp3', pages: [7] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch09.mp3', pages: [8] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch10.mp3', pages: [9] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch11.mp3', pages: [10] },
      { src: '/podcast/stories/camilles-great-vacation/studio-ch12.mp3', pages: [11, 'end'] },
    ],
    logTitle: "Camille's Travel Log",
    log: [
      {
        place: 'Tokyo, Japan',
        note: 'Taiyaki and taiko drums',
      },
      {
        place: 'Mongolia',
        note: 'Dumplings and a golden eagle',
      },
      {
        place: 'The Maldives',
        note: 'Snorkeling and island drums',
      },
      {
        place: 'Hawaii',
        note: 'Hula and shave ice',
      },
      {
        place: 'London, England',
        note: 'Scones and double-decker buses',
      },
      {
        place: 'Florida',
        note: 'Sandcastles and key lime pie',
      },
      {
        place: 'Alaska',
        note: 'Skiing and the northern lights',
      },
      {
        place: 'Cozumel, Mexico',
        note: 'Diving and mariachi',
      },
      {
        place: 'Chicago, Illinois',
        note: 'Deep-dish pizza and the blues',
      },
      {
        place: 'Richmond, Virginia',
        note: 'My own cozy bed!',
      },
    ],
    ending: {
      heading: 'The End...Or Is It?',
      headingSilent: true,
      text: "Here is what I learned: the whole world is full of friendly people, yummy food, and music that makes your feet want to move. And the best part is that the same is true right outside my front door!\n\nRiding my bike down my own street, with the wind in my hair, felt just like an adventure too. Maybe an adventure is not about how far you go. Maybe it's about saying yes, saying hello, and keeping your eyes wide open.\n\nSo where should I go next? Turn the page and tell me!\n\nLove, Camille",
    },
  },
  {
    id: "camilles-great-big-wonderful-adventure",
    // old address (before the spelling fix) still works
    aliases: ["camiles-great-big-wonderful-adventure"],
    to: "/stories/camilles-great-big-wonderful-adventure",
    title: "Camille's Great Big Wonderful World Adventure",
    menuLabel: "Camille's Great Big Adventure",
    author: "Camille",
    tagline: "Seven continents. One small suitcase. A silver flute.",
    description: "Camille the doll travels to all seven continents with a tiny suitcase and a silver flute: jazz in New York, Andean flutes in Peru, a cafe waltz in Paris, lanterns in Marrakech, dancing in India, taiko drums in Japan, starry skies in Australia and the coldest concert in Antarctica.",
    tags: [
      "Picture book",
      "Printable",
      "Longer read",
      "Read aloud"
    ],
    image: "/stories/camilles-great-big-wonderful-adventure/00.jpg",
    imageAlt: "Camille the doll in a pink sequined dress and turquoise boots, holding a silver flute beside a sticker-covered pink suitcase in front of a giant globe",
    imagePosition: "center 35%",
    printPdf: "/stories/camilles-great-big-wonderful-adventure/camilles-great-big-wonderful-adventure-booklet.pdf",
    pages: [
      {
        heading: "Chapter 1: A Very Small Suitcase and a Very Big World",
        text: "Camille was not an ordinary doll.\n\nWell, she looked like an ordinary doll. She had bright blue eyes, fluffy blonde hair, and a pink sparkly dress that glittered whenever she danced.\n\nBut Camille had a secret.\n\nShe was a world traveler.\n\nAnd not just any world traveler. Camille had climbed mountains, sailed across oceans, tasted foods with names she couldn't pronounce, and once danced for three hours at a wedding where she didn't understand a single word anyone was saying.\n\nShe understood the music, though.\n\nCamille always understood the music.\n\nOne sunny morning in Virginia, Camille stood beside her little pink suitcase, studying a map of the world.\n\n\"Seven continents,\" she whispered. \"Seven enormous, extraordinary continents.\"\n\nShe traced a finger across the map.\n\nNorth America. South America. Europe. Africa. Asia. Australia. Antarctica.\n\nThen she looked at her suitcase.\n\nIt was very small.\n\nInside were four outfits, a toothbrush, a tiny notebook, a pencil, and her most precious possession: a silver flute.\n\n\"Perfect!\" Camille declared. \"Everything I need!\"\n\nShe did not pack seven pairs of shoes. She did not pack a hair dryer. She certainly did not pack a television.\n\n\"Why carry things,\" she liked to say, \"when you can carry memories instead?\"\n\nCamille put on her favorite pink sequined dress and turquoise boots.\n\nShe kissed her two best friends, Emerson and Norah, goodbye and promised to write from every stop.\n\n\"Will you be scared?\" Emerson asked.\n\n\"Probably sometimes!\" Camille said cheerfully.\n\n\"Will you get lonely?\" Norah asked.\n\n\"Maybe a little!\"\n\n\"Then why are you smiling?\"\n\nCamille grinned.\n\n\"Because I haven't even left yet, and I've already learned something wonderful.\"\n\n\"What's that?\"\n\n\"That you can be a little scared and very excited at the same time!\"\n\nAnd with that, she rolled her tiny suitcase down the driveway.\n\nHer great big adventure had begun.",
        image: "/stories/camilles-great-big-wonderful-adventure/01.jpg",
        imageAlt: "Camille waving goodbye as she rolls her pink suitcase down a sunny Virginia driveway while her two best friends wave from the porch"
      },
      {
        heading: "Chapter 2: The City That Never Sleeps (North America)",
        text: "Camille's first airplane landed in New York City.\n\nShe pressed her nose against the window as enormous buildings rose toward the clouds.\n\n\"Goodness gracious!\" she gasped. \"It's like somebody planted skyscraper seeds!\"\n\nNew York was loud.\n\nTaxis honked. Trains rumbled. Street musicians played saxophones, drums, guitars, and instruments Camille had never seen before.\n\nShe loved it immediately.\n\nFor breakfast, she visited a little bakery where the owner handed her a warm bagel with cream cheese.\n\n\"Good morning!\" he said.\n\n\"Good morning!\" Camille answered.\n\n\"You visiting?\"\n\n\"Every continent on Earth!\"\n\nThe baker blinked.\n\n\"That's a pretty big trip for someone so small.\"\n\nCamille took a tremendous bite of her bagel.\n\n\"Good thing I have a tremendous appetite!\"\n\nThat afternoon, she wandered into Central Park and heard the most marvelous sound.\n\nA jazz band was playing beneath the trees.\n\nCamille stopped dancing only long enough to unzip her suitcase and pull out her flute.\n\n\"May I join you?\"\n\nThe trumpet player smiled.\n\n\"Can you keep up?\"\n\nCamille raised one eyebrow.\n\n\"Can you?\"\n\nThe band laughed.\n\nAnd then the music began.\n\nThe trumpet went BA-BA-BWAAA!\n\nThe drums went TSS-BOOM-TSS!\n\nAnd Camille's little flute went TWEE-TWEE-TWEEE!\n\nSoon everyone was clapping, dancing, and laughing.\n\nThat evening, Camille ate dinner at a beautiful restaurant high above the city. Chandeliers sparkled overhead, and a waiter served her a tiny, perfectly arranged plate of pasta.\n\nIt was delicious.\n\nBut Camille thought the bagel had been just as wonderful.\n\nShe opened her notebook.\n\nDear Emerson and Norah,\n\nNew York is HUGE! I played jazz in Central Park and ate breakfast in a bakery and dinner in a restaurant way up in the sky. Both were wonderful!\n\nI learned that the best part of a meal isn't how fancy the restaurant is. It's how happy you feel eating it.\n\nNext stop: South America!\n\nLove, Camille",
        image: "/stories/camilles-great-big-wonderful-adventure/02.jpg",
        imageAlt: "Camille playing her silver flute on a Central Park bench with a jazz band, the Manhattan skyline behind the trees"
      },
      {
        heading: "Chapter 3: Dancing Above the Clouds (South America)",
        text: "The flight to Peru was long.\n\nVery long.\n\nCamille watched two movies, ate her airplane dinner, took a nap, woke up, read half a book, and looked out the window.\n\nStill flying.\n\n\"Excellent!\" she whispered. \"More time to imagine what's waiting!\"\n\nWhen she landed, she changed into her beautiful blue-and-green dress with its swishy layers and matching bow.\n\nIn the city of Cusco, she learned her first Spanish words.\n\n\"Hola!\" meant hello.\n\n\"Gracias!\" meant thank you.\n\nAnd \"¡Qué rico!\" meant how delicious!\n\nCamille used that last one quite a lot.\n\nAt a market, she tried warm corn, fresh bread, and a bowl of delicious potato soup.\n\n\"¡Qué rico!\" she announced.\n\nThe woman serving the soup laughed.\n\nLater, Camille traveled into the mountains, where the ancient stone city of Machu Picchu stood high among the clouds.\n\nShe stared in amazement.\n\n\"How did people build something so beautiful so long ago?\"\n\nHer guide explained that the Inca people had been remarkable builders who understood stone, mountains, and the land around them.\n\nCamille listened carefully.\n\nThat night, in a nearby village, musicians played traditional Andean melodies on wooden flutes called quenas.\n\nCamille's eyes widened.\n\n\"You play the flute too!\"\n\nOne musician offered to teach her a melody.\n\nIt sounded different from anything she had learned before. The notes floated and curved like birds flying through the mountains.\n\nCamille practiced.\n\nShe squeaked.\n\nShe tried again.\n\nShe squeaked louder.\n\nEveryone laughed kindly, including Camille.\n\nFinally, she found the melody.\n\nThe musician smiled.\n\nTogether they played beneath the stars while the villagers danced.\n\nCamille's little blue-and-green skirt spun round and round.\n\nBefore bed, she wrote another letter.\n\nDear Emerson and Norah,\n\nPeru is magnificent! I visited mountains so high they touched the clouds, learned to say \"¡Qué rico!\" when something tastes delicious, and played a beautiful song with Andean musicians.\n\nMy flute sounded terrible at first. But I learned that being bad at something new is just the beginning of getting good at it.\n\nAlso, potatoes are VERY important here, and I approve completely.\n\nLove, Camille",
        image: "/stories/camilles-great-big-wonderful-adventure/03.jpg",
        imageAlt: "Camille in a blue-and-green dress playing her flute beside an Andean musician with a quena at Machu Picchu, a llama peeking in"
      },
      {
        heading: "Chapter 4: The Most Wonderful Croissant in Paris (Europe)",
        text: "Camille arrived in Paris wearing her sunny yellow flowered dress and a straw hat tied with a pink ribbon.\n\n\"Bonjour!\" she said proudly.\n\nShe had practiced the word all the way across the Atlantic Ocean.\n\n\"Bonjour!\" answered the woman at the bakery.\n\nCamille gazed into the glass display.\n\nCroissants. Éclairs. Macarons. Tarts covered with strawberries.\n\n\"Oh dear,\" Camille whispered. \"I may need to move here.\"\n\nShe ordered a croissant and a cup of hot chocolate.\n\nThe croissant was warm and buttery and so flaky that crumbs scattered down her dress.\n\nCamille carefully picked up one crumb.\n\n\"Too delicious to waste.\"\n\nShe walked along the Seine, admired the bridges, and stared up at the Eiffel Tower.\n\nThat evening, the tower began to sparkle.\n\nCamille gasped.\n\n\"It looks like a thousand tiny stars decided to visit Paris!\"\n\nAt dinner, she visited an elegant French restaurant with white tablecloths, little candles, and a waiter who brought courses so beautiful Camille almost felt bad eating them.\n\nAlmost.\n\nShe tasted delicate vegetables, creamy sauce, and the tiniest chocolate dessert she had ever seen.\n\n\"Magnifique!\" she declared.\n\nThe next morning, she visited a small neighborhood café, where an elderly gentleman was playing an accordion.\n\nCamille sat beside him.\n\n\"Would you like some company?\"\n\nThe gentleman nodded.\n\nShe raised her silver flute, and together they played a cheerful waltz.\n\nAn elderly woman stood up and began to dance.\n\nThen a couple joined her.\n\nThen two children.\n\nBefore long, the entire café was dancing.\n\nCamille twirled so fast her straw hat fell off.\n\nShe caught it with one hand and finished the dance with a bow.\n\n\"Merci beaucoup!\" everyone cheered.\n\nThat night, Camille wrote by the light of her hotel window.\n\nDear Emerson and Norah,\n\nParis smells like fresh bread and flowers! I learned \"bonjour\" and \"merci,\" which means thank you. I ate in a fancy restaurant and a little café, and the café turned into a dance party!\n\nI think the Eiffel Tower is beautiful, but do you know what's even more beautiful? Watching strangers become friends when music starts playing.\n\nI miss you both. I hope you're dancing at home!\n\nLove, Camille",
        image: "/stories/camilles-great-big-wonderful-adventure/04.jpg",
        imageAlt: "Camille laughing and spinning outside a Paris cafe as her straw hat flies off, an accordion player and the Eiffel Tower behind her"
      },
      {
        heading: "Chapter 5: The Music of Marrakech (Africa)",
        text: "Camille's next flight carried her south across the Mediterranean Sea to Morocco, in Africa.\n\nShe arrived in Marrakech, where the buildings glowed pink and orange beneath the afternoon sun.\n\nThe markets were full of colors.\n\nRed carpets. Blue pottery. Golden lanterns. Mountains of fragrant spices.\n\nCamille had never smelled so many wonderful things at once.\n\n\"Marhaba!\" said a shopkeeper.\n\n\"Marhaba!\" Camille replied.\n\nShe learned that it was an Arabic greeting, and that \"shukran\" meant thank you.\n\nShe also heard people speaking Moroccan Arabic and Amazigh languages.\n\n\"More languages!\" Camille exclaimed. \"My notebook is going to be full!\"\n\nAt lunchtime, she visited a tiny restaurant tucked down a narrow lane.\n\nThe cook brought her a steaming tagine filled with vegetables, tender meat, and warm spices.\n\nCamille lifted the lid.\n\nA delicious cloud of steam floated toward her nose.\n\n\"Oh! That smells like a hug!\"\n\nShe ate with fresh bread and finished every bite.\n\nThat evening, she visited a beautiful courtyard restaurant surrounded by carved arches, fountains, and hundreds of glowing lanterns.\n\nMusicians were playing drums and stringed instruments.\n\nCamille asked about the rhythm.\n\nOne drummer tapped out a pattern.\n\nDUM-da-da-DUM!\n\nCamille tried to copy it with her hands.\n\nDUM-da-DUM-da—\n\n\"Oops!\"\n\nShe tried again.\n\nAnd again.\n\nSoon she could clap along.\n\nThen she brought out her flute.\n\nThe musicians welcomed her into their circle, and together they made a new melody.\n\nIt wasn't quite French music.\n\nIt wasn't quite Peruvian music.\n\nIt was something new.\n\nSomething they had created together.\n\nCamille danced beneath the lanterns until her feet were tired and her cheeks hurt from smiling.\n\nDear Emerson and Norah,\n\nMorocco is full of beautiful colors, delicious smells, and wonderful music! I learned \"marhaba\" and \"shukran,\" and ate the tastiest tagine.\n\nTonight, the musicians taught me a rhythm I'd never heard before. I shared a flute melody, and we made something new together.\n\nThe world has so many different kinds of music. I want to hear every single one!\n\nLove, Camille",
        image: "/stories/camilles-great-big-wonderful-adventure/05.jpg",
        imageAlt: "Camille sitting cross-legged with her eyes closed, playing her flute in a Marrakech courtyard full of lanterns and musicians"
      },
      {
        heading: "Chapter 6: A Thousand Colors and a Thousand Smiles (Asia)",
        text: "Camille arrived in Jaipur, India, as the sun rose over the city.\n\nShe wore her blue-and-green dress again, but added colorful bangles she'd bought at a market.\n\nEverywhere she looked, she saw beautiful patterns.\n\nPainted doors. Bright fabrics. Colorful flowers. Intricate carvings.\n\nA friendly shopkeeper greeted her.\n\n\"Namaste!\"\n\n\"Namaste!\" Camille replied.\n\nShe learned that many languages were spoken in India, and that Hindi was one of them.\n\n\"Dhanyavaad,\" she practiced. \"Thank you!\"\n\nAt lunchtime, a family invited Camille to share a homemade meal.\n\nThere was warm naan bread, fragrant rice, dal, and vegetables cooked with delicious spices.\n\nCamille dipped the naan into the dal.\n\nHer eyes widened.\n\n\"Oh, that's wonderful!\"\n\nThe grandmother smiled.\n\n\"Have some more.\"\n\nCamille happily agreed.\n\nThat evening, she attended a celebration with musicians and dancers wearing beautifully colorful clothes.\n\nA musician showed her a tabla, a pair of drums that could make astonishingly complicated rhythms.\n\nCamille listened carefully.\n\nThen she played a melody on her flute.\n\nA girl about Norah's age began teaching her some dance movements.\n\nCamille copied her hands.\n\nThen her feet.\n\nThen everything at once.\n\nShe got completely tangled up and nearly fell over.\n\nThe little girl giggled.\n\nCamille giggled too.\n\n\"Perhaps,\" Camille said, \"we should try that one again.\"\n\nBy the end of the evening, Camille had learned a short dance.\n\nShe had also learned that Indian classical and folk dances could tell stories through movements, rhythm, and expression.\n\n\"Imagine!\" she said. \"You can tell a whole story without saying a word!\"\n\nA few days later, she traveled on to Japan.",
        image: "/stories/camilles-great-big-wonderful-adventure/06.jpg",
        imageAlt: "Camille wobbling with a surprised face as a giggling girl teaches her a dance in front of the pink Hawa Mahal in Jaipur"
      },
      {
        heading: "Chapter 6 continued: Next Stop, Japan!",
        headingSilent: true,
        text: "There she changed into her pink travel jacket, starry teal leggings, and comfortable sneakers.\n\nIn Tokyo, she learned to bow politely and say \"konnichiwa\" for hello and \"arigatō\" for thank you.\n\nShe ate noodles at a tiny ramen shop, where she practiced eating with chopsticks.\n\nThe first noodle slipped away.\n\nThe second noodle slipped away.\n\nThe third noodle landed on her sleeve.\n\nCamille laughed.\n\n\"Well! I seem to be feeding my jacket!\"\n\nBut she kept practicing.\n\nSoon she was happily slurping noodles like everyone around her.\n\nLater, she attended a festival and heard the thunderous rhythms of taiko drums.\n\nDON! DON! DOKO-DON!\n\nCamille loved the energy.\n\nShe played her flute during a quieter musical gathering and learned to listen for the spaces between the notes, not just the notes themselves.\n\nBefore leaving Asia, she sat beside her hotel window and wrote.\n\nDear Emerson and Norah,\n\nAsia is so enormous that I visited two countries and still barely began exploring it!\n\nIn India, I learned a dance that tells a story. In Japan, I learned \"konnichiwa,\" heard incredible drums, and discovered that chopsticks take practice.\n\nI made new friends by trying things I didn't know how to do. I think that's a wonderful way to travel.\n\nLove, Camille",
        image: "/stories/camilles-great-big-wonderful-adventure/07.jpg",
        imageAlt: "Camille winking with a noodle on her pink jacket sleeve at a Tokyo festival, taiko drummers behind her"
      },
      {
        heading: "Chapter 7: A Dance Beneath the Southern Stars (Australia)",
        text: "The flight to Australia was Camille's longest yet.\n\nShe watched the sunrise from above the clouds.\n\nShe watched the sunset.\n\nShe slept.\n\nShe woke up and ate breakfast.\n\nThen she looked at the airplane map.\n\n\"Still over the ocean!\" she said happily.\n\nShe pulled out her notebook.\n\n\"Excellent. I have time to write down everything I want to learn.\"\n\nIn Sydney, she stepped off the airplane and put on her yellow flowered dress again.\n\n\"Hello, Australia!\"\n\nThe Sydney Opera House stood beside the harbor like enormous white sails.\n\nCamille stared at it.\n\n\"That building looks like music!\"\n\nShe spent the afternoon exploring the waterfront, where she met a family who invited her to a picnic.\n\nThey shared fresh fruit, sandwiches, and little chocolate-covered biscuits called Tim Tams.\n\nCamille tried one.\n\nThen another.\n\nThen she politely asked whether it would be possible to have one more.\n\nThat evening, she enjoyed a delicious seafood dinner at a restaurant overlooking the harbor.\n\nThe lights shimmered on the water, and the Opera House glowed in the distance.\n\nBut her favorite part of Australia came the next day.\n\nAt a cultural center, Camille attended a performance featuring Aboriginal musicians and storytellers.\n\nShe learned that Aboriginal and Torres Strait Islander peoples have many distinct cultures, languages, and traditions stretching back thousands of years.\n\nA musician explained how music and storytelling can preserve knowledge about people, places, and history.\n\nCamille listened with enormous interest.\n\nShe didn't interrupt.\n\nShe didn't assume she already understood.\n\nShe asked questions, thanked the performers, and learned the importance of respecting traditions that belong to other communities.\n\nLater, during an open community music activity, she played her flute alongside local musicians.\n\nThat evening, she danced joyfully beneath the stars.\n\nThe sky looked different here.\n\nShe could see constellations she had never seen at home.\n\n\"Even the stars have new stories to tell!\" she whispered.\n\nDear Emerson and Norah,\n\nAustralia is marvelous! I saw the Sydney Opera House, ate Tim Tams, learned about some of the world's oldest living cultures, and made music beneath a sky full of unfamiliar stars.\n\nI learned that being a good traveler means being a good listener. People have wonderful stories to share when you take the time to hear them.\n\nOne continent left!\n\nAnd it's going to be COLD!\n\nLove, Camille",
        image: "/stories/camilles-great-big-wonderful-adventure/08.jpg",
        imageAlt: "Camille with her eyes closed and hands on her cheeks after a bite of chocolate biscuit, Sydney Opera House across the harbor"
      },
      {
        heading: "Chapter 8: The Coldest Concert in the World (Antarctica)",
        text: "Camille had visited six continents.\n\nNow she needed one more.\n\nAntarctica.\n\nShe traveled to the southern tip of South America, where she joined a carefully organized expedition sailing toward the icy continent.\n\nThe journey across the ocean was rough.\n\nThe ship rocked.\n\nThe waves splashed.\n\nCamille looked out the window.\n\n\"Well,\" she said, \"the ocean certainly knows how to dance!\"\n\nAt last, enormous white mountains appeared in the distance.\n\nIcebergs floated across the sea like giant frozen castles.\n\nPenguins waddled along the shore.\n\nSeals rested on the ice.\n\nAnd everything seemed to sparkle.\n\nCamille had never seen anything so beautiful.\n\nShe put on her warmest clothes, a puffy coat over her pink travel outfit, a scarf, mittens, and enormous snow boots.\n\nShe looked down at her feet.\n\n\"I appear to be wearing two small boats.\"\n\nAn expedition guide explained that Antarctica had no permanent towns like the other continents.\n\nInstead, scientists and support teams lived at research stations, studying the ice, oceans, weather, and wildlife.\n\n\"Then who will I dance with?\" Camille asked.\n\nThe guide smiled.\n\n\"Scientists love dancing too.\"\n\nAt the research station, Camille met people from several different countries.\n\nThey spoke different languages.\n\nSome knew English. Some spoke Spanish, French, Mandarin, or other languages.\n\nCamille tried greetings she'd learned along her journey.\n\n\"Hola!\"\n\n\"Bonjour!\"\n\n\"Konnichiwa!\"\n\nEveryone smiled.\n\nThat evening, the scientists invited her to share dinner.\n\nIt wasn't a grand restaurant.\n\nThere were no chandeliers.\n\nNo white tablecloths.\n\nNo fancy waiters.\n\nJust a warm room, a big pot of hearty soup, fresh bread, and a group of people far from home.\n\nCamille thought it was one of the finest dinners she'd ever eaten.\n\nAfterward, she took out her silver flute.\n\n\"Would anyone like a concert?\"\n\nA scientist found a guitar.\n\nAnother tapped a rhythm on the table.\n\nSoon the entire room was singing and laughing.\n\nCamille played a melody that borrowed little pieces of everything she had learned.\n\nA jazz rhythm from New York.\n\nA mountain melody from Peru.\n\nA gentle waltz from Paris.\n\nA lively beat inspired by Morocco.\n\nA dancing phrase she remembered from India.\n\nA peaceful musical pause from Japan.\n\nA cheerful tune from Australia.\n\nAnd then something entirely new.\n\nSomething that belonged to this moment.\n\nWhen she finished, the room was silent.\n\nThen everyone applauded.\n\nOutside, the icy world was still and quiet.\n\nCamille stood by the window, holding her flute.\n\n\"Seven continents,\" she whispered.\n\nShe had done it.\n\nShe wrote her longest letter yet.\n\nDear Emerson and Norah,\n\nI MADE IT TO ANTARCTICA!\n\nThere are penguins and mountains made of ice and the most beautiful silence I've ever heard.\n\nI had dinner with scientists from around the world. We shared soup, bread, stories, and music. It was just as wonderful as any fancy restaurant.\n\nThere aren't many restaurants in Antarctica, but I think I've learned something important.\n\nA table becomes special because of the people sitting around it.\n\nI've visited all seven continents now. But do you know something funny?\n\nThe place I'm most excited to visit next is home.\n\nLove, Camille",
        image: "/stories/camilles-great-big-wonderful-adventure/09.jpg",
        imageAlt: "Camille in a puffy pink coat looking down at her enormous snow boots while a penguin pecks one, beside an Antarctic research station"
      },
      {
        heading: "Chapter 9: The Best Place in the Whole Wide World",
        text: "Camille flew north.\n\nThen north again.\n\nThen a little farther north.\n\nShe slept on airplanes, read books in airports, and watched clouds drift past her windows.\n\nShe didn't mind the long journey.\n\nLong airplane rides had become one of her favorite places to think.\n\nFinally, her plane landed in Virginia.\n\nCamille stepped off wearing her cozy pink jacket and carrying her little suitcase.\n\nIt looked exactly the same as when she'd left.\n\nPerhaps a bit more scratched.\n\nPerhaps a little dusty.\n\nBut still small.\n\nInside, Camille had tucked away a few treasured memories: a tiny postcard, a ribbon, some photographs, her notebook, and her silver flute.\n\nShe hadn't needed to buy much.\n\nShe had brought home something better.\n\nStories.\n\nAt the end of the driveway, Emerson and Norah were waiting.\n\n\"CAMILLE!\"\n\nThey ran toward her.\n\nCamille dropped her suitcase and opened her arms.\n\nThe three friends hugged and laughed and nearly fell into a flower bed.\n\n\"Did you really visit every continent?\" Norah asked.\n\n\"Every single one!\"\n\n\"Did you eat strange things?\" Emerson asked.\n\n\"I ate wonderful things!\"\n\n\"Did you learn all the languages?\"\n\nCamille giggled.\n\n\"Not all of them. Not even close! But I learned how to say hello and thank you in quite a few.\"\n\n\"Did you get scared?\"\n\n\"Sometimes.\"\n\n\"Did you get lonely?\"\n\n\"Sometimes.\"\n\n\"Would you do it all again?\"\n\nCamille thought for a moment.\n\nShe remembered the lights of New York.\n\nThe mountains of Peru.\n\nThe sparkling Eiffel Tower.\n\nThe lanterns of Morocco.\n\nThe dancing in India.\n\nThe drums of Japan.\n\nThe stars over Australia.\n\nAnd the brilliant white ice of Antarctica.\n\nThen she looked at Emerson and Norah.\n\n\"Absolutely,\" she said.\n\n\"But first, I would like a snack.\"\n\nEveryone laughed.\n\nThat evening, they spread a big blanket across the living room floor.\n\nCamille showed them pictures.\n\nShe told stories.\n\nShe taught them a few new words.\n\n\"Bonjour!\"\n\n\"Hola!\"\n\n\"Marhaba!\"\n\n\"Namaste!\"\n\n\"Konnichiwa!\"\n\nThen she took out her silver flute.\n\n\"Would you like to hear my favorite song from the trip?\"\n\n\"Which country is it from?\" Norah asked.\n\nCamille smiled.\n\n\"All of them.\"\n\nShe began to play.\n\nIt started softly, like the wind passing over the mountains.\n\nThen it bounced like New York jazz.\n\nThen it danced like a Parisian waltz.\n\nIt twisted and twirled with rhythms she'd learned from friends around the world.\n\nSoon Emerson was tapping her feet.\n\nNorah was spinning around the room.\n\nAnd Camille was dancing too, her blonde hair flying, her pink jacket swishing, and her heart feeling so full it might burst.\n\nFinally, the music ended.\n\nFor a moment, nobody spoke.\n\nThen Norah asked a question.\n\n\"Camille, what's the most wonderful place in the whole world?\"\n\nCamille thought about it.\n\nShe thought about the food.\n\nThe music.\n\nThe people.\n\nThe astonishing things she'd seen.\n\nAnd finally she answered.\n\n\"The most wonderful place in the world?\"\n\nShe smiled.\n\n\"It's wherever you are when you're sharing something wonderful with someone else.\"\n\nShe looked at her two friends.\n\n\"And right now, that's here.\"",
        image: "/stories/camilles-great-big-wonderful-adventure/10.jpg",
        imageAlt: "Camille hugging her two best friends on a blanket covered in travel photos in a cozy living room"
      }
    ],
    narration: [
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch01.mp3",
        pages: [
          0
        ]
      },
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch02.mp3",
        pages: [
          1
        ]
      },
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch03.mp3",
        pages: [
          2
        ]
      },
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch04.mp3",
        pages: [
          3
        ]
      },
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch05.mp3",
        pages: [
          4
        ]
      },
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch06.mp3",
        pages: [
          5,
          6
        ]
      },
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch07.mp3",
        pages: [
          7
        ]
      },
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch08.mp3",
        pages: [
          8
        ]
      },
      {
        src: "/podcast/stories/camilles-great-big-wonderful-adventure/studio-ch09.mp3",
        pages: [
          9,
          "end"
        ]
      }
    ],
    logTitle: "Camille's Travel Log",
    log: [
      {
        place: "Virginia",
        hello: "Goodbye for now!"
      },
      {
        place: "New York City",
        hello: "Good morning!"
      },
      {
        place: "Cusco and Machu Picchu, Peru",
        hello: "¡Hola!"
      },
      {
        place: "Paris, France",
        hello: "Bonjour!"
      },
      {
        place: "Marrakech, Morocco",
        hello: "Marhaba!"
      },
      {
        place: "Jaipur, India",
        hello: "Namaste!"
      },
      {
        place: "Tokyo, Japan",
        hello: "Konnichiwa!"
      },
      {
        place: "Sydney, Australia",
        hello: "Hello, Australia!"
      },
      {
        place: "Antarctica",
        hello: "Hola! Bonjour! Konnichiwa!"
      },
      {
        place: "Home in Virginia",
        hello: "I'm home!"
      }
    ],
    ending: {
      heading: "Love Always, Camille",
      text: "Later, when Emerson and Norah were getting ready for bed, Camille opened her notebook one last time.\n\nShe turned to a fresh page.\n\nAt the top, she wrote:\n\nDear Emerson and Norah,\n\nThe world is bigger than we can imagine, filled with more languages than we can count, more songs than we could ever sing, and more delicious meals than we could ever eat.\n\nAnd every place has something beautiful to teach us.\n\nTravel light. Listen carefully. Be kind. Try the food. Learn the words. Dance when the music starts.\n\nAnd whenever you can, make a new friend.\n\nThe world is much too wonderful to be afraid of exploring it.\n\nLove always,\n\nCamille\n\nShe closed her notebook.\n\nPut her flute beside her pillow.\n\nAnd climbed into bed.\n\nTomorrow, perhaps, she would start planning her next adventure.\n\nBut tonight?\n\nTonight, Camille dreamed of a great big world.\n\nAnd all the wonderful friends she hadn't met yet.",
      headingSilent: true
    }
  },
  {
    id: 'the-melody-doorway',
    to: '/stories/the-melody-doorway',
    title: 'Norah, Camille, and Emerson: The Melody Doorway',
    menuLabel: 'The Melody Doorway',
    author: 'Norah, Camille & Emerson',
    tagline: 'One silver flute. Two painted maracas. A secret door in Richmond!',
    description:
      "When Camille's silver flute and Emerson's maracas play beside Norah's souvenirs from Italy, London, and Paris, a glowing doorway opens right in Norah's bedroom—and a bouncy Clockwork Fox swipes the flute!",
    tags: ['Picture book', 'Printable', 'Longer read', 'Read aloud'],
    image: '/stories/the-melody-doorway/00.jpg',
    imageAlt:
      'Norah stepping through a glowing purple bookshelf archway out of the Souvenir Skyway flanked by Camille playing her silver flute, Emerson shaking painted maracas, and a bouncy brass Clockwork Fox',
    imagePosition: 'center 30%',
    printPdf: '/stories/the-melody-doorway/the-melody-doorway-booklet.pdf',
    printPdfSingleSided: '/stories/the-melody-doorway/the-melody-doorway-booklet-single-sided.pdf',
    pages: [
      {
        heading: '1. Home Sweet Richmond',
        text: `Rain tapped a steady rhythm against the window of Norah's purple bedroom in Richmond, Virginia. Downstairs, something delicious was sizzling on the stove—probably Daddo's famous pasta, with Mommo humming over the salad bowl.

Norah—eight years old, brown eyes bright, new earrings glinting in the lamp light—zipped up her favorite purple starry hoodie and lined up three treasures on her bookshelf. There was a painted ceramic tile from Italy, a mini London Eye snow globe, and a tiny silver Eiffel Tower from Paris.

On the rug below, her two dolls were definitely not sitting still.

Camille stretched her sparkly magenta boots and tossed her blonde hair. "Seven continents, Norah. Seven! From jazz in New York to penguins in Antarctica. Don't you miss packing a suitcase?"

Emerson flopped dramatically onto a purple throw pillow, her two black pigtails bouncing. "Camille, I've been to Mexico, and I brought back the best maracas on the planet. You know what I learned?"

"What?" Norah asked, grinning.

"That home is better," Emerson announced. "Home has snacks. Home has zero bumpy airplanes. And home has me."`,
        image: '/stories/the-melody-doorway/01.jpg',
        imageAlt:
          'Norah sitting on her purple bedroom rug arranging souvenirs from Italy, London, and Paris while doll-sized Camille holds her silver flute and Emerson lounges on a pillow with painted maracas',
      },
      {
        heading: '2. The Jam Session That Opened a Door',
        text: `"Oh, come on, sister," Camille teased, raising her silver flute. "Not even a tiny adventure? Right here in Richmond?"

"Only if it has a spotlight," Emerson shot back. She sprang off the pillow in one theatrical leap and gave her maracas a crisp CHICKA-CHICKA-BOOM!

Camille laughed and answered with a bright, swooping melody on her silver flute—a tune that sounded a little bit like Paris and a little bit like starlight. Norah grinned and started clapping the beat in between: clap, clap, pause—clap!

Then something impossible happened.

The Italian tile on the bookshelf began to glow warm gold. The London Eye snow globe started to spin all by itself, scattering tiny violet sparks. And the miniature Eiffel Tower chimed like a crystal bell—TING!

The three sounds braided together in midair, swirling toward the center of the bookshelf. With a soft WHOOSH that smelled like rain, warm croissants, and magic, the wooden shelves slid cleanly apart.

Right there in Norah's bedroom wall stood a glowing doorway of purple light and drifting silver music notes.

Norah blinked. "Well," she whispered. "Emerson, you did ask for a spotlight."`,
        image: '/stories/the-melody-doorway/02.jpg',
        imageAlt:
          'Emerson leaps off a purple pillow shaking maracas while Camille plays her silver flute and Norah claps as the glowing souvenirs part the wooden bookshelf into a purple musical doorway',
      },
      {
        heading: '3. Welcome to the Souvenir Skyway',
        text: `"Remember the rule," Norah whispered, glancing once toward her closed bedroom door. "If Mommo or Daddo calls up the stairs, we have to be back."

"Quick peek!" Camille promised, already tiptoeing to the threshold. "Five minutes, tops!"

Emerson squinted into the purple glow, tucked her maracas into her jacket belt, and marched right past her sister. "Fine. Somebody has to make sure you don't accidentally move to another continent before dinner."

Together they stepped through—and stopped dead in their tracks.

They were standing on a wide, sunlit plaza floating high in a lavender-pink sky. Everywhere they looked, pieces of Norah's and Camille's favorite trips had been stitched together into one impossible wonderland. Ahead curved a glowing bridge of bumpy Italian cobblestones. Beyond it, a miniature London Eye turned lazily through cotton-candy clouds. And far across the misty valley, a sparkling mini Eiffel Tower rose like a lantern made of stars.

"Whoa," Norah breathed. "It's like my souvenir shelf grew up!"

"It's magnificent," Camille gasped.

"It's very shiny," Emerson admitted, peeking over the edge of a cloud. "Still no snacks, though."`,
        image: '/stories/the-melody-doorway/03.jpg',
        imageAlt:
          'Norah, Camille, and Emerson step through the glowing bookshelf doorway onto a floating sky-plaza overlooking a golden Italian cobblestone bridge, a glowing London Eye, and a sparkling Eiffel Tower',
      },
      {
        heading: '4. The Brass-and-Starlight Snatch',
        text: `Camille lifted her silver flute to play a hello—just like she had in Peru, Morocco, and Antarctica.

FWEET!

Before she finished the second note, a golden blur rocketed out from behind a stone lamppost.

BOING! TICK-TICK-BOING!

It was a little fox—only a bit taller than Camille—made of gleaming burnished brass and swirling golden starlight. Tiny clockwork gears whirred inside its pointed ears, and its glowing tail curled into a brass winding key.

"Hey—!" Camille yelped.

With one acrobatic bounce off Norah's purple sneaker, the Clockwork Fox neatly plucked the silver flute right out of Camille's hands! It tumbled midair, landed on its paws, blew straight into the flute—

HONK-SQUEAK-SKRONK!

—flinched at its own terrible noise, tucked the flute proudly under its chin, and bounded away across the cobblestones toward the distant Eiffel Spire!

Behind them, the glowing doorway back to Richmond sputtered. The floating music notes dimmed, and the doorway shrank down to the size of a tiny brass keyhole.

"Uh-oh," Norah said, her stomach dropping. "It needs the flute and the maracas to stay open!"`,
        image: '/stories/the-melody-doorway/04.jpg',
        imageAlt:
          'A bouncy brass Clockwork Fox leaps midair with Camille’s silver flute leaving crooked musical sparks while the doorway back to Richmond shrinks into a tiny glowing keyhole',
      },
      {
        heading: '5. The Home Team Takes the Lead',
        text: `Camille stared at her empty hands, then at the shrunken keyhole, then at the long misty road stretching across the clouds. Her bright blue eyes went wide.

For the first time in seven continents, Camille didn't have a plan.

"I've never lost my flute," she whispered, her voice trembling just a little. "Not on a mountain in Peru. Not on a ship to Antarctica. And if Mommo calls for dinner—"

"Hey," Norah said gently, crouching down so she was eye-level with her two dolls. "Take a deep breath. We're right here."

Emerson stepped squarely in front of her sister and put her hands on her hips. Her pigtails practically sparkled with determination.

"Listen to me, Camille," Emerson said. "You've taken on the whole wide world, and you are awesome at it. You know every language, every airplane, every fancy dessert. But right now? We're three feet from our own bedroom, and that sneaky little toaster-fox thinks it can out-bounce me."

She whipped out both painted maracas and gave them a fierce, steady shake. SHAKA-SHAKA-CLACK!

"Today," Emerson declared, "the home team leads. Norah, you're the navigator. Camille, you're my backup dancer. Let's go get your flute!"

For the first time since the fox vanished, Camille smiled.`,
        image: '/stories/the-melody-doorway/05.jpg',
        imageAlt:
          'Norah kneels warmly to reassure Camille while Emerson steps boldly into the spotlight raising both sparkling painted maracas under the shrunken purple keyhole',
      },
      {
        heading: '6. The Cobblestone Beat',
        text: `They hurried onto the curving Italian bridge—and froze.

Every time Norah took a step, the golden cobblestones ahead faded into thin air, turning clear as glass.

"Whoa!" Norah hopped back, checking the floating stones like a scientist studying a puzzle. "Wait a second—look at the pattern! Remember the bumpy cobblestones in Italy? These only light up when there's a beat!"

Sure enough, wherever a faint echo drifted off the stones, they glowed solid for one heartbeat, then vanished again.

Camille frowned. "Without my flute, how do we make enough music to cross?"

Emerson cracked her knuckles—or at least pretended to. "Step aside, everyone. It's showtime."

She hopped onto the first stone and struck a dramatic pose. SHAKA! The next stone lit up bright gold. SHAKA-BOOM! Two more flashed into place!

"Follow my feet!" Emerson called over her shoulder, turning the bridge into the world's highest dance floor. "Step left! Shake right! Spin like a pizza chef in Italy! Ciao, gravity!"

Norah burst out laughing and danced right behind her, sneakers tapping in time, while Camille twirled along with her hands on her hips, giggling so hard she almost forgot to be worried. Step by step, beat by beat, Emerson danced them all the way across the sky.`,
        image: '/stories/the-melody-doorway/06.jpg',
        imageAlt:
          'Emerson dances across the floating Italian bridge shaking her maracas so golden soundwave ripples turn translucent glass cobblestones solid gold for Norah and Camille',
      },
      {
        heading: '7. The Jammed Starry Wheel',
        text: `On the far side of the bridge loomed the miniature London Eye—still ten times taller than Norah, its glass pods glowing like soap bubbles. Halfway up, its giant silver spokes were jammed tight in a thick tangle of purple storm-clouds.

From somewhere near the Eiffel Spire in the distance floated a truly awful sound:

FWEET-BLAAAAT-PING!

"Definitely our fox," Norah said, shading her eyes. "If we can ride this wheel to the top, we can see the fastest way to the spire!"

Camille tugged at the gate. "It's stuck completely solid."

Norah leaned closer to the spinning hub, eyes narrowing. "Look! The gears aren't broken—they're just gummed up with sleepy cloud-fluff. When things vibrate at the right frequency, they shake loose. Like in science!"

"Frequency?" Emerson grinned, raising her maracas high. "You mean I get to be as loud as I want and it counts as science?"

"Give it everything you've got!" Norah cheered.

Emerson planted her boots, puffed out her cheeks, and unleashed the fastest, wildest maraca solo Richmond had ever heard—CHICKA-CHICKA-CHICKA-RATTLE-BOOM! Norah drummed on the railing while Camille clapped double-time.

The wheel trembled. Puff! Puff! POP! The tangled clouds burst into glittering mist, the gears clicked free, and the starry London Eye swept them smoothly up into the sky!`,
        image: '/stories/the-melody-doorway/07.jpg',
        imageAlt:
          'Emerson stands on the stone railing unleashing pink-and-gold maraca soundwaves that pop tangled purple storm-clouds off the London Eye gears while Norah points and Camille claps',
      },
      {
        heading: '8. Zooming Through the Cloud-Chunnel',
        text: `From the very top pod of the London Eye, the whole Souvenir Skyway glittered below them—and there, perched on the balcony of the sparkling Eiffel Spire, sat the glowing Clockwork Fox, poking Camille's silver flute with one confused brass paw.

"There it is!" Camille cried. "Wait—how do we cross that giant gap of clouds before dinner?"

Norah gasped and pointed straight down to the base of the wheel. Curving out of the mist and plunging under the sea of silver clouds was a glowing glass railway tunnel, pulsing with cool blue-and-violet lights.

"The Chunnel!" Norah shouted, bouncing on her toes. "Mommo and I rode a train right under the sea from London to Paris! Look—there's a little silver car waiting!"

Minutes later, the three of them piled into the sleek glass coaster-pod. Emerson climbed straight into the front seat like a roller-coaster captain, pigtails whipping back before they even moved.

"Hold onto your hats, your flutes—well, future flutes—and your homework!" Emerson yelled. "ALL ABOARD FOR PARIS!"

ZOOOOOM!

The glass car shot downward, plunging under the ocean of clouds! Glowing cloud-fish and shimmering starlight bubbles raced past the curved glass roof as the pod banked, looped, and rocketed straight up onto the plaza of the sparkling Eiffel Spire.`,
        image: '/stories/the-melody-doorway/08.jpg',
        imageAlt:
          'Emerson captains the front seat of a glowing glass coaster pod zooming through the blue-and-violet Cloud-Chunnel past glowing cloud-fish while Norah cheers and Camille laughs behind her',
      },
      {
        heading: '9. Showdown at the Sparkling Spire',
        text: `They sprinted up the spiral steps of the mini Eiffel Tower and burst out onto the glowing observation deck.

The Clockwork Fox spun around, startled, clutching Camille's silver flute against its brass chest. Its ear-gears whirred nervously: tick-tick-whirr.

"Gotcha!" Emerson called, stepping out in front. "Hand over my sister's flute, you shiny little sneak!"

The fox didn't run. Instead, it backed up against the railing, tucked its glowing winding-key tail tightly around its paws, and let out one tiny, pathetic puff into the silver flute.

...squeak.

Its amber eyes drooped. The gears in its ears slowed to a sad tick... tock...

Norah slowed down, her sharp eyes softening. "Wait a minute," she whispered. "Look at it. It isn't trying to be mean."

Camille stepped gently beside Emerson, her worry melting into empathy. "You heard us playing through the bedroom wall, didn't you? You just wanted to make music too."

The Clockwork Fox nodded once, shyly, and slid the silver flute carefully across the glowing deck toward Camille's boots. Then it hung its little brass head, tapping one paw nervously on the floor—tap, tap, tap-tap.

And Emerson's eyes lit up like a stage curtain rising.`,
        image: '/stories/the-melody-doorway/09.jpg',
        imageAlt:
          'On the glowing Eiffel Tower deck under a starry sky, the shy Clockwork Fox gently slides Camille’s silver flute toward her boots while Norah crouches and Emerson lights up with an idea',
      },
      {
        heading: "10. Emerson's Big Encore",
        text: `"Hold EVERYTHING!" Emerson announced, clapping her hands together. "Did you hear that paw?!"

Norah grinned. "Wait—it's got rhythm!"

"Not just rhythm," Emerson said, marching right up to the surprised little fox with the biggest smile on the Skyway. "You're clockwork, buddy! You've literally got a metronome built into your ears! You don't need a flute—you need a beat!"

Without hesitating for even a second, Emerson held out one of her own painted maracas.

The Clockwork Fox blinked its amber eyes, sniffed the colorful wooden handle, and wrapped its brass paw around it. It gave one careful shake.

CHICKA!

Its ear-gears spun bright gold! It tried again—CHICKA-CHICKA-BOOM!—and bounced three feet into the air with pure joy.

"Now that's a band!" Emerson cheered, raising her other maraca. "Camille, bring the melody! Norah, conduct the lights! One, two, one-two-three—HIT IT!"

Camille lifted her silver flute and poured out a soaring, glittering tune. Emerson and the Clockwork Fox shook a dazzling duet of Mexican maraca rhythms, bouncing in matching spins. Norah laughed and clapped right in the middle—and all around them, the entire Eiffel Spire burst into a waterfall of twinkling purple and gold lights pulsing in perfect time!`,
        image: '/stories/the-melody-doorway/10.jpg',
        imageAlt:
          'Emerson and the overjoyed Clockwork Fox dance a maraca duet while Camille plays her silver flute and Norah laughs and claps as the Eiffel Spire erupts in purple-and-gold fireworks',
      },
      {
        heading: '11. The Race Back to Richmond',
        text: `Far across the lavender valley, the music hit the shrunken keyhole like sunshine.

WHOOOSH!

The doorway to Norah's bedroom blazed wide open again, glowing bright purple—and right through the shimmering arch drifted a very familiar voice:

"Norah! Wash your hands! Dinner in two minutes!"

"That's Mommo!" Norah yelped, grabbing her satchel. "We've gotta zoom!"

The Clockwork Fox hurried over and carefully pressed Emerson's second maraca back into her hands, its gears purring happily.

"Don't worry," Emerson promised, patting the fox's warm brass head. "You can keep the rhythm right here—and anytime you hear maracas through the wall, you jam right along with us. Deal?"

The fox let out a cheerful brass TING-DING! and bowed low with a flourish of its winding-key tail.

A ribbon of glowing golden music curled down from the tower like a slide, sweeping all three of them right past the London Eye, across the Italian bridge, and straight toward the glowing purple doorway.

"Last one back to Richmond has to set the table!" Emerson whooped, sliding in the lead.`,
        image: '/stories/the-melody-doorway/11.jpg',
        imageAlt:
          'Emerson, Norah, and Camille slide down a glowing ribbon of golden musical notes toward the wide-open purple bookshelf doorway while the Clockwork Fox waves goodbye from the Eiffel Spire',
      },
      {
        heading: '12. Right on Time (Mostly)',
        text: `POP!

They tumbled softly onto Norah's purple rug just as the bookshelf clicked neatly shut—not a single book out of place.

Footsteps climbed the stairs.

"Freeze!" Norah hissed, grinning.

Instantly, Camille and Emerson dove onto the purple bedspread and snapped into classic, motionless doll poses—just a heartbeat before the bedroom door swung open.

Daddo poked his head in, smiling. "Hey, kiddo! Mommo says dinner's on the table. Did I hear music up here?"

Norah glanced innocently at her shelf—at the Italian tile, the London Eye snow globe, and the tiny silver Eiffel Tower, where one last speck of golden starlight quietly winked out.

"Just practicing a new song with Camille and Emerson," Norah said brightly. "Coming right down, Daddo!"

As soon as Daddo's footsteps headed downstairs, Norah looked back at the bed. Camille winked one bright blue eye, her silver flute tucked safe in her lap. Beside her, Emerson slowly tilted one painted maraca in a tiny victory salute.

"See?" Emerson whispered with a grin. "Staying home really is the best adventure in the world."

Norah laughed, flicked off the bedroom light, and raced downstairs to dinner—already wondering what song they should play tomorrow.`,
        image: '/stories/the-melody-doorway/12.jpg',
        imageAlt:
          'Red-haired, red-bearded Daddo smiles from the doorway while Norah grins innocently and doll-sized Camille sneaks a wink and Emerson tilts one painted maraca in a secret salute on the purple bedspread',
      },
    ],
    narration: [
      { src: '/podcast/stories/the-melody-doorway/studio-ch01.mp3', pages: [0] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch02.mp3', pages: [1] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch03.mp3', pages: [2] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch04.mp3', pages: [3] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch05.mp3', pages: [4] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch06.mp3', pages: [5] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch07.mp3', pages: [6] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch08.mp3', pages: [7] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch09.mp3', pages: [8] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch10.mp3', pages: [9] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch11.mp3', pages: [10] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch12.mp3', pages: [11] },
      { src: '/podcast/stories/the-melody-doorway/studio-ch13.mp3', pages: ['end'] },
    ],
    logTitle: 'The Souvenir Skyway Log',
    log: [
      { place: 'Richmond, Virginia', note: "Rainy afternoon jam session in Norah's purple bedroom" },
      { place: 'The Souvenir Skyway Plaza', note: 'A bouncy Clockwork Fox swipes the silver flute!' },
      { place: 'The Cobblestone Bridge (Italy)', note: "Emerson's maraca beat lights up the glass stones" },
      { place: 'The Starry Wheel (London)', note: 'Maraca frequencies shake the storm clouds loose' },
      { place: 'The Cloud-Chunnel', note: 'Zooming under a sea of clouds past glowing cloud-fish' },
      { place: 'The Sparkling Spire (Paris)', note: 'A maraca-and-flute encore with the Clockwork Fox' },
      { place: 'Home in Richmond', note: 'Back on the rug just in time for dinner!' },
    ],
    ending: {
      heading: 'The End',
      text: `Here is Emerson's official review of the Souvenir Skyway: the lights were shiny, the Cloud-Chunnel was fast, and the Clockwork Fox is definitely invited to the next band practice.

Still, the best part of any magical doorway? Knowing it leads straight back to your own purple bedroom in Richmond—just in time for dinner.

Love, Norah, Camille & Emerson`,
    },
  },
]
