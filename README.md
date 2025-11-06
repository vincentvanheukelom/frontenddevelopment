# Procesverslag
Markdown is een simpele manier om HTML te schrijven.  
Markdown cheat cheet: [Hulp bij het schrijven van Markdown](https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet).

Nb. De standaardstructuur en de spartaanse opmaak van de README.md zijn helemaal prima. Het gaat om de inhoud van je procesverslag. Besteedt de tijd voor pracht en praal aan je website.

Nb. Door *open* toe te voegen aan een *details* element kun je deze standaard open zetten. Fijn om dat steeds voor de relevante stuk(ken) te doen.





## Jij

<details open>
  <summary>uitwerken voor kick-off werkgroep</summary>

  ### Auteur:
  Vincent van Heukelom

  #### Je startniveau:
  Blauw

  #### Je focus:
  Responsive
 
</details>





## Je website

<details open>
  <summary>uitwerken voor kick-off werkgroep</summary>

  ### Je opdracht:
  https://www.pathe-thuis.nl/over-pathe-thuis

  #### Screenshot(s) van de eerste pagina (small screen): 
  Over Pathé Thuis 
  <img src="readme-images/eerstepagina.jpg" width="375px" alt="omschrijving van de pagina">

  #### Screenshot(s) van de tweede pagina (small screen):
  Pathé Thuis Home 
  <img src="readme-images/tweedepagina.jpg" width="375px" alt="omschrijving van de pagina">
 
</details>



## Toegankelijkheidstest 1/2 (week 1)

<details>
  <summary>uitwerken na test in 2<sup>e</sup> werkgroep</summary>

  ### Bevindingen

1. Screenreaders werken niet altijd goed

Screenreaders vertalen de visuele inhoud van een website naar gesproken tekst. Wanneer code niet goed is opgebouwd, hebben deze hulpmiddelen moeite om de informatie op de juiste manier te interpreteren. Hierdoor kunnen bijvoorbeeld blinden of slechtzienden de pagina niet goed begrijpen.

Op de Pathé websites worden teksten, koppen, knoppen en links niet goed geschreven met de juiste HTML-elementen. Daardoor kan een screenreader niet herkennen wat een knop doet of hoe de structuur van de pagina in elkaar zit. De problemen die ik vaak zie op de website zijn dat knoppen gebouwd met <div> of <span> in plaats van <button>, waardoor ze niet als interactief worden herkend.

Ook zijn koppen niet in logische volgorde geschreven. waardoor de inhoudsstructuur onduidelijk wordt. Ik kwam er wel achter dat dit op sommige plekken op de website ook niet anders kan, maar op sommige plekken moest wel nog bijvoorbeeld een <h2> toegevoegd worden.

Het uiteindelijke gevolg van deze punten is dat mensen die blind of slechtziend zijn belangrijke informatie missen of de website is niet t ebegrijpen voor hun. Ze weten niet welke onderdelen aanklikbaar zijn, of wat de volgorde van content op de website is. Dit kan leiden tot verwarring of het compleet missen van belangrijke functies.


2. Navigeren met toetsenbord is moeilijk

Veel mensen met een motorische beperking of blindheid kunnen alleen navigeren met het toetsenbord. Toetsenbordnavigatie werkt vooral met de Tab-, Enter- en pijltjestoetsen. Hiervoor heeft de website niet genoeg hulp geboden om dit soepel te laten verlopen.Omdat de website hier niet goed op voorbereid is, kan de gebruiker makkelijk vastlopen.

Dit komt vooral omdat de focusindicator (blauwe randje of highlight) onzichtbaar is of verwijderd is via CSS. De dropdownmenu’s en pop-ups sluiten ook niet goed af of zijn niet bereikbaar zonder muis. Het gevolg hiervoor is dat gebruikers die blind, slechtziend of motorisch beperkt zijn, niet efficiënt kunnen navigeren. Ze raken de context kwijt, weten niet waar de focus is, of kunnen niet alle functies gebruiken. Een oplossing hiervoor zou een duidelijke focusstijl maken zijn en deze toevoegen op mijn website

3. Tekst is soms slecht leesbaar

Leesbaarheid is heel belangrijk voor iedereen die de website bezoekt, maar vooral voor mensen met een visuele beperking of dyslexie. Op veel websites is het kleurcontrast tussen tekst en achtergrond niet groot genoeg, of de tekst is te klein, te dun of te dicht op elkaar geplaatst. Hierdoor wordt de leesbaarheid al snel slechter. Ik zie dit op de website van de Pathé ook af en toe voorkomen. Over het algemeen is de leesbaarheid wel voldoende.

