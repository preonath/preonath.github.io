// Moving cover photos: every page banner cross-fades through 4-5 photos while each one
// slowly zooms (Ken Burns). Photos are listed per banner class: [path, background-position, size].
(function () {
  var I = "/files/img/", T = "/training/";
  var SLIDES = {
    "hero-banner": [
      [I + "front_page/brain_spatial_cover.jpg", "center", "contain"],
      [I + "research/research_banner_nextseq.jpg", "center 35%"],
      [I + "front_page/HCA_1.jpeg", "center 40%"],
      [I + "conferences/paratyphi_a_b/cat_15.jpeg", "center 50%"],
      [I + "front_page/bacterial_genomics_1.jpg", "center 50%"]
    ],
    "academics-banner": [
      [I + "academics/sust_main_entrance.jpg", "center 60%"],
      [I + "cam_sust/cam_sust_4.jpg", "center 40%"],
      [I + "nib_research/nib_research_1.jpg", "center 40%"],
      [I + "shikhon/shikhon_1.jpg", "center 45%"],
      [I + "cam_sust/cam_sust_1.jpg", "center 40%"]
    ],
    "experience-banner": [
      [I + "nib_research/nib_research_1.jpg", "center 35%"],
      [I + "training/Nasal_Swab_Cell_Isolation_scRNA_Sequencing_and_Analysis/NSCI_10.jpg", "center 40%"],
      [I + "front_page/HIVE_2.jpg", "center 50%"],
      [I + "front_page/culture_1.jpeg", "center 50%"],
      [I + "front_page/ai_in_public_health_1.jpeg", "center 45%"]
    ],
    "research-banner": [
      [I + "research/research_banner_nextseq.jpg", "center 35%"],
      [I + "front_page/HIVE_1.jpg", "center 50%"],
      [I + "front_page/Microscopy.jpg", "center 30%"],
      [I + "research/Genomics/NextSeq_Sequencing_load_2.jpg", "center 50%"],
      [I + "front_page/ont_1.jpg", "center 45%"]
    ],
    "publications-banner": [
      [I + "front_page/HCA_1.jpeg", "center 40%"],
      [I + "front_page/HCA_4.jpeg", "center 30%"],
      [I + "conferences/CZI_NP_Swab_single_cell/HCA_2025_8.jpeg", "center 30%"],
      [I + "conferences/paratyphi_a_b/cat_1.jpeg", "center 35%"],
      [I + "conferences/single_cell_atlas/HCA_3.jpeg", "center 35%"]
    ],
    "conference-banner": [
      [I + "front_page/cat_5.jpeg", "center 35%"],
      [I + "conferences/paratyphi_a_b/cat_15.jpeg", "center 50%"],
      [I + "conferences/CZI_NP_Swab_single_cell/HCA_2025_2.jpeg", "center 45%"],
      [I + "conferences/single_cell_atlas/HCA_9.jpeg", "center 55%"],
      [I + "conferences/paratyphi_a_b/cat_11.jpeg", "center 50%"]
    ],
    "teaching-banner": [
      [I + "front_page/bacterial_genomics_1.jpg", "center 50%"],
      [I + "teaching/Bacterial_Genomics_&_Antimicrobial_Resistance_Workshop/bacterial_genomics_10.jpg", "center 35%"],
      [I + "teaching/AI_in_Public_Health/ai_in_public_health_5.jpeg", "center 45%"],
      [I + "teaching/Bacterial_Genomics_&_Antimicrobial_Resistance_Workshop/bacterial_genomics_4.jpeg", "center 45%"],
      [I + "teaching/Bioinformatics_for_Biotechnology_Research/nib_traning_1.jpg", "center 50%"]
    ],
    "training-banner": [
      [T + "Advanced_Bioinformatics_Training_Sanger_Institute/Workshop_India.jpeg", "center 40%"],
      [I + "covers/hca_bangkok_2024.jpg", "center 45%"],
      [I + "training/Serocalculator_Workshop/SCW_0.jpeg", "center 45%"],
      [I + "training/Advanced_Bioinformatics_Training_Sanger/ABTS_3.jpeg", "center 40%"],
      [I + "training/Industrial_Training/IdT_1.jpg", "center 60%"]
    ],
    "skills-banner": [
      [I + "front_page/Microscopy.jpg", "center 30%"],
      [I + "training/Advanced_Bioinformatics_Training_Sanger/ABTS_4.jpeg", "center 40%"],
      [I + "research/Genomics/NextSeq_Sequencing_load_3.jpg", "center 50%"],
      [I + "teaching/Bacterial_Genomics_&_Antimicrobial_Resistance_Workshop/bacterial_genomics_12.jpg", "center 40%"],
      [I + "front_page/HIVE_2.jpg", "center 50%"]
    ],
    "achievements-banner": [
      [I + "physics_olympiad/physics_olympiad_1.jpg", "center 40%"],
      [I + "astro_olympiad/astro_olympiad_1.jpg", "center 45%"],
      [I + "biology_olympiad/biology_olympiad_1.jpg", "center 40%"],
      [I + "talk_participation/talk_participation_1.jpg", "center 40%"],
      [I + "front_page/Awarwed_from_Zafor_Iqbal.jpg", "center 35%"]
    ]
  };
  var HOLD = 6000; // ms each photo stays before fading to the next
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".hero-banner, .photo-banner").forEach(function (b) {
    var key = Object.keys(SLIDES).filter(function (k) { return b.classList.contains(k); })[0];
    if (!key) return;
    var list = SLIDES[key], wrap = document.createElement("div"), slides = [];
    wrap.className = "cover-slides";
    wrap.setAttribute("aria-hidden", "true");
    list.forEach(function (s, i) {
      var d = document.createElement("div");
      d.className = "cover-slide" + (i === 0 ? " on" : "");
      d.style.backgroundPosition = s[1] || "center";
      if (s[2]) d.style.backgroundSize = s[2];
      d.style.animationDelay = (-i * 4) + "s"; // each photo drifts in a different phase
      d._src = s[0];
      wrap.appendChild(d); slides.push(d);
    });
    var load = function (d) { if (d && !d._loaded) { d.style.backgroundImage = 'url("' + d._src + '")'; d._loaded = true; } };
    load(slides[0]); load(slides[1]); // only the next photo is fetched ahead of time
    b.insertBefore(wrap, b.firstChild);
    b.classList.add("has-slides");
    if (still || slides.length < 2) return;
    var i = 0;
    setInterval(function () {
      if (document.hidden) return;
      slides[i].classList.remove("on");
      i = (i + 1) % slides.length;
      slides[i].classList.add("on");
      load(slides[(i + 1) % slides.length]);
    }, HOLD);
  });
})();
