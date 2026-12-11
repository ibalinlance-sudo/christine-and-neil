import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The site shows the bride first, as the couple's lettering reads: "Christine and Neil"
  groom: "Neil",
  bride: "Christine",
  groomFull: "Neil",
  brideFull: "Christine",
  monogram: ["C", "N"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // transparent PNG, dark shapes (made from monogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from coupleName.png)
  nameImage: "/monogram/couple-name.webp",
  // white lettering for the dark loading screen and the hero photo (made from coupleNamenew.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "", // the couple's wedding hashtag, if they have one ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony at 2:00 PM, reception at 5:00 PM
  dateISO: "2027-01-15T14:00:00+08:00",
  dateLabel: "January 15, 2027",
  endISO: "2027-01-15T22:00:00+08:00", // end of the reception (for search engines' event listing)

  meta: {
    title: "Christine & Neil · January 15, 2027 · Wedding Invitation",
    description: "Together with their families, Christine & Neil joyfully invite you to celebrate their wedding on Friday, January 15, 2027 — ceremony at 2:00 PM at Iglesia ng Dios kay Cristo Jesus, Pinambaran, San Miguel, Bulacan, and reception at 5:00 PM at Elegants Events Place, San Juan, San Miguel, Bulacan. Open your invitation and kindly RSVP by December 21, 2026.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (1200 × 630 JPEG made from og/LinkPreview.png)
    image: "/og/christine-neil-preview.jpg",
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 630,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/Saksi%20Ang%20Langit%20Orchestra%20Cover%20%40decemberavenue.mp3", // "Saksi Ang Langit" (Orchestra Cover)

  // Ceremony at the church, reception at the events place (components/Venues.tsx shows them as two venues).
  ceremony: {
    label: "Ceremony",
    name: "IGLESIA NG DIOS KAY CRISTO JESUS, HALIGI AT SUHAY NG KATOTOHANAN",
    address: "Pinambaran, San Miguel, Bulacan",
    time: "2:00 PM",
    image: "ceremony",
    images: ["/images/details/ceremony-1.webp", "/images/details/ceremony-2.webp"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Iglesia+ng+Dios+kay+Cristo+Jesus+Pinambaran+San+Miguel+Bulacan",
  },
  reception: {
    label: "Reception",
    name: "Elegants Events Place, Resort and Catering Services",
    address: "San Juan, San Miguel, Bulacan",
    time: "5:00 PM",
    image: "reception",
    images: ["/images/details/reception-1.webp", "/images/details/reception-2.webp"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Elegants+Events+Place+Resort+and+Catering+Services+San+Juan+San+Miguel+Bulacan",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "", // the section hides itself until a YouTube link is added
    thumbnail: "/images/landscape/couples%20(4).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "Our love story",
    title: "From Hello to Forever",
    intro: "From a simple hello to a promise of forever.",
    chapters: [
      { when: "2019", title: "A Simple Hello", image: "/images/portrait/couples%20(1).webp",
        text: "Our story began in 2019, when we were both still in college — one in the fourth year and the other in the second. What started with simple hi’s and hello’s slowly blossomed into meaningful conversations and a connection that grew deeper with time." },
      { when: "The pandemic", title: "Apart, Yet Closer", image: "/images/portrait/couples%20(2).webp",
        text: "Then came the pandemic, which kept us physically apart but never stopped us from growing closer through endless chats and video calls." },
      { when: "Her birthday", title: "The Day She Said “Yes”", image: "/images/portrait/couples%20(3).webp",
        text: "On her birthday, a special surprise was planned with the help of her family. Little did she know that the day would become even more memorable, as it was also the day she said “yes” and we officially began our journey together as a couple." },
      { when: "Officially us", title: "Our First Photo as a Couple", image: "/images/portrait/couples%20(4).webp", text: "Our very first photo as a couple — a little shy, a lot happy, and the start of a whole new chapter. Looking back, we had no idea how many beautiful moments were still waiting for us." },
      { when: "One year together", title: "Our First Anniversary", image: "/images/portrait/couples%20(5).webp", text: "One whole year of choosing each other. We celebrated our first anniversary grateful for every chat, every call and every moment that brought us closer — and excited for all the years still to come." },
      { when: "2022", title: "Countless Memories", image: "/images/portrait/couples%20(6).webp", text: "With each passing year, our story filled up with countless memories — simple dates, long talks and quiet moments that meant the world to us. Every day together taught us something new about love." },
      { when: "2023", title: "So Much Laughter", image: "/images/portrait/couples%20(7).webp", text: "Laughter has always been our favorite language. Through silly jokes, shared stories and little moments only the two of us understand, we found joy in even the most ordinary days." },
      { when: "2024", title: "Through Every Challenge", image: "/images/portrait/couples%20(8).webp", text: "Not every chapter was easy, but every challenge made us stronger. We learned to hold on to each other, to be patient and kind, and to keep choosing us — no matter what." },
      { when: "2025", title: "Adventures Together", image: "/images/portrait/couples%20(9).webp", text: "From new places to new dreams, every adventure was better side by side. Wherever the road took us, we knew that home was always with each other." },
      { when: "The question", title: "Engaged", image: "/images/portrait/couples%20(10).webp", text: "And then came the question we had both been waiting for. With full hearts, we said “yes” to forever — and began counting down the days until we become one." },
      { when: "2026", title: "Six Years Later", image: "/images/story/2026.webp",
        text: "Six years later, after countless memories, laughter, challenges, and adventures, here we are — ready to turn our beautiful love story into a lifetime commitment." },
      { when: "January 15, 2027", title: "Forever Begins", image: "/images/story/mainpicture.webp",
        text: "On January 15, 2027, before God, our families and our dearest friends, we will finally say “I do.” From a simple hello to a promise of forever — and we would love for you to be there." },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "1:30 PM", label: "Guest Arrival", place: "IGLESIA NG DIOS KAY CRISTO JESUS, HALIGI AT SUHAY NG KATOTOHANAN", note: "Kindly be seated 30 minutes before the ceremony", icon: "guests-arrive" },
    { time: "2:00 PM", label: "Wedding Ceremony", place: "IGLESIA NG DIOS KAY CRISTO JESUS, HALIGI AT SUHAY NG KATOTOHANAN", icon: "entrance" },
    { time: "4:00 PM", label: "Pictorial", icon: "photos" },
    { time: "5:00 PM", label: "Cocktails", place: "Elegants Events Place, Resort and Catering Services" },
    { time: "6:00 PM", label: "Wedding Reception & Program", place: "Elegants Events Place, Resort and Catering Services", icon: "program" },
    { time: "7:00 PM", label: "Dinner", place: "Elegants Events Place, Resort and Catering Services", icon: "feast" },
    { time: "3:00 PM", label: "Grand Exit", note: "End of the program", icon: "car" }, // TODO: tentative time from the couple — confirm
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [] as Hotel[],
  },

  // "Explore Ilocos Norte": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Bulacan",
    intro: "Staying a little longer? Here are a few places we love near the church and the reception.",
    spots: [] as Spot[],
  },

  // "White & Gold, Beige" motif: the attire colours guests are asked to wear
  motif: [
    { name: "Beige", hex: "#F1CAA6" },
    { name: "Cream", hex: "#FCE3C7" },
    { name: "Khaki", hex: "#D3AE84" },
    { name: "Sand", hex: "#E1C7A6" },
    { name: "Taupe", hex: "#C8A482" },
  ],

  dressCode: {
    subtitle: "White & Gold · Beige", // under the title (the motif's name); "" = none
    guideImage: "/images/details/guest-attire.webp", // attire illustration, shown inside the "Guests" group; "" = none (made from guestAttire.png)
    showGuide: true,
    kind: "Semi-Formal Attire", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "Please be in any semi-formal attire. We kindly request our guests to dress according to our wedding motif.", // "" = none
    showGroups: true, // the dress groups (all start closed; tap to open)
    groups: [
      {
        title: "Principal Sponsors",
        gentlemen: "Barong Tagalog",
        ladies: "Filipiniana",
        colors: [],
        image: "/images/details/sponsors.webp",
        hidden: false,
      },
      {
        title: "Secondary Sponsors",
        gentlemen: "White long-sleeves and slacks",
        ladies: "Dress",
        colors: [],
        image: "",
        hidden: false,
      },
      {
        title: "Guests",
        gentlemen: "Semi-formal attire in our wedding motif",
        ladies: "Semi-formal attire in our wedding motif",
        colors: ["#F1CAA6", "#FCE3C7", "#D3AE84", "#E1C7A6", "#C8A482"],
        image: "",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row as a couple, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    { name: "Deo Delos Santos", nickname: "", role: "Family of the Groom", status: "approved" },
    { name: "Shaira Mae G. Juliano", nickname: "", role: "Family of the Groom", status: "approved" },
    { name: "Precy A. Garcia", nickname: "", role: "Family of the Bride", status: "approved" },
    { name: "Michael Angelo A. Delos Reyes", nickname: "", role: "Family of the Bride", status: "approved" },
    { name: "Benjie Reyes", nickname: "", role: "Ninong", status: "approved" },
    { name: "Marissa M. Carpio", nickname: "", role: "Ninang", status: "approved" },
    { name: "Carling Valenzuela", nickname: "", role: "Ninong", status: "approved" },
    { name: "Maritess Salamante", nickname: "", role: "Ninang", status: "approved" },
    { name: "Gaudencio Mendoza", nickname: "", role: "Ninong", status: "approved" },
    { name: "Zenaida G. Maglaque", nickname: "", role: "Ninang", status: "approved" },
    { name: "Cyrus B. Gonzales", nickname: "", role: "Best Man", status: "approved" },
    { name: "Jobelle B. Maturan", nickname: "", role: "Maid of Honor", status: "approved" },
    { name: "David M. Bangit", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Paulmark D. Maglaque", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Dio Dennis Angelo Valenzuela", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Janella Edzehlama", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Rona Baltazar", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Danica B. Gonzales", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Dave Delos Santos", nickname: "", role: "Bible Bearer", status: "approved" },
    { name: "Sharina Jade G. Juliano", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Shiela Marie G. Maglaque", nickname: "", role: "Flower Girl", status: "approved" },
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  // (singers, musicians and coordinators removed at the couple's request)
  crew: [] as CrewGroup[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "December 21, 2026",
    // "A note on guests"
    message:
      "As much as we would love to celebrate with everyone, our venue and guest list are limited. Our wedding is strictly by invitation, and only the names reserved for you on the guest list can be accommodated. Thank you for understanding!",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "search" as RsvpMode,
    // groom's side, then bride's side (one seat each)
    guestList: [
      { name: "Shaira Mae G. Juliano", pax: 1 },
      { name: "Deo Delos Santos", pax: 1 },
      { name: "Ernie Juliano", pax: 1 },
      { name: "Mylene Delos Santos", pax: 1 },
      { name: "Dan Delos Santos", pax: 1 },
      { name: "Dave Delos Santos", pax: 1 },
      { name: "Ernie De Castro", pax: 1 },
      { name: "Debbie De Castro", pax: 1 },
      { name: "Melvin De Castro", pax: 1 },
      { name: "Kristine De Castro", pax: 1 },
      { name: "Macario Granado. Jr.", pax: 1 },
      { name: "Rose Granado", pax: 1 },
      { name: "Kenneth Granado", pax: 1 },
      { name: "Adrian Granado", pax: 1 },
      { name: "Jennilie Granado Velasco", pax: 1 },
      { name: "Mark Velasco", pax: 1 },
      { name: "Larry Ananuevo", pax: 1 },
      { name: "Daisy Ananuevo", pax: 1 },
      { name: "Sarah Maglaque", pax: 1 },
      { name: "Ricardo Maglaque", pax: 1 },
      { name: "Jimmy Granado", pax: 1 },
      { name: "Abegail Granado", pax: 1 },
      { name: "Jo-jo Granado", pax: 1 },
      { name: "Michelle Granado", pax: 1 },
      { name: "Mark Salamante", pax: 1 },
      { name: "Marianne Salamante", pax: 1 },
      { name: "John Bangit", pax: 1 },
      { name: "Joemarie Bangit", pax: 1 },
      { name: "Rosie Bangit", pax: 1 },
      { name: "Joeben Bangit", pax: 1 },
      { name: "Emy Gonzales", pax: 1 },
      { name: "Danica Gonzales", pax: 1 },
      { name: "Tetet Dela Cruz", pax: 1 },
      { name: "Angelita Q. Parungao", pax: 1 },
      { name: "Michael Carlo C. Mariano", pax: 1 },
      { name: "Aira Ronalie P. Santos", pax: 1 },
      { name: "Ma. Gina Francia Tantoco", pax: 1 },
      { name: "Mark Angelo Tantoco", pax: 1 },
      { name: "Jairah Fajardo", pax: 1 },
      { name: "Rose Anne T. Baustista", pax: 1 },
      { name: "John Adams R. Aguilera", pax: 1 },
      { name: "Mary Jane C. Pagdanganan", pax: 1 },
      { name: "Ador V. Valdez", pax: 1 },
      { name: "Cashmere C. Lauriz Trivinio", pax: 1 },
      { name: "Zenaida C. Trivinio", pax: 1 },
      { name: "Lester Dizon", pax: 1 },
      { name: "Krizzia Franz Gonzales", pax: 1 },
      { name: "Sharina Jade G. Juliano", pax: 1 },
      { name: "Steph De Castro", pax: 1 },
      { name: "Feyah De Castro", pax: 1 },
      { name: "Francine C. Pagdanganan", pax: 1 },
      { name: "Michael Angelo Delos Reyes", pax: 1 },
      { name: "Precy Garcia", pax: 1 },
      { name: "Abraham Garcia", pax: 1 },
      { name: "Juliet Asuncion", pax: 1 },
      { name: "Julius Asuncion", pax: 1 },
      { name: "Evangeline Asuncion", pax: 1 },
      { name: "Alexander Asuncion", pax: 1 },
      { name: "Justine Mae Asuncion", pax: 1 },
      { name: "Dan Jose Alexis Asuncion", pax: 1 },
      { name: "Kimberly Peachy Asuncion", pax: 1 },
      { name: "Paul Simon Asuncion", pax: 1 },
      { name: "Celyn Asuncion", pax: 1 },
      { name: "Azriel Zion Asuncion", pax: 1 },
      { name: "Zian Ezekiel Asuncion", pax: 1 },
      { name: "Zander Adriel Asuncion", pax: 1 },
      { name: "Ligaya Dela Cruz", pax: 1 },
      { name: "Angeline Bernabe", pax: 1 },
      { name: "Demmy Bernabe", pax: 1 },
      { name: "Jemyline Bernabe", pax: 1 },
      { name: "Jerry Bernabe", pax: 1 },
      { name: "Annabelle Palmiery", pax: 1 },
      { name: "Efren Palmiery", pax: 1 },
      { name: "Angelo Ma. Palmiery", pax: 1 },
      { name: "Elvira Orteza", pax: 1 },
      { name: "Rizaldy Orteza", pax: 1 },
      { name: "Criselda Orteza", pax: 1 },
      { name: "Veniece Margarett Malaluan", pax: 1 },
      { name: "Ellysse Malaluan", pax: 1 },
      { name: "Precy Santos", pax: 1 },
      { name: "Mayvel Agpalo", pax: 1 },
      { name: "Vince Al Christopher Alcantara", pax: 1 },
      { name: "Rose Ann Dela Cruz", pax: 1 },
      { name: "Rolly Mejia", pax: 1 },
      { name: "Sophia Alcantara", pax: 1 },
      { name: "Erwin Camu", pax: 1 },
      { name: "Emil Lacanilao", pax: 1 },
      { name: "Art Jayson Mendaza", pax: 1 },
      { name: "Marro Canaveral", pax: 1 },
      { name: "Cindy Romero", pax: 1 },
      { name: "Kenji Gabriel", pax: 1 },
      { name: "AJ Rivera", pax: 1 },
      { name: "Hanz Rivera", pax: 1 },
      { name: "Marissa Carpio", pax: 1 },
      { name: "Mikee Carpio", pax: 1 },
      { name: "Sarrah Eugenio", pax: 1 },
      { name: "Joey Rey Castro", pax: 1 },
      { name: "Jenny Gorospe", pax: 1 },
      { name: "Rheza Samulde", pax: 1 },
      { name: "Julius Allen Sua", pax: 1 },
    ] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "FAQs" (the reminders section): a gliding marquee of gold-framed photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Frequently Asked Questions",
    intro: "A few answers to help everyone enjoy our celebration.",
    photos: [
      "/images/story/2022.webp", "/images/story/2023.webp", "/images/story/engagement.webp",
      "/images/story/2024.webp", "/images/story/2025.webp", "/images/story/2026.webp",
      "/images/story/1st-year-anniversary.webp", "/images/story/mainpicture.webp",
    ] as string[],
    items: [
      { title: "What time should I arrive?", text: "We recommend arriving at the church by 1:30 PM, 30 minutes before the ceremony." },
      { title: "What time will the event start and end?", text: "The processional march will begin promptly at 2:00 PM, followed by the wedding ceremony and reception. We hope you can celebrate with us until the program ends!" },
      { title: "Can we take pictures during the ceremony?", text: "Let’s keep the ceremony screen-free and heart-full! Please refrain from taking photos and videos during the ceremony. Feel free to take pictures after the vows and use our official wedding hashtag when sharing!" },
      { title: "Is there a parking area available?", text: "Yes! Ample parking space will be available for our guests." },
      { title: "What if I can’t attend?", text: "We’ll surely miss you! Kindly RSVP “No” through our form so we can plan accordingly." },
      { title: "I already confirmed my attendance but can no longer attend. What should I do?", text: "No worries! Kindly inform us as soon as possible so we can adjust the seating arrangements." },
      { title: "I said “no” but my plans changed. Can I still come?", text: "Please message us first, as our guest list is limited. If a seat becomes available, we will let you know as soon as we can. Kindly do not attend unannounced, as we may not have a seat prepared for you." },
      { title: "Can we choose where to sit at the reception?", text: "All guests will have assigned seats. Our team will assist you upon registration at the reception." },
      { title: "Do we still need to RSVP if we already said “yes” to the couple?", text: "Yes, please. Your formal RSVP helps us finalize the headcount for catering and seating, so every guest has a place prepared for them." },
      { title: "Can I bring a “plus one”?", text: "As much as we would love to celebrate with everyone, our venue and guest list are limited. Our wedding is strictly by invitation, and only the names reserved for you on the guest list can be accommodated." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "Your presence at our wedding is already the greatest gift we could ask for. However, should you wish to give us something more, a monetary gift would be greatly appreciated as we begin this new chapter of our lives together.\n\nThank you for being part of our love story. Your love and generosity mean so much to us.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [
      { bank: "BDO", accountName: "", accountNumber: "********6682", qr: "/QR/BDO.png" },
      { bank: "GCash", accountName: "CH******E EF**E D.", accountNumber: "0977 082 ****", qr: "/QR/Gcash.png" },
    ] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // the section hides itself until an account is added
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: ["stay", "explore"] as string[], // Where to Stay / Explore: no hotels or places listed for this wedding
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow at", // the church is named above it on the card; the resort below
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "01 · 15 · 27"] as string[],
    bouquet: "/decoration/corner-deco.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/portrait/couples%20(46).webp", d: "/images/portrait/couples%20(46).webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(13).webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(13).webp" },
      envRight: { m: "/images/landscape/couples%20(46).webp" },
      envCenter: { m: "/images/portrait/couples%20(6).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(1).webp",
      "/images/portrait/couples%20(5).webp",
      "/images/portrait/couples%20(7).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/g1-m.webp", d: "/images/g2-d.webp" },
      { m: "/images/g3-m.webp", d: "/images/g4-d.webp" },
      { m: "/images/portrait/couples%20(4).webp", d: "/images/g6-d.webp" },
      { m: "/images/g7-m.webp", d: "/images/g8-d.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
