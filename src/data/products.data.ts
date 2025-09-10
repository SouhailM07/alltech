import gamePadCover from "/public/6ZEeWmqH9cS37oJjcqtJy1wio.jpg";
import product2 from "/public/xbiHeFVsvZXuJkr6gD9G8l4BVlQ.jpg";
import product3 from "/public/aEuYQFP9V2vEAqGAemUiUo69Uc.jpg";
import product4 from "/public/DKUPStf71s3Z11LvdJwf9YKY3NY.jpg";
import product5 from "/public/EFxcYveZp0Wwusii7P0jbzhTw.jpg";
import product6 from "/public/Eg8u27Mfu42nThZj8svky8rirGg.jpg";
import product7 from "/public/rQ4tOKchLyy1BZxu8zTSHFXLJBQ.jpg";
import product8 from "/public/sBxBuc29BsFggE7GrXzvNhJq8A.jpg";
import product9 from "/public/tyFWqgL9xH5xG4fAVpplbu5vjNE.jpg";
import product10 from "/public/V3XCdkAddFfoGqKelmUcT44NUPo.jpg";
import product11 from "/public/XU6DGRvG0p3HIg3UwQqeJcTTcUU.jpg";
import product12 from "/public/G26NR3vaDPniJpjcXXAMXPfd3Lw.jpg";

import { ProductCardProps } from "@/components/molecules/ProductCard/ProductCard";

export let hotDeals: ProductCardProps[] = [
  {
    title: "smart watch pro",
    cover: product2,
    price: 50.99,
    sellType: "hot",
    category: "watches",
    description:
      "Introducing our state-of-the-art smartwatch – your ultimate companion for a seamlessly connected lifestyle! Designed to merge style with functionality, this sleek wearable marvel is the epitome of modern sophistication. Stay effortlessly connected to your digital world with advanced features that keep you informed and empowered throughout your day, From receiving notifications and calls to tracking your fitness goals and monitoring your health metrics, this smartwatch ensures you're always in control, no matter where life takes you.Featuring a vibrant touchscreen display, navigate through your apps and messages with ease, all while enjoying crisp clarity and intuitive responsiveness, Whether you're in the boardroom or the gym, this smartwatch adapts to your needs, providing convenient access to all your essential information right at your fingertips.",
  },
  {
    title: "game pad",
    cover: gamePadCover,
    price: 1000,
    sellType: "hot",
    category: "Accessories",
    description:
      "Introducing our cutting-edge gamepad – the ultimate companion for immersive gaming experiences! Crafted with precision engineering and ergonomic design, our gamepad is your gateway to unparalleled control and precision, whether you're battling foes in virtual realms or navigating through intricate puzzles.Dominate the competition with our gamepad's responsive buttons and precise analog sticks, delivering lightning-fast response times and accurate input commands, From executing complex combos to making precise movements, our gamepad ensures you stay one step ahead of your opponents at all times.Immerse yourself in the action with our gamepad's intuitive layout and comfortable grip, providing hours of comfortable gaming without fatigue, Whether you're embarking on epic quests or engaging in intense multiplayer battles, our gamepad keeps you comfortable and in control, so you can focus on what matters most – winning.Designed for versatility and compatibility, our gamepad works seamlessly with a wide range of gaming platforms, including consoles, PCs, and mobile devices, ensuring you can enjoy your favorite games wherever and whenever you want, Its plug-and-play functionality and wireless connectivity make it easy to set up and use, so you can start gaming right away without any hassle.",
  },
  {
    title: "gaming keyboard",
    cover: product12,
    price: 19.99,
    sellType: "hot",
    category: "Keyboard",
    description:
      "Introducing our state-of-the-art gaming keyboard – the pinnacle of precision and performance for every gaming enthusiast! Crafted with meticulous attention to detail, this keyboard is your ultimate gateway to immersive gaming experiences.Designed for lightning-fast response times, each keystroke delivers unparalleled accuracy, ensuring you maintain the competitive edge in every virtual battleground, With customizable RGB backlighting, set the mood and create an electrifying gaming ambiance that enhances every moment of your gameplay.Engineered with durable mechanical switches, every press feels tactile and responsive, providing a satisfying click that enhances your gaming experience, Say goodbye to missed commands and hello to flawless execution as you dominate the gaming arena with unparalleled precision.",
  },
];

export let discounts: ProductCardProps[] = [
  {
    title: "analog-watch",
    cover: product5,
    price: 96,
    discounted: 86,
    sellType: "discounted",
    category: "accessories",
    description:
      "Introducing our timeless Analog Watch, the epitome of classic elegance, Crafted with precision and style, this watch seamlessly blends sophistication with functionality, Its sleek design features a durable stainless steel case and a genuine leather strap for lasting comfort. With precise quartz movement, you can trust its accuracy every time, Whether for formal occasions or everyday wear, this Analog Watch is the perfect accessory to elevate your look, Embrace tradition with a touch of modern refinement – order yours today and make a statement wherever you go!",
  },
  {
    title: "smart watch",
    cover: product11,
    price: 800,
    discounted: 700,
    sellType: "discounted",
    category: "Accessories",
    description:
      "Introducing our cutting-edge Smart Watch, the ultimate fusion of style and functionality, Stay connected and in control with seamless notifications for calls, messages, and social media, Its sleek design complements any outfit, while its robust features empower your active lifestyle.Track your fitness goals with precision, monitoring heart rate, steps, and calories burned in real-time, With built-in GPS, explore new routes confidently, Waterproof and durable, it's your perfect companion for every adventure, Elevate your wrist game and revolutionize your day with our Smart Watch.",
  },
  {
    title: "speaker pro",
    cover: product4,
    price: 19.99,
    discounted: 16.99,
    sellType: "discounted",
    category: "Speaker",
    description:
      "Introducing the Speaker Pro - your ultimate companion for immersive audio experiences! With cutting-edge Bluetooth technology, this sleek speaker effortlessly syncs with your devices for seamless playback. Its powerful 360-degree sound projection fills any space with rich, crystal-clear audio, Equipped with built-in controls and a microphone, it doubles as a hands-free calling device, perfect for busy multitaskers.Plus, its portable design ensures you can take the party wherever you go, Elevate your sound game with the Speaker Pro today!",
  },
];

