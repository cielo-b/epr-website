/** Layered hills, shown at the top of the home page until a photo is uploaded. */
export function Hills() {
  return (
    <svg aria-hidden viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
      <rect width="1440" height="560" fill="#DCE8DF" />
      <circle cx="1090" cy="170" r="70" fill="#F1E3C8" />
      <path d="M0 300 C180 230 320 250 470 290 C640 335 760 220 930 230 C1100 240 1240 300 1440 260 V560 H0 Z" fill="#B7D0BE" />
      <path d="M0 360 C150 320 300 300 430 340 C560 380 700 300 860 310 C1030 320 1150 390 1300 370 C1370 360 1410 345 1440 340 V560 H0 Z" fill="#7FA98B" />
      <path d="M0 420 C120 390 260 380 380 410 C520 445 640 400 780 395 C930 390 1040 450 1190 440 C1300 432 1380 410 1440 405 V560 H0 Z" fill="#3F7D55" />
      <path d="M0 480 C160 455 300 470 460 490 C620 510 760 470 920 470 C1080 470 1220 505 1440 480 V560 H0 Z" fill="#1F5B3A" />
    </svg>
  );
}
