// Moving cover photos: every page banner cross-fades through 4-5 photos while each one
// slowly zooms (Ken Burns). Photos are listed per banner class: [path, background-position, size].
(function () {
  var I = "/files/img/", T = "/training/";
  var SLIDES = {
    "hero-banner": [
      [I + "front_page/brain_spatial_cover.jpg", "center", "contain"],
      [I + "covers/embryo_heart_spatial.jpg", "center", "contain"],
      [I + "covers/mouse_heart_spatial.jpg", "center", "contain"],
      [I + "front_page/HCA_1.jpeg", "center 40%"],
      [I + "conferences/paratyphi_a_b/cat_15.jpeg", "center 50%"],
      [I + "covers/bkk_group_talk.jpg", "center 40%"]
    ],
    "academics-banner": [
      [I + "covers/sust_main_gate_wide.jpg", "center 55%"],
      [I + "covers/sust_shaheed_minar.jpg", "center 55%"],
      [I + "covers/sust_chetona71.jpg", "center 35%"],
      [I + "covers/sust_1km_road.jpg", "center 60%"],
      [I + "covers/sust_central_auditorium.jpg", "center 45%"],
      [I + "cam_sust/cam_sust_1.jpg", "center 40%"],
      [I + "shikhon/shikhon_1.jpg", "center 45%"]
    ],
    "experience-banner": [
      [I + "covers/bkk_computer_you.jpg", "center 40%"],
      [I + "training/Nasal_Swab_Cell_Isolation_scRNA_Sequencing_and_Analysis/NSCI_15.jpg", "center 40%"],
      [I + "training/NIB_Advanced_Bioinformatics_WorkShop/AdNGS_1.jpeg", "center 45%"],
      [I + "covers/bkk_lab.jpg", "center 40%"],
      [I + "teaching/Bacterial_Genomics_&_Antimicrobial_Resistance_Workshop/bacterial_genomics_11.jpg", "center 45%"]
    ],
    "research-banner": [
      [I + "research/research_banner_nextseq.jpg", "center 35%"],
      [I + "covers/bkk_microscope.jpg", "center 40%"],
      [I + "covers/bkk_lab_wide.jpg", "center 45%"],
      [I + "covers/bkk_compute_lab.jpg", "center 45%"],
      [I + "covers/bkk_lab.jpg", "center 40%"]
    ],
    "publications-banner": [
      [I + "front_page/HCA_1.jpeg", "center 40%"],
      [I + "conferences/paratyphi_a_b/cat_8.jpeg", "center 45%"],
      [I + "covers/hca2024_with_team.jpg", "center 35%"],
      [I + "conferences/single_cell_atlas/1720149828436.jpeg", "center 40%"],
      [I + "covers/hca2025_illumina.jpg", "center 45%"]
    ],
    "conference-banner": [
      [I + "front_page/cat_5.jpeg", "center 35%"],
      [I + "conferences/paratyphi_a_b/cat_15.jpeg", "center 50%"],
      [I + "covers/hca2024_group.jpg", "center 40%"],
      [I + "conferences/single_cell_atlas/HCA_9.jpeg", "center 55%"],
      [I + "conferences/paratyphi_a_b/cat_11.jpeg", "center 50%"]
    ],
    "teaching-banner": [
      [I + "front_page/bacterial_genomics_1.jpg", "center 50%"],
      [I + "teaching/Bacterial_Genomics_&_Antimicrobial_Resistance_Workshop/bacterial_genomics_5.jpg", "center 45%"],
      [I + "front_page/ai_in_public_health_1.jpeg", "center 45%"],
      [I + "teaching/Bacterial_Genomics_&_Antimicrobial_Resistance_Workshop/bacterial_genomics_4.jpeg", "center 45%"],
      [I + "teaching/Bacterial_Genomics_&_Antimicrobial_Resistance_Workshop/bacterial_genomics_11.jpg", "center 45%"]
    ],
    "training-banner": [
      [I + "covers/hca_bangkok_2024.jpg", "center 45%"],
      [I + "covers/bkk_group_outdoor.jpg", "center 50%"],
      [I + "training/Serocalculator_Workshop/SCW_0.jpeg", "center 45%"],
      [I + "training/Advanced_Bioinformatics_Training_Sanger/ABTS_5.jpeg", "center 50%"],
      [I + "training/Advanced_Bioinformatics_Training_Sanger/ABTS_8.jpeg", "center 40%"]
    ],
    "skills-banner": [
      [I + "covers/bkk_microscope_2.jpg", "center 40%"],
      [I + "covers/bkk_compute_room.jpg", "center 45%"],
      [I + "covers/bkk_laptops.jpg", "center 45%"],
      [I + "training/Advanced_Bioinformatics_Training_Sanger/ABTS_12.jpeg", "center 45%"],
      [I + "covers/bkk_lab_benches.jpg", "center 45%"]
    ],
    "achievements-banner": [
      [I + "physics_olympiad/physics_olympiad_1.jpg", "center 40%"],
      [I + "biology_olympiad/biology_olympiad_1.jpg", "center 40%"],
      [I + "physics_olympiad/physics_olympiad_2.jpg", "center 45%"],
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
      // photo fills the whole cover (no zoom animation); s[1] keeps the subject in frame.
      // Spatial maps ("contain") sit whole on black.
      var d = document.createElement("div");
      d.className = "cover-slide" + (i === 0 ? " on" : "");
      var fg = document.createElement("div");
      fg.className = "cs-fg";
      fg.style.backgroundSize = s[2] || "cover";
      fg.style.backgroundPosition = s[1] || "center";
      d.appendChild(fg);
      d._layers = [fg];
      d._src = s[0];
      wrap.appendChild(d); slides.push(d);
    });
    var load = function (d) {
      if (d && !d._loaded) {
        d._layers.forEach(function (l) { l.style.backgroundImage = 'url("' + d._src + '")'; });
        d._loaded = true;
      }
    };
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
