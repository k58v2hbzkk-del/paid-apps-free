/* n name, f free for, e end, m months until it charges, u official page, w who, h steps, c careful, s source checked */
var Y=function(y,m,d){return new Date(y,m,d).getTime()};
var O=[
{n:'Spotify Premium',k:'Spotify',f:'3 months',e:Y(2027,0,1),d:'December 31',m:3,u:'https://www.spotify.com/premium/',v:'No ads, offline downloads',
 w:'You have never tried Premium before. Individual plan only.',
 h:['Open the page and tap Try 3 months.','Check that it says 0 for your country.','Add a way to pay. You are not charged today.'],
 c:'It is free in the US, UK, Nigeria, Germany, Brazil, Mexico, Pakistan and Bangladesh. India, Indonesia and the Philippines pay a small price. If your country is not here, the page shows your deal.'},
{n:'Gemini paid plan',k:'Gemini',x:'1 year, students',f:'1 year',e:Y(2027,0,1),d:'December 31',m:12,u:'https://one.google.com/ai-student',v:'Google AI Pro in the US, AI Plus elsewhere',
 w:'College students, 18 or older. Over 140 countries, but not Canada or Hong Kong.',
 h:['Sign in with your own Google account.','Prove you are a student. The check can take 2 days, so do it today.','Add a way to pay.'],
 c:'Outside the US you get the smaller plan, AI Plus. Google\'s own pages do not agree on every country, so sign in to see yours.'},
{n:'Apple Music',f:'3 months',e:Y(2027,0,7),d:'January 6',m:3,u:'https://www.apple.com/apple-music/',v:'No ads, offline downloads',
 w:'New subscribers, on an iPhone, iPad, Mac or Vision Pro.',
 h:['Open the page on your Apple device.','Tap Try it free under Individual or Family.','Confirm with your Apple Account.'],
 c:'On Android or Windows you get only 1 month.'},
{n:'Discord Nitro',f:'1 month',e:Date.UTC(2027,0,7,16),d:'January 7',m:1,u:'https://support.discord.com/hc/en-us/articles/45484345266071-1-Month-of-Discord-Nitro-for-Epic-Games-Store-Members',v:'Bigger uploads, HD streaming, custom emoji',
 w:'You had no Nitro in the last 12 months, and you have a free Epic Games account.',
 h:['Add the Discord app to your Epic Games account.','Find Discord in the Epic store and claim Nitro.','Open the email from Epic. It can take 24 hours.','Accept the gift in your own Discord account.'],
 c:'It needs a card and may place a small hold on it, then return it. Claim and accept before January 7. The button opens Discord\'s own guide.'},
{n:'Free PC games',f:'Yours forever',e:Date.UTC(2027,0,7,16),d:'January 7',m:0,u:'https://store.epicgames.com/en-US/free-games',v:'Epic Games holiday giveaway',
 w:'Anyone with a free Epic Games account.',g:1,
 h:['Open the page and sign in.','Tap the free game, then Get.','Come back tomorrow for the next one.'],
 c:'Each holiday game is there for about 24 hours. After you claim it, it stays in your account. You need a PC to play most of them.'},
{n:'Amazon Music Unlimited',f:'3 months',e:Date.UTC(2027,0,11,16),d:'January 11',m:3,u:'https://www.amazon.com/music/unlimited',v:'No ads, plus one audiobook a month',
 w:'New subscribers, where Amazon Music is available.',
 h:['Open the page and sign in to Amazon.','Check that it says 0 for 3 months.','Add a way to pay.'],
 c:'I could not check Amazon\'s own page, so this one comes from news reports. Read the price before you confirm.'}
];