4. Afbeeldingen missen beschrijving

Afbeeldingen zonder alt-tekst is het meest voorkomende toegankelijkheidsproblemen op de website. De alt-tekst beschrijft de inhoud of functie van een afbeelding voor mensen die deze niet kunnen zien. Alle beschrijvingen hebben niet zoveel te maken met de foto's en zijn vooral een soort geheugensteuntjes voor de codeurs wat ze inhouden. Hierdoor kunnen blinden en slechtzienden nooit begrijpen wat voor afbeelding zich bevindt op de website.

Het gevolg hiervan is dat gebruikers die een screenreader gebruiken, enkel de aparte beschrijving horen zonder verdere uitleg. Zo missen ze essentiële context om de website te kunnen begrijpen.

Ik ga dus alle alt teksten op mijn website duidelijk maken. Geen korte omschrijving maar een volledige omschrijving.

5. Er is geen light/dark mode op de website

Op de website bevindt zich ook geen light of dark mode. Dit kan onhandig zijn voor gebruikers doe bijjvoorbeeld slecht tegen fel licht kunnen of die batterij willen besparen. Ik ga wel nog deze functie toevoegen op mijn website zodat deze nadelen verholpen zijn.

</details>



## Breakdownschets (week 1)

<details>
  <summary>uitwerken na afloop 3<sup>e</sup> werkgroep</summary>

  ### de hele pagina: 
  <img src="readme-images/breakdownpagina.jpg" width="375px" alt="breakdown van de hele pagina">
    <img src="readme-images/breakdownpagina2.jpg" width="375px" alt="breakdown van de hele pagina 2">


  ### dynamisch deel (bijv menu): 
  <img src="readme-images/dynamischbeeld1.png" width="375px" alt="breakdown van een dynamisch deel">

  ### wellicht nog een dynamisch deel (bijv filter): 
  <img src="readme-images/dynamischbeeld2.png" width="375px" alt="breakdown van nog een dynamisch deel">

</details>





## Voortgang 1 (week 2)

<details>
  <summary>uitwerken voor 1<sup>e</sup> voortgang</summary>

  ### Stand van zaken
Over het algemeen ziet mijn code er technisch goed uit: de structuur is overzichtelijk, de HTML is nog niet helemaal goed semantisch opgebouwd maar ik heb de CSS al wel goed toegepast met wat ik tot nu toe heb.
Wat ik kan verbeteren, is het verminderen van het aantal classes en meer gebruikmaken van bijvoorbeeld :nth-of-type().
Dit zorgt niet alleen voor betere code, maar draagt ook bij aan de toegankelijkheid en onderhoudbaarheid van de website.

  ### Agenda voor meeting
  samen met je groepje opstellen

Student 1: Gaat controleren of de navigatie en headings logisch zijn opgebouwd.
Student 2: Vraagt over het vergelijken van de code met de WCAG-checklist.
Student 3: Bekijkt de responsive werking en media queries.
Student 4: Vraagt feedback aan de docent over structuur.

  ### Verslag van meeting
- Letten op overbodige classes
In de code gebruik ik op sommige plekken meer classes dan nodig is. Dat maakt de CSS minder overzichtelijk en zorgt voor herhaling in de code. Ik wil hier beter op letten door gebruik te maken van de juiste HTML-elementen en CSS-selectoren zoals :nth-of-type() in plaats van steeds nieuwe classnamen aan te maken. Dit houdt mijn code schoner, beter onderhoudbaar en beter leesbaar voor anderen.
- De HTML ziet er goed uit
De HTML-structuur is duidelijk en semantisch opgebouwd. Ik maak gebruik van logische elementen zoals <header>, <main>, <section>, <article> en <footer>. Dit zorgt ervoor dat de website goed te begrijpen is voor zowel zoekmachines als screenreaders. Ook is de volgorde van de content logisch opgebouwd, wat de toegankelijkheid en navigatie verbetert. Wel moet ik er nog voor zorgen dat alles op de juiste regel komt te staan.
- Ik heb een goed begin gemaakt
Mijn website heeft een sterke basis. De lay-out en opbouw zijn al grotendeels uitgewerkt en er wordt consistent gebruikgemaakt van het ontwerp en de stijl. Er zijn nog wel een hoop verbeterpunten, maar de fundering van de website is er al wel.

</details>





## Voortgang 2 (week 3)

<details>
  <summary>uitwerken voor 2<sup>e</sup> voortgang</summary>

  ### Stand van zaken
