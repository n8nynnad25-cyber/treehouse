import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/config";

import bitoque from "@public/images/bitoque.jpg";
import braisedBeef from "@public/images/braised-beef.jpg";
import cocktailLamp from "@public/images/cocktail-lamp.jpg";
import cocktailPour from "@public/images/cocktail-pour.jpg";
import cocktailRow from "@public/images/cocktail-row.jpg";
import cocktailVinyl from "@public/images/cocktail-vinyl.jpg";
import deckCovered from "@public/images/deck-covered.jpg";
import eventDeck from "@public/images/event-deck.jpg";
import eventDisco from "@public/images/event-disco.jpg";
import eventFlowers from "@public/images/event-flowers.jpg";
import eventTable from "@public/images/event-table.jpg";
import fruit from "@public/images/fruit.jpg";
import gardenDusk from "@public/images/garden-dusk.jpg";
import gardenLantern from "@public/images/garden-lantern.jpg";
import gardenLights from "@public/images/garden-lights.jpg";
import gardenLongTable from "@public/images/garden-long-table.jpg";
import gardenPalms from "@public/images/garden-palms.jpg";
import gardenTerrace from "@public/images/garden-terrace.jpg";
import gardenTree from "@public/images/garden-tree.jpg";
import gratin from "@public/images/gratin.jpg";
import grillEmbers from "@public/images/grill-embers.jpg";
import grillFlames from "@public/images/grill-flames.jpg";
import grillHanging from "@public/images/grill-hanging.jpg";
import grillRibs from "@public/images/grill-ribs.jpg";
import grillSmoke from "@public/images/grill-smoke.jpg";
import grillTongs from "@public/images/grill-tongs.jpg";
import lagostim from "@public/images/lagostim.jpg";
import lobsterEmbers from "@public/images/lobster-embers.jpg";
import lobsterGrill from "@public/images/lobster-grill.jpg";
import palmsEvening from "@public/images/palms-evening.jpg";
import picaPau from "@public/images/pica-pau.jpg";
import picanha from "@public/images/picanha.jpg";
import pineapples from "@public/images/pineapples.jpg";
import samosas from "@public/images/samosas.jpg";
import skewers from "@public/images/skewers.jpg";
import tacos from "@public/images/tacos.jpg";

export type SiteImage = {
  src: StaticImageData;
  alt: Localized;
  /** True only for a stock photo standing in for a real one. */
  placeholder: boolean;
};

/** A photo of the real restaurant. */
export const real = (src: StaticImageData, en: string, pt: string): SiteImage => ({
  src,
  alt: { en, pt },
  placeholder: false,
});

/** A temporary stock photo. Using one brings back the "illustrative" notice. */
export const stock = (src: StaticImageData, en: string, pt: string): SiteImage => ({
  src,
  alt: { en, pt },
  placeholder: true,
});

/**
 * EVERY PHOTO ON THE SITE
 * All of them come from the restaurant's own Instagram and Facebook pages.
 * To replace one, save the new photo over the file of the same name in
 * public/images and update its two descriptions here.
 */
