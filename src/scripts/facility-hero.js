import gsap from "gsap";

// 施設Heroをすべて取得
const heroes = document.querySelectorAll("#koriyama-hero, #ikoma-hero");

// 施設ごとにアニメーション
heroes.forEach((hero) => {
  const title = hero.querySelector(".hero-title");
  const meta = hero.querySelector(".meta-row");
  const sub = hero.querySelector(".hero-sub");
  const buttons = hero.querySelector(".qc-row");
  const photo = hero.querySelector(".hero-photo");

  // 初期状態
  gsap.set([meta, title, sub, buttons], {
    y: 30,
    opacity: 0,
  });

  gsap.set(photo, {
    clipPath: "inset(0% 0% 100% 0%)",
  });

  // アニメーション
  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  tl.to(meta, {
    y: 0,
    opacity: 1,
    duration: 0.6,
  })
    .to(
      title,
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
      },
      "-=0.3",
    )
    .to(
      sub,
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
      },
      "-=0.4",
    )
    .to(
      buttons,
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
      },
      "-=0.3",
    )
    .to(
      photo,
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
      },
      "-=0.8",
    );
});