export let arrivals: ProductCardProps[] = [
  {
    title: "Desk Cooling Fan",
    cover: product8,
    price: 60,
    discounted: 40,
    sellType: "new",
    category: "accessories",
    description:
      "Introducing our desk cooling fan – the ultimate solution for staying cool and comfortable during those long work or study sessions! Designed with efficiency and convenience in mind, our desk fan is the perfect companion for your workspace, ensuring you stay refreshed and focused throughout the day.Beat the heat with our powerful yet quiet desk fan, which delivers a refreshing breeze that keeps you cool and comfortable without disturbing your concentration or workflow, Whether you're working at your desk, studying in your dorm room, or relaxing in your living space, our fan provides instant relief from the sweltering heat, so you can stay productive and comfortable all day long.Featuring adjustable speed settings and a 360-degree rotating head, our desk fan allows you to customize the airflow to your liking and direct it precisely where you need it most, Whether you prefer a gentle breeze or a stronger gust of wind, our fan provides versatile cooling options that adapt to your preferences and needs.",
  },
  {
    title: "laptop stand",
    cover: product9,
    price: 75,
    discounted: 70,
    sellType: "new",
    category: "Accessories",
    description:
      "    Introducing our state-of-the-art laptop stand – the ultimate solution for enhancing your productivity and comfort while working or studying! Engineered with precision and designed for convenience, our laptop stand is the perfect accessory for your workspace, providing ergonomic support and maximizing efficiency.Elevate your laptop to the optimal viewing height with our stand, reducing neck and eye strain and promoting better posture during extended periods of use, Whether you're typing up reports, watching videos, or attending virtual meetings, our stand ensures you're always working at the perfect angle for comfort and productivity.Featuring a sleek and minimalist design, our laptop stand complements any workspace aesthetic and adds a touch of sophistication to your desk or tabletop,Its sturdy construction and non-slip base provide stability and support for your laptop, so you can work with confidence and peace of mind.",
  },
  {
    title: "DSLR Camera",
    cover: product10,
    price: 19.99,
    discounted: 16.99,
    sellType: "new",
    category: "Photography",
    description:
      "Introducing our state-of-the-art DSLR camera – the ultimate tool for capturing life's most memorable moments with unparalleled precision and clarity! Engineered with cutting-edge technology and meticulous craftsmanship, our DSLR camera is designed to empower photographers of all skill levels to unleash their creativity and capture stunning images like never before.Experience photography in its purest form with our DSLR camera's high-resolution sensor and advanced image processing capabilities, From breathtaking landscapes to intimate portraits, every shot is rendered with remarkable detail, vibrant colors, and exquisite clarity, ensuring your memories are preserved with the utmost fidelity.With advanced autofocus and image stabilization technology, our DSLR camera ensures sharp, blur-free images, even in challenging shooting conditions, Whether you're capturing fast-moving subjects or shooting in low-light environments, our camera delivers superior performance and reliability, so you never miss a moment of the action.",
  },
];

export let blackFriday: ProductCardProps[] = [
  {
    title: "2TE SSD Drive",
    cover: product6,
    price: 96,
    discounted: 89,
    sellType: "black friday",
    category: "storage",
    description:
      "Introducing our cutting-edge 2TB SSD Drive, the pinnacle of storage technology, With lightning-fast read and write speeds, this drive will elevate your computing experience to new heights, Its ample 2TB capacity ensures you'll never run out of space for your precious files, photos, and videos, Designed for reliability and durability, it's the perfect solution for both personal and professional use, Say goodbye to sluggish performance and hello to seamless multitasking with this powerhouse SSD, Upgrade today and unlock the full potential of your system.",
  },
  {
    title: "Flash-drive pro",
    cover: product7,
    price: 46,
    discounted: 40,
    sellType: "black friday",
    category: "storage",
    description:
      "Introducing the Flash-Drive Pro, your ultimate storage solution for seamless data management, With lightning-fast USB 3'0 connectivity, transfer files at blazing speeds up to 150MB/s, ensuring efficiency in your workflow, Its sleek, compact design makes it perfect for on-the-go professionals, fitting effortlessly into your pocket or briefcase, Boasting up to 512GB of storage capacity, never worry about running out of space again, Plus, with robust encryption software included, your sensitive data stays secure at all times, Elevate your storage game with the Flash-Drive Pro today!",
  },
  {
    title: "Phone Stand",
    cover: product3,
    price: 11,
    discounted: 10,
    sellType: "black friday",
    category: "mobile",
    description:
      "Introducing our state-of-the-art Bluetooth speaker – your ultimate companion for immersive audio bliss! Designed to deliver unparalleled sound quality, this sleek and compact marvel boasts crystal-clear highs, rich mids, and thumping bass.With seamless Bluetooth connectivity, enjoy wireless freedom to stream your favorite tunes from any device, Whether you're hosting a party, relaxing at home, or on-the-go, this speaker ensures an unforgettable auditory journey.Crafted with premium materials and built to last, it's not just a speaker – it's a statement of style and sophistication, Don't settle for ordinary sound – unleash the power of extraordinary with our Black Friday exclusive offer!",
  },
];