export const images = {
  gardenDusk: real(gardenDusk, "Woven lanterns and trees over the Tree House garden at dusk, with a long timber table in front", "Candeeiros de vime e árvores sobre o jardim do Tree House ao anoitecer, com uma mesa comprida de madeira"),
  gardenTree: real(gardenTree, "Blue table and white chairs beside the thick trunk of a tree", "Mesa azul e cadeiras brancas junto ao tronco largo de uma árvore"),
  gardenPalms: real(gardenPalms, "White chair and table among palms on the tiled terrace", "Mesa e cadeira brancas entre palmeiras no terraço"),
  gardenLongTable: real(gardenLongTable, "Long timber table beside a cushioned bench under a woven lamp", "Mesa comprida de madeira junto a um banco com almofadas, sob um candeeiro de vime"),
  gardenTerrace: real(gardenTerrace, "Turquoise tables in the leafy garden terrace", "Mesas azul-turquesa no terraço ajardinado"),
  gardenLights: real(gardenLights, "Strings of fairy lights falling from the tree at night", "Cordões de luzes a cair da árvore à noite"),
  gardenLantern: real(gardenLantern, "Woven lantern glowing among the branches", "Candeeiro de vime aceso entre os ramos"),
  palmsEvening: real(palmsEvening, "Tables seen through palm leaves in the evening", "Mesas vistas através de folhas de palmeira ao fim do dia"),
  deckCovered: real(deckCovered, "Covered dining area with white chairs, blue and yellow cushions and a view of the trees", "Zona de refeições coberta, com cadeiras brancas, almofadas azuis e amarelas e vista para as árvores"),
  grillFlames: real(grillFlames, "Tall flames around meat on the grill", "Chamas altas à volta da carne na grelha"),
  grillSmoke: real(grillSmoke, "Smoke rising from steaks over glowing coals", "Fumo a subir dos bifes sobre as brasas"),
  grillEmbers: real(grillEmbers, "Large cuts of meat hanging above glowing embers", "Peças grandes de carne suspensas sobre as brasas"),
  grillHanging: real(grillHanging, "Meat hanging over the charcoal grill in the garden", "Carne suspensa sobre a grelha a carvão no jardim"),
  grillRibs: real(grillRibs, "Charred cuts of meat on a hot grill", "Peças de carne bem tostadas na grelha quente"),
  grillTongs: real(grillTongs, "Steak turned with tongs beside an open flame", "Bife virado com uma pinça junto à chama"),
  skewers: real(skewers, "Beef skewers with coarse salt over the fire", "Espetadas de carne com sal grosso sobre o lume"),
  lobsterGrill: real(lobsterGrill, "Halved lobster tails, grilled and seasoned", "Caudas de lagosta abertas, grelhadas e temperadas"),
  lobsterEmbers: real(lobsterEmbers, "Lobster tails cooking over embers", "Caudas de lagosta a grelhar sobre as brasas"),
  picanha: real(picanha, "Picanha with farofa, greens, salsa and a bowl of black beans", "Picanha com farofa, couve, vinagrete e uma taça de feijão preto"),
  picaPau: real(picaPau, "Bowl of pica-pau, strips of beef in sauce with herbs", "Taça de pica-pau, tiras de carne em molho com ervas"),
  lagostim: real(lagostim, "Creamy crayfish served in a bowl with toasted bread", "Lagostim cremoso servido numa taça com pão torrado"),
  bitoque: real(bitoque, "Steak topped with a fried egg, with chips, rice and sauce", "Bife com ovo a cavalo, batatas fritas, arroz e molho"),
  braisedBeef: real(braisedBeef, "Braised meat in dark sauce with potatoes", "Carne estufada em molho escuro com batatas"),
  samosas: real(samosas, "Crisp triangular pastries with a dipping sauce", "Chamuças estaladiças com molho"),
  tacos: real(tacos, "Platter of small filled tacos on black beans", "Travessa de pequenos tacos recheados sobre feijão preto"),
  gratin: real(gratin, "Golden gratin in a metal pan", "Gratinado dourado numa caçarola de metal"),
  fruit: real(fruit, "Platter of watermelon, pineapple, grapes and orange", "Travessa de melancia, ananás, uvas e laranja"),
  pineapples: real(pineapples, "Fresh pineapples beside the grill", "Ananases frescos ao lado da grelha"),
  cocktailLamp: real(cocktailLamp, "Pink cocktail with raspberries under a crystal table lamp", "Cocktail cor-de-rosa com framboesas sob um candeeiro de mesa de cristal"),
  cocktailVinyl: real(cocktailVinyl, "Two margaritas beside a record player, on a red checked cloth", "Duas margaritas ao lado de um gira-discos, sobre uma toalha aos quadrados vermelhos"),
  cocktailRow: real(cocktailRow, "Eight colourful cocktails lined up on the bar", "Oito cocktails coloridos alinhados no balcão"),
  cocktailPour: real(cocktailPour, "Fruit cocktail poured from a jug into a glass", "Cocktail de fruta servido de um jarro para o copo"),
  eventTable: real(eventTable, "Garden table set for a party under paper lanterns", "Mesa posta no jardim para uma festa, sob balões de papel"),
  eventDeck: real(eventDeck, "Timber deck with paper lanterns and coloured seating", "Deck de madeira com balões de papel e assentos coloridos"),
  eventDisco: real(eventDisco, "Party corner with mirror balls and paper lanterns", "Recanto de festa com bolas de espelhos e balões de papel"),
  eventFlowers: real(eventFlowers, "Large arrangement of red anthuriums on a lace tablecloth", "Grande arranjo de antúrios vermelhos sobre uma toalha de renda"),
} satisfies Record<string, SiteImage>;

export const hasPlaceholderImages = Object.values<SiteImage>(images).some((image) => image.placeholder);
