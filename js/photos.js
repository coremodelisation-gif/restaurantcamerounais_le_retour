/* ===== PHOTOS =====
   src : adresse de la photo. Pour utiliser votre propre photo, mettez-la dans le
   dossier "img" et remplacez l'adresse, par exemple src:'img/ndole.jpg'.
   w = largeur d'origine ; r = hauteur / largeur ; x, y = centre de l'assiette (0 à 1) ;
   d = largeur de l'assiette dans la photo (0 à 1) ; k = 1 rond, moins de 1 ovale.
   Les photos Wikimedia sont demandées à la bonne taille : légères sur téléphone, HD sur grand écran. */
const PHOTOS={
 ndole:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Les_plats_du_Cameroun-10.jpg/1280px-Les_plats_du_Cameroun-10.jpg',w:6016,r:0.6676,x:0.47,y:0.5,d:0.655,k:1},
 pouletdg:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Poulet_GD_%28fried_chicken_with_ripe_plantains_and_mixed_vegetables%29.jpg/1280px-Poulet_GD_%28fried_chicken_with_ripe_plantains_and_mixed_vegetables%29.jpg',w:4032,r:0.7500,x:0.54,y:0.5,d:0.74,k:1},
 poisson:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Le_poisson_brais%C3%A9_aux_frites_de_plantain.jpg/1280px-Le_poisson_brais%C3%A9_aux_frites_de_plantain.jpg',w:9000,r:1.3333,x:0.5,y:0.5,d:0.98,k:1},
 eru:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Les_plats_du_Cameroun-2.jpg/1280px-Les_plats_du_Cameroun-2.jpg',w:6016,r:0.6676,x:0.5,y:0.5,d:0.655,k:1},
 mbongo:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Mbongo_Tchobi_%28sauce_noir%29.jpg/960px-Mbongo_Tchobi_%28sauce_noir%29.jpg',w:1080,r:0.7491,x:0.445,y:0.5,d:0.74,k:1},
 soya:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Tope_Ayodeji_Asokere_Asokeretope8_%28The_Northern_SUYA_Spot_Collection%29.jpg/1280px-Tope_Ayodeji_Asokere_Asokeretope8_%28The_Northern_SUYA_Spot_Collection%29.jpg',w:4032,r:0.7500,x:0.5,y:0.5,d:0.74,k:1},
 achu:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/PLAT_DE_TARO_SAUCE_JAUNE_%283%29.jpg/1280px-PLAT_DE_TARO_SAUCE_JAUNE_%283%29.jpg',w:6101,r:0.6666,x:0.49,y:0.5,d:1,k:0.66},
 beignets:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Beignets_haricot_bouillie_%28BHB%29.jpg/1280px-Beignets_haricot_bouillie_%28BHB%29.jpg',w:4464,r:0.6129,x:0.34,y:0.49,d:0.58,k:1},
 plantain:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/A_Plate_of_Fried_Plantain.jpg/960px-A_Plate_of_Fried_Plantain.jpg',w:3024,r:1.3333,x:0.48,y:0.432,d:0.95,k:1},
 citron:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Lime_halves.jpg/1280px-Lime_halves.jpg',w:1839,r:0.6482,x:0.3,y:0.33,d:0.4,k:1},
 piment:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Nigerian_Scotch_Bonnet_Pepper.jpg/1280px-Nigerian_Scotch_Bonnet_Pepper.jpg',w:3000,r:0.6667,x:0.5,y:0.5,d:0.655,k:1},
 poivre:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/White_Peppercorns.jpg/960px-White_Peppercorns.jpg',w:3024,r:1.0000,x:0.5,y:0.5,d:0.92,k:1},
 arachide:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Bowl_of_peanuts_-_stonesoup.jpg/1280px-Bowl_of_peanuts_-_stonesoup.jpg',w:2832,r:1.5028,x:0.5,y:0.53,d:0.96,k:1},
 fruits:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Ensalada_de_Frutas.jpg/960px-Ensalada_de_Frutas.jpg',w:1300,r:0.6215,x:0.5,y:0.5,d:0.61,k:1},
 bissap:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Jus_de_bouye%2C_gingembre_et_bissap_01.jpg/960px-Jus_de_bouye%2C_gingembre_et_bissap_01.jpg',w:3024,r:1.3333,x:0.5,y:0.45,d:0.95,k:1},
 koki:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Koki_manioc.jpg/1280px-Koki_manioc.jpg',w:4144,r:0.7413,x:0.52,y:0.52,d:0.72,k:1},
 gombo:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Les_plats_du_Cameroun-5.jpg/1280px-Les_plats_du_Cameroun-5.jpg',w:6016,r:0.6676,x:0.46,y:0.5,d:0.655,k:1},
 braise:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Poulet_brais%C3%A9%2C_frites_et_bi%C3%A8res..JPG/1280px-Poulet_brais%C3%A9%2C_frites_et_bi%C3%A8res..JPG',w:4000,r:0.7500,x:0.48,y:0.52,d:0.72,k:1},
 accras:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Accras_de_morue_2.jpg/960px-Accras_de_morue_2.jpg',w:5927,r:0.6666,x:0.52,y:0.5,d:0.62,k:1},
 beig2:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Cuisson_traditionnelle_des_beignets_au_haricot.jpg/1280px-Cuisson_traditionnelle_des_beignets_au_haricot.jpg',w:3104,r:1.0000,x:0.5,y:0.5,d:0.92,k:1},
 riz:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/A_plate_of_jollof_rice_at_Sidney_Pizzeria.jpg/960px-A_plate_of_jollof_rice_at_Sidney_Pizzeria.jpg',w:4160,r:0.7500,x:0.52,y:0.5,d:0.72,k:1},
 noces:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Trone_de_mari%C3%A9s_mariage_Cameroun.jpg/960px-Trone_de_mari%C3%A9s_mariage_Cameroun.jpg',w:7360,r:0.6674,x:0.5,y:0.5,d:0.66,k:1},
 partage:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Offrande_de_la_noix_de_cola.jpg/1280px-Offrande_de_la_noix_de_cola.jpg',w:5568,r:0.6667,x:0.45,y:0.56,d:0.6,k:1},
 danseurs:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Danseurs_traditionnels_du_Sud-Cameroun.jpg/960px-Danseurs_traditionnels_du_Sud-Cameroun.jpg',w:4160,r:0.7500,x:0.5,y:0.5,d:0.74,k:1},
 danse:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Danse_traditionnelle_dans_le_diamar%C3%A9.jpg/960px-Danse_traditionnelle_dans_le_diamar%C3%A9.jpg',w:5568,r:0.6667,x:0.45,y:0.5,d:0.66,k:1},
 wax:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/AFRICAN_FABRIC_ON_DISPLAY.jpg/1280px-AFRICAN_FABRIC_ON_DISPLAY.jpg',w:5920,r:0.6667,x:0.5,y:0.5,d:0.655,k:1},
 pagnes:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/PeaceCorpsUganda-Arua.jpg/960px-PeaceCorpsUganda-Arua.jpg',w:3024,r:1.2500,x:0.5,y:0.6,d:0.98,k:1},
 toghu:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Toghu_cloth%2C_north_west_region_cameroon.jpg/960px-Toghu_cloth%2C_north_west_region_cameroon.jpg',w:3000,r:1.3333,x:0.5,y:0.55,d:0.98,k:1},
 marche:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Women_in_a_market_selling_vegetables2.jpg/960px-Women_in_a_market_selling_vegetables2.jpg',w:4608,r:0.6667,x:0.5,y:0.5,d:0.66,k:1},
 wouri:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/River_Wouri_Douala_Cameroon.jpg/960px-River_Wouri_Douala_Cameroon.jpg',w:4032,r:0.7500,x:0.5,y:0.5,d:0.74,k:1},
 kribi:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Kribi_plage_lascape.jpg/960px-Kribi_plage_lascape.jpg',w:4000,r:0.7480,x:0.5,y:0.5,d:0.74,k:1},
 plaque:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Plaque_Rue_Championnet_-_Paris_XVIII_%28FR75%29_-_2021-08-04_-_1.jpg/960px-Plaque_Rue_Championnet_-_Paris_XVIII_%28FR75%29_-_2021-08-04_-_1.jpg',w:3242,r:0.5441,x:0.5,y:0.5,d:1,k:0.54},
 rue:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Rue_Championnet_-_Paris_XVIII_%28FR75%29_-_2021-08-05_-_2.jpg/960px-Rue_Championnet_-_Paris_XVIII_%28FR75%29_-_2021-08-05_-_2.jpg',w:4032,r:0.7500,x:0.5,y:0.5,d:0.74,k:1},
 metro:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Panneau_Station_Porte_Clignancourt_M%C3%A9tro_Paris_Ligne_4_-_Paris_XVIII_%28FR75%29_-_2022-07-05_-_2.jpg/960px-Panneau_Station_Porte_Clignancourt_M%C3%A9tro_Paris_Ligne_4_-_Paris_XVIII_%28FR75%29_-_2022-07-05_-_2.jpg',w:5335,r:0.2036,x:0.5,y:0.5,d:1,k:0.2},
 montmartre:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Paris_-_Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre_-_2025-09-30_23-31-57_001.jpg/960px-Paris_-_Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre_-_2025-09-30_23-31-57_001.jpg',w:9228,r:0.8114,x:0.5,y:0.5,d:0.8,k:1},
 kondre:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/PLAT_DE_KONDRE.png/1280px-PLAT_DE_KONDRE.png',w:5616,r:0.6667,x:0.49,y:0.52,d:0.62,k:1},
 nkui:{src:'https://upload.wikimedia.org/wikipedia/commons/5/53/Nkui.jpg',w:480,r:1.3333,x:0.33,y:0.62,d:0.6,k:1},
 okok:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Okok_and_kassava.jpg/1280px-Okok_and_kassava.jpg',w:4608,r:0.6667,x:0.52,y:0.5,d:0.77,k:0.86},
 khati:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Les_plats_du_Cameroun-4.jpg/1280px-Les_plats_du_Cameroun-4.jpg',w:6016,r:0.6676,x:0.37,y:0.5,d:0.655,k:1},
 katikati:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/PLAT_DE_KATI_KATI.jpg/1280px-PLAT_DE_KATI_KATI.jpg',w:6720,r:0.6667,x:0.5,y:0.5,d:0.655,k:1},
 corn:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Plat_de_ma%C3%AFs_avec_haricots_-_sp%C3%A9cialit%C3%A9_de_la_r%C3%A9gion_nord-ouest_du_Cameroun.jpg/960px-Plat_de_ma%C3%AFs_avec_haricots_-_sp%C3%A9cialit%C3%A9_de_la_r%C3%A9gion_nord-ouest_du_Cameroun.jpg',w:1344,r:1.3385,x:0.51,y:0.62,d:0.94,k:1},
 pistache:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/G%C3%A2teaux_de_pistache.jpg/960px-G%C3%A2teaux_de_pistache.jpg',w:1250,r:0.7200,x:0.52,y:0.5,d:0.7,k:1},
 mafe:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Sauce_d%27Arachide_02.jpg/960px-Sauce_d%27Arachide_02.jpg',w:3024,r:1.3333,x:0.52,y:0.48,d:0.94,k:1},
 gingembre:{src:'https://upload.wikimedia.org/wikipedia/commons/e/ee/Jus_de_gingembre-2025.jpg',w:810,r:1.3333,x:0.56,y:0.47,d:0.86,k:1},
 folere:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/A_glass_of_hibiscus_tea_03_%28cropped%29.jpg/960px-A_glass_of_hibiscus_tea_03_%28cropped%29.jpg',w:2212,r:1.3657,x:0.5,y:0.47,d:0.96,k:1},
 palme:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/R%C3%A9colte_du_vin_de_palme_%28Cameroun%29_%288%29.jpg/960px-R%C3%A9colte_du_vin_de_palme_%28Cameroun%29_%288%29.jpg',w:2448,r:1.3333,x:0.5,y:0.45,d:0.96,k:1},
 export:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/33.Export.JPG/960px-33.Export.JPG',w:2429,r:1.3343,x:0.5,y:0.56,d:0.97,k:1},
 mutzig:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Bi%C3%A8re_M%C3%BCtzig_vendue_en_Tunisie..jpg/960px-Bi%C3%A8re_M%C3%BCtzig_vendue_en_Tunisie..jpg',w:1216,r:1.3799,x:0.5,y:0.5,d:0.97,k:1},
 biere:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Glass_of_beer_with_bottles_in_the_background.jpg/960px-Glass_of_beer_with_bottles_in_the_background.jpg',w:1574,r:0.7433,x:0.37,y:0.5,d:0.73,k:1},
 ananas:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/2020-06-23_19_26_52_A_glass_of_Dole_Pineapple_Juice_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/960px-2020-06-23_19_26_52_A_glass_of_Dole_Pineapple_Juice_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg',w:3024,r:1.3333,x:0.5,y:0.42,d:0.98,k:1},
 miondo:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Plat_camerounais_Ndol%C3%A8_au_baton_de_manioc_et_manioc_pil%C3%A9.jpg/960px-Plat_camerounais_Ndol%C3%A8_au_baton_de_manioc_et_manioc_pil%C3%A9.jpg',w:1280,r:0.7500,x:0.54,y:0.5,d:0.74,k:1},
 batons:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Batons_de_Manioc_et_Miondo.jpg/960px-Batons_de_Manioc_et_Miondo.jpg',w:4608,r:0.5723,x:0.5,y:0.5,d:0.57,k:1},
 pepper:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Fish_pepper_soup.jpg/1280px-Fish_pepper_soup.jpg',w:1920,r:1.3333,x:0.49,y:0.52,d:0.86,k:1},
 avocat:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Avocado_salad.jpg/960px-Avocado_salad.jpg',w:2952,r:1.0000,x:0.5,y:0.5,d:0.96,k:1},
 cafe:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Cup_of_coffee_surrounded_by_beans.jpg/1280px-Cup_of_coffee_surrounded_by_beans.jpg',w:3857,r:0.7073,x:0.5,y:0.5,d:0.58,k:1},
 ndole2:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Ndol%C3%A8_royal_sawa_au_crabe.jpg/1280px-Ndol%C3%A8_royal_sawa_au_crabe.jpg',w:2000,r:0.6665,x:0.45,y:0.5,d:0.655,k:1},
 eru2:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Les_plats_du_Cameroun-7.jpg/1280px-Les_plats_du_Cameroun-7.jpg',w:6016,r:0.6676,x:0.5,y:0.5,d:0.655,k:1},
 bouillon:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Les_plats_du_Cameroun-9.jpg/1280px-Les_plats_du_Cameroun-9.jpg',w:6016,r:0.6676,x:0.63,y:0.55,d:0.6,k:1},
 tablee:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Les_plats_du_Cameroun-11.jpg/1280px-Les_plats_du_Cameroun-11.jpg',w:6016,r:0.6676,x:0.5,y:0.5,d:0.655,k:1},
 geste:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Les_plats_du_Cameroun-14.jpg/1280px-Les_plats_du_Cameroun-14.jpg',w:5402,r:0.6675,x:0.52,y:0.5,d:0.655,k:1},
 danseur:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Le_danseur_bamil%C3%A9k%C3%A9.jpg/1280px-Le_danseur_bamil%C3%A9k%C3%A9.jpg',w:5568,r:0.6667,x:0.5,y:0.5,d:0.655,k:1},
 toporange:{src:'img/toporange.webp',w:900,r:1,x:.5,y:.5,d:0.94,k:1},
 topgrenadine:{src:'img/topgrenadine.webp',w:900,r:1,x:.5,y:.5,d:1,k:1},
 topananas:{src:'img/topananas.webp',w:900,r:1,x:.5,y:.5,d:1,k:1},
 toppamplemousse:{src:'img/toppamplemousse.webp',w:900,r:1,x:.5,y:.5,d:1,k:1},
 djino:{src:'img/djino.webp',w:900,r:1,x:.5,y:.5,d:1,k:1},
};
function photo(nom,px){
  const p=PHOTOS[nom];if(!/\/\d+px-/.test(p.src))return p.src;
  const v=px*Math.min(devicePixelRatio||1,2),l=[330,500,960,1280,1920].filter(n=>n<p.w);
  return p.src.replace(/\/\d+px-/,`/${l.find(n=>n>=v)||l.at(-1)}px-`);
}
function assiette(nom,alt='',px=300){
  const p=PHOTOS[nom],z=1.02/p.d,l=50-p.x*z*100,t=50-p.y*z*p.r/p.k*100;
  return `<span style="--k:${p.k}"><img src="${photo(nom,px*.88*z)}" alt="${alt}" style="width:${(z*100).toFixed(2)}%;left:${l.toFixed(2)}%;top:${t.toFixed(2)}%"></span>`;
}
document.querySelectorAll('.pl[data-p]').forEach(e=>e.innerHTML=assiette(e.dataset.p,e.dataset.alt||'',e.clientWidth||300));
/* Photos rectangulaires : <figure class="fo" data-f="nom"> */
document.querySelectorAll('.fo[data-f]').forEach(e=>{const p=PHOTOS[e.dataset.f],b=e.getBoundingClientRect();e.insertAdjacentHTML('afterbegin',`<img src="${photo(e.dataset.f,Math.max(b.width,b.height/p.r)||400)}" alt="${e.dataset.alt||''}" loading="lazy">`)});
