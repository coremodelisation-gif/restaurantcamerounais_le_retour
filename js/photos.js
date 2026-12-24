/* ===== PHOTOS =====
   src : adresse de la photo. Pour utiliser votre propre photo, mettez-la dans un
   dossier "img" et remplacez l'adresse, par exemple src:'img/ndole.jpg'.
   r = hauteur / largeur de la photo ; x, y = centre de l'assiette (0 à 1) ;
   d = largeur de l'assiette dans la photo (0 à 1) ; k = 1 rond, moins de 1 ovale. */
const PHOTOS={
 ndole:{src:'https://upload.wikimedia.org/wikipedia/commons/9/91/Ndol%C3%A8_%C3%A0_la_viande%2C_morue_et_crevettes.jpg',r:0.7531,x:0.5,y:0.5,d:1,k:0.75},
 pouletdg:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Poulet_D.G_du_Chef_Alex_Bella_Ola.jpeg/960px-Poulet_D.G_du_Chef_Alex_Bella_Ola.jpeg',r:1.1546,x:0.5,y:0.475,d:0.97,k:1},
 poisson:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Poisson_brais%C3%A9_de_Tayap.jpg/960px-Poisson_brais%C3%A9_de_Tayap.jpg',r:0.7500,x:0.5,y:0.5,d:1,k:0.74},
 eru:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Garri_and_Eru.jpg/960px-Garri_and_Eru.jpg',r:1.0879,x:0.576,y:0.597,d:0.76,k:1},
 mbongo:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Mbongo_Tchobi_%28sauce_noir%29.jpg/960px-Mbongo_Tchobi_%28sauce_noir%29.jpg',r:0.7491,x:0.445,y:0.5,d:0.74,k:1},
 soya:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Brochettes_de_viande_de_boeuf.JPG/960px-Brochettes_de_viande_de_boeuf.JPG',r:0.6670,x:0.5,y:0.5,d:1,k:0.66},
 achu:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Taro_sauce_jaune_avec_peau_de_boeuf.jpg/960px-Taro_sauce_jaune_avec_peau_de_boeuf.jpg',r:0.6667,x:0.5,y:0.5,d:1,k:0.66},
 beignets:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Beignets_-_Bouillie_-_haricots.jpg/960px-Beignets_-_Bouillie_-_haricots.jpg',r:0.7500,x:0.31,y:0.574,d:0.57,k:1},
 plantain:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/A_Plate_of_Fried_Plantain.jpg/960px-A_Plate_of_Fried_Plantain.jpg',r:1.3333,x:0.48,y:0.432,d:0.95,k:1},
 citron:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/07441jfCuisine_Breads_Fruits_Baliuag_Landmarks_Bulacanfvf_13.jpg/960px-07441jfCuisine_Breads_Fruits_Baliuag_Landmarks_Bulacanfvf_13.jpg',r:0.7500,x:0.48,y:0.49,d:0.74,k:1},
 piment:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Habanero_pepers.jpg/960px-Habanero_pepers.jpg',r:0.7500,x:0.53,y:0.5,d:0.74,k:1},
 poivre:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/White_Peppercorns.jpg/960px-White_Peppercorns.jpg',r:1.0000,x:0.5,y:0.5,d:0.92,k:1},
 arachide:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Peanuts_%28Arachis_hypogaea%29_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_peeled.jpg/960px-Peanuts_%28Arachis_hypogaea%29_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_peeled.jpg',r:0.6667,x:0.5,y:0.5,d:0.66,k:1},
 fruits:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Ensalada_de_Frutas.jpg/960px-Ensalada_de_Frutas.jpg',r:0.6215,x:0.5,y:0.5,d:0.61,k:1},
 bissap:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Jus_de_bouye%2C_gingembre_et_bissap_01.jpg/960px-Jus_de_bouye%2C_gingembre_et_bissap_01.jpg',r:1.3333,x:0.5,y:0.45,d:0.95,k:1},
 koki:{src:'https://upload.wikimedia.org/wikipedia/commons/d/d8/Koki_and_ripe_plantains.jpg',r:1.0399,x:0.5,y:0.5,d:0.99,k:1},
 gombo:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Sauce_gombo_accompagn%C3%A9_de_pate_de_mais_recycl%C3%A9.jpg/960px-Sauce_gombo_accompagn%C3%A9_de_pate_de_mais_recycl%C3%A9.jpg',r:1.3281,x:0.5,y:0.56,d:0.98,k:1},
 braise:{src:'https://upload.wikimedia.org/wikipedia/commons/5/5f/Poulet_brais%C3%A9_coco.jpg',r:1.0768,x:0.5,y:0.5,d:0.98,k:1},
 accras:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Accras_de_morue_2.jpg/960px-Accras_de_morue_2.jpg',r:0.6666,x:0.52,y:0.5,d:0.62,k:1},
 beig2:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Puff_Puff_Making_series_6.jpg/960px-Puff_Puff_Making_series_6.jpg',r:0.6676,x:0.43,y:0.53,d:0.62,k:1},
 riz:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/A_plate_of_jollof_rice_at_Sidney_Pizzeria.jpg/960px-A_plate_of_jollof_rice_at_Sidney_Pizzeria.jpg',r:0.7500,x:0.52,y:0.5,d:0.72,k:1},
 noces:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Trone_de_mari%C3%A9s_mariage_Cameroun.jpg/960px-Trone_de_mari%C3%A9s_mariage_Cameroun.jpg',r:0.6674,x:0.5,y:0.5,d:0.66,k:1},
 partage:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/La_cuisine_du_village_-_7.jpg/960px-La_cuisine_du_village_-_7.jpg',r:0.6667,x:0.45,y:0.5,d:0.66,k:1},
 danseurs:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Danseurs_traditionnels_du_Sud-Cameroun.jpg/960px-Danseurs_traditionnels_du_Sud-Cameroun.jpg',r:0.7500,x:0.5,y:0.5,d:0.74,k:1},
 danse:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Danse_traditionnelle_dans_le_diamar%C3%A9.jpg/960px-Danse_traditionnelle_dans_le_diamar%C3%A9.jpg',r:0.6667,x:0.45,y:0.5,d:0.66,k:1},
 wax:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Waxprints_in_a_West_African_Shop.jpg/960px-Waxprints_in_a_West_African_Shop.jpg',r:0.6670,x:0.5,y:0.5,d:0.66,k:1},
 pagnes:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/PeaceCorpsUganda-Arua.jpg/960px-PeaceCorpsUganda-Arua.jpg',r:1.2500,x:0.5,y:0.6,d:0.98,k:1},
 toghu:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Toghu_cloth%2C_north_west_region_cameroon.jpg/960px-Toghu_cloth%2C_north_west_region_cameroon.jpg',r:1.3333,x:0.5,y:0.55,d:0.98,k:1},
 marche:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Women_in_a_market_selling_vegetables2.jpg/960px-Women_in_a_market_selling_vegetables2.jpg',r:0.6667,x:0.5,y:0.5,d:0.66,k:1},
 wouri:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/River_Wouri_Douala_Cameroon.jpg/960px-River_Wouri_Douala_Cameroon.jpg',r:0.7500,x:0.5,y:0.5,d:0.74,k:1},
 kribi:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Kribi_plage_lascape.jpg/960px-Kribi_plage_lascape.jpg',r:0.7480,x:0.5,y:0.5,d:0.74,k:1},
 plaque:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Plaque_Rue_Championnet_-_Paris_XVIII_%28FR75%29_-_2021-08-04_-_1.jpg/960px-Plaque_Rue_Championnet_-_Paris_XVIII_%28FR75%29_-_2021-08-04_-_1.jpg',r:0.5441,x:0.5,y:0.5,d:1,k:0.54},
 rue:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Rue_Championnet_-_Paris_XVIII_%28FR75%29_-_2021-08-05_-_2.jpg/960px-Rue_Championnet_-_Paris_XVIII_%28FR75%29_-_2021-08-05_-_2.jpg',r:0.7500,x:0.5,y:0.5,d:0.74,k:1},
 metro:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Panneau_Station_Porte_Clignancourt_M%C3%A9tro_Paris_Ligne_4_-_Paris_XVIII_%28FR75%29_-_2022-07-05_-_2.jpg/960px-Panneau_Station_Porte_Clignancourt_M%C3%A9tro_Paris_Ligne_4_-_Paris_XVIII_%28FR75%29_-_2022-07-05_-_2.jpg',r:0.2036,x:0.5,y:0.5,d:1,k:0.2},
 montmartre:{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Paris_-_Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre_-_2025-09-30_23-31-57_001.jpg/960px-Paris_-_Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre_-_2025-09-30_23-31-57_001.jpg',r:0.8114,x:0.5,y:0.5,d:0.8,k:1},
};
function assiette(nom,alt=''){
  const p=PHOTOS[nom],z=1.02/p.d,l=50-p.x*z*100,t=50-p.y*z*p.r/p.k*100;
  return `<span style="--k:${p.k}"><img src="${p.src}" alt="${alt}" style="width:${(z*100).toFixed(2)}%;left:${l.toFixed(2)}%;top:${t.toFixed(2)}%"></span>`;
}
document.querySelectorAll('.pl[data-p]').forEach(e=>e.innerHTML=assiette(e.dataset.p,e.dataset.alt||''));
/* Photos rectangulaires : <figure class="fo" data-f="nom"> */
document.querySelectorAll('.fo[data-f]').forEach(e=>e.insertAdjacentHTML('afterbegin',`<img src="${PHOTOS[e.dataset.f].src}" alt="${e.dataset.alt||''}" loading="lazy">`));