Het eerste gedeelte van de website begint al goed vorm te krijgen en komt wat meer in de buurt van het eindresultaat dat ik wil halen. De lay-out, typografie en structuur sluiten al mooi aan bij het originele ontwerp. Wel heb ik gemerkt dat ik in plaats van screenshots beter de echte afbeeldingen moet gebruiken die bij het ontwerp horen. Dit omdat de afbeeldingen veel meebewegen in het responsive gedeelte, en ik dit met screenshots niet mogelijk kan maken. Het is dus nu vooral een kwestie van de juiste visuele elementen toepassen en de details verder finetunen om verder te komen in het ontwerp.


  ### Agenda voor meeting
  samen met je groepje opstellen

Student 1: Vraagt hoe de feedback goed wordt verwerkt in het einddocument.
Student 2: Test de site met toetsenbord en screenreader
Student 3: Vraagt naar de relevantie van de lettergrotes


  ### Verslag van meeting
  hier na afloop snel de uitkomsten van de meeting vastleggen

- Eerst alle HTML schrijven
Voordat ik verderga met de styling, moet ik eerst de volledige HTML-structuur van de websites uitschrijven. Op die manier krijg ik een duidelijk overzicht van alle onderdelen en secties, wat het later makkelijker maakt om de CSS goed toe te passen. Door eerst de basis van de content en structuur neer te zetten, voorkom ik dat ik tijdens het stylen nog veel aanpassingen moet doen in de opbouw.
- Meer :nth-of-type gebruiken in plaats van extra classes
Ik ga proberen minder overbodige classes toe te voegen en vaker gebruik te maken van CSS-selectoren zoals :nth-of-type(). Dit maakt de code overzichtelijker, korter en gemakkelijker te onderhouden.
- Tweede pagina HTML alvast schrijven
Ik moet ook alvast beginnen met het uitschrijven van de HTML-structuur voor de tweede pagina. Hierdoor kan ik ervoor zorgen dat de opbouw en stijl consistent blijven tussen beide pagina’s. Ook kan ik op tijd controleren of bepaalde onderdelen hergebruikt kunnen worden, wat uiteindelijk tijd bespaart tijdens het coderen van de CSS.

</details>





## Toegankelijkheidstest 2/2 (week 4)

<details>
  <summary>uitwerken na test in 9<sup>e</sup> werkgroep</summary>

  ### Bevindingen

1. Goede semantische structuur

De website maakt gebruik van een duidelijke en toegankelijke HTML-structuur met elementen zoals <header>, <main>, <section>, <footer> en <ul>. Dit zorgt ervoor dat screenreaders de inhoud beter kunnen interpreteren en de volgorde van de pagina goed kunnen voorlezen. Ook zijn er op de juiste plekken alt-teksten toegevoegd aan afbeeldingen. Deze beschrijven kort wat er op de afbeelding te zien is, zodat bezoekers die gebruikmaken van een screenreader dezelfde informatie krijgen als ziende gebruikers. 

Wel kan dit op sommige punten nog wat verbeterd worden. Sommige alt-teksten zijn wat algemeen, terwijl een iets uitgebreidere omschrijving de toegankelijkheid nog verder zou verbeteren.

2. Navigatie met toetsenbord werkt goed

Alle interactieve elementen, zoals knoppen en links, zijn goed bereikbaar met het toetsenbord via de TAB-toets. De focus is goed zichtbaar, waardoor duidelijk wordt welk element op dat moment geselecteerd is. Dit is belangrijk voor gebruikers die niet met een muis navigeren.

De focusstijl past ook goed binnen de huisstijl van de Pathé-website. Dit is een duidelijke verbetering ten opzichte van de originele Pathé-site, waar de focus minder zichtbaar en gebruiksvriendelijk is. Hierdoor is de navigatie op deze versie beter toegankelijk voor mensen met een visuele of motorische beperking.

3. Kopstructuur is nog niet overal juist

De kopvolgorde is grotendeels logisch opgebouwd, maar nog niet overal volledig correct. Momenteel zijn er secties waarin een <h2> ontbreekt (bijvoorbeeld een <h3> zonder voorafgaande <h2>). Dit is iets dat ik nog ga verbeteren. Dit zodat deze koppen wel voorgelezen gaan worden door screenreaders. Zo blijft de visuele lay-out strak, terwijl de toegankelijkheid voor screenreader-gebruikers verbeterd wordt.

4. Responsief ontwerp werkt goed

De website schaalt goed mee op verschillende schermformaten. Teksten, knoppen en afbeeldingen blijven goed leesbaar en de structuur blijft intact, ongeacht de schermgrootte. Afbeeldingen en tekstblokken passen zich netjes aan de breedte van het scherm aan, zonder dat de leesbaarheid of de verhouding verloren gaat. Dit is belangrijk voor zowel de gebruiksvriendelijkheid als de toegankelijkheid, omdat gebruikers niet horizontaal hoeven te scrollen of te zoomen om de inhoud te kunnen bekijken.

5. Light/Dark mode moet nog worden toegevoegd

Een volgende stap in het verbeteren van de toegankelijkheid is het toevoegen van een light/dark mode. Hiermee kunnen gebruikers zelf kiezen tussen een lichte of donkere weergave, afhankelijk van hun voorkeur. Deze functie draagt niet alleen bij aan betere leesbaarheid, maar helpt ook bij batterijbesparing.

</details>





## Voortgang 3 (week 4)

<details>
  <summary>uitwerken voor 3<sup>e</sup> voortgang</summary>

  ### Stand van zaken
Bij de tweede pagina gaat het ook al erg goed. De HTML-structuur is hier duidelijker en consistenter opgebouwd dan in eerdere versies. Alle elementen zijn beter geordend en er wordt vooral gebruik gemaakt van scrollboxes. Ook heb ik geprobeerd om de HTML meer systematisch en overzichtelijk te maken door onnodige classes te verwijderen en vaker gebruik te maken van selectoren zoals nth-of-type. Wel kwam ik erachter dat door de complexiteit van de website er op veel gedeeltes wel echt classes nodig zijn.


  ### Agenda voor meeting
  samen met je groepje opstellen

Student 1: Vragen over CSS opschonen en overbodige classes verwijderen
Student 2: Hoe light/dark mode verder uitwerken en testen
Student 3: Hoe alles inleverklaar maken

  ### Verslag van meeting
  hier na afloop snel de uitkomsten van de meeting vastleggen

- Beter systematisch te werk gaan
In de laatste fase van het project wil ik nog systematischer te werk gaan. Dat betekent dat ik vooraf beter moet gaan plannen welke onderdelen ik toevoeg, in welke volgorde, en hoe ik de HTML, CSS en JavaScript logisch opbouw.

- Tweede pagina goed afmaken
De tweede pagina heeft al een sterke basis, maar er zijn nog een aantal punten die ik verder wil afwerken. Zo wil ik ervoor zorgen dat de HTML volledig semantisch correct is, dat alle teksten en afbeeldingen goed geschaald worden op verschillende schermformaten, en dat de toegankelijkheid hetzelfde is als de eerste pagina. Daarnaast let ik extra op consistentie tussen beide pagina’s, zodat de websites samen één geheel vormen.

- JavaScript toevoegen
De laatste stap is het toevoegen van JavaScript. Het doel hiervan is om mijn website nog dynamischer te maken.

</details>





## Eindgesprek (week 5)

<details>
  <summary>uitwerken voor eindgesprek</summary>

  ### Je uitkomst - karakteristiek screenshots:
  <img src="readme-images/eindresultaat1.png" width="375px" alt="uitkomst scherm 1">
  <img src="readme-images/eindresultaat2.png" width="375px" alt="uitkomst scherm 2">

  ### Dit ging goed/Heb ik geleerd: 
Tijdens dit project heb ik veel geleerd over het opzetten van een volledige website en het gestructureerd schrijven van code. In het begin lag mijn focus vooral op het vormgeven en het technisch laten werken van de pagina’s, maar hoe verder ik kwam in het project, hoe meer ik door had dat het belangrijk is om altijd systematisch te werk te gaan. Dit om goed het overzicht te houden, zeker toen mijn CSS heel erg lang werd. Ook ben ik erachter gekomen hoe slecht de toegankelijkheid is op de meeste websites en hoe ik dit zelf kan verbteren op de websites die ik zelf ga maken in de toekomst. Zo heb ik bijvoorbeeld gelet op een logische kopvolgorde en beschrijvende alt-teksten bij afbeeldingen, zodat de inhoud voor iedereen begrijpelijk blijft.

Ik heb ontdekt hoe ik CSS efficiënt en overzichtelijk kan schrijven. Door logischer te werken en minder onnodige classes te gebruiken, blijft mijn code beter leesbaar en makkelijker aan te passen. Ik gebruik nu vaker nth-of-type in plaats van extra classes, en ik houd mijn stijl simpel door de meest voorkomende dingen (zoals lettertypes) al in de body toe te voegen. Al deze dingen maakt het eenvoudiger om later nog extra pagina's toe te voegen of de pagina aan te passen

Daarnaast heb ik gewerkt aan de responsiviteit van de site, zodat alle onderdelen goed meeschalen op verschillende schermformaten. Dit was erg ingewikkeld en kosten een hoop tijd, ook omdat ik dit nog nooit heb gedaan, maar ik ben uiteindelijk erg trots op het resultaat. Ook heb ik geleerd hoe ik een dark/light mode kan toevoegen, zodat gebruikers zelf de weergave kunnen aanpassen voor comfort en energieverbruik.

Tot slot heb een Javascript element toegevoegd wat simpel maar functioneel is. De opmaak hiervan was nog vrij ingewikkeld, mede door een knop die niet wilde verplaatsen, maar na een hoop experimenteren en uitproberen is het uiteindelijk goed gelukt.

Door deze aanpak begrijp ik nu beter hoe structuur, stijl en toegankelijkheid samenwerken om een gebruiksvriendelijke, professionele website te vormen. Ik heb geleerd dat goed webdesign niet alleen draait om hoe iets eruitziet, maar vooral om hoe prettig en begrijpelijk het werkt voor iedere gebruiker.

  <img src="readme-images/ginggoedfoto.png" width="375px" alt="geenbummer">

  ### Dit was lastig/Is niet gelukt:
Het is mij helaas niet gelukt om de footer automatisch te laten veranderen naar een header wanneer de website wordt bekeken op laptopformaat. Mijn bedoeling was dat de onderbalk zich bij grotere schermen bovenaan zou positioneren en dan zou veranderen, zodat het ontwerp beter zou aansluiten bij de desktopversie van de site.

Ik heb geprobeerd dit te doen met de CSS media queries en aanpassingen in de positionering, maar omdat de footer vastgeplakt is aan de onderkant van de pagina met position: fixed, en er een hoop andere dingen op de website helemaal gingen veranderen, werkte het niet goed samen met de rest van de layout.

Hoewel het niet is gelukt om dit onderdeel volledig te laten werken, heb ik hier wel veel van geleerd. Ik ga de volgende keer dit soort dingen eerder al maken, zodat er nog veel speling mogelijk is op de pagina. Omdat ik dit nu had uitgesteld tot het laatste moment werd het te ingewikkeld.

  <img src="readme-images/gingnietgoedfoto.png" width="375px" alt="bummer">

</details>





## Bronnenlijst

<details open>
  <summary>continu bijhouden terwijl je werkt</summary>

  Nb. Wees specifiek ('css-tricks' als bron is bijv. niet specifiek genoeg). 
  Nb. ChatGpT en andere AI horen er ook bij.
  Nb. Vermeld de bronnen ook in je code.

  1. CSS Tricks: A Complete Guide to Flexbox
  2. MDN Web Docs: border-radius
  3. MDN Web Docs: Using Media Queries
  4. DN Web Docs: ::before
  5. CSS Tricks: Scrolling and Overflow
  6. MDN Web Docs: prefers-color-scheme – uitleg over hoe je light/dark mode kunt instellen met media queries.
  7. CSS Tricks: Position Sticky and Fixed – vergelijking tussen position: sticky, absolute en fixed in verschillende situaties.
  8. ChatGPT: Waarom gebruik je flex: 0 0 auto in een horizontale scroll-lijst?
  9. ChatGPT: Hoe positioneer ik een element in het midden van de pagina met absolute positioning?
  10. ChatGPT: Wat is het verschil tussen position: relative en absolute en wanneer gebruik ik z-index?
  11. ChatGPT: Hoe kan ik de grootte van afbeeldingen en tekst responsive maken?
  12. ChatGPT: Leg uit hoe box-shadow werkt en welke waardes ik kan aanpassen voor diepte-effect?
  13. ChatGPT: Hoe kan ik een subtiel schaduw-effect geven zonder dat het te opvallend is?
  14. ChatGPT: Hoe maak ik een horizontale scrollbare lijst met CSS?
  15. ChatGPT: Hoe maak ik een gradient overlay over een afbeelding?
  16. ChatGPT: Hoe kan ik een element laten verschijnen als je naar beneden scrollt?
  17. ChatGPT: Hoe maak ik een fixed element dat boven andere content blijft staan?
  18. ChatGPT: Hoe voeg ik een dark/light mode toe met CSS variabelen?
  19. ChatGPT: Hoe werkt :focus?

</details>