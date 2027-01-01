// Runs before whatsapp-quote.js reads the message and field labels.
(() => {
  const messages = new Map([
    ["Zobacz realizacje", ["View our work","Ver trabajos"]],
    ["Zapytaj o wycenę", ["Get a quote","Pide una cotización"]],
    ["Uzupełnij wybrane pola, jeśli chcesz. Wszystkie są opcjonalne.", ["Fill in any fields you like. All are optional.","Completa los campos que quieras. Todos son opcionales."]],
    ["Marka", ["Make","Marca"]],
    ["Model", ["Model","Modelo"]],
    ["Rocznik", ["Year","Año"]],
    ["Szyby do przyciemnienia / pozostałe szczegóły", ["Windows to tint / other details","Vidrios a polarizar / otros detalles"]],
    ["Folia aktualnie na szybach", ["Are the windows already tinted with film?","¿Ya tienen película los vidrios?"]],
    ["Wybierz (opcjonalnie)", ["Select (optional)","Elige una opción (opcional)"]],
    ["Tak", ["Yes","Sí"]],
    ["Nie", ["No","No"]],
    ["Nie wiem", ["Not sure","No sé"]],
    ["Kolor", ["Colour","Color"]],
    ["Wykończenie", ["Finish","Acabado"]],
    ["Mat", ["Matte","Mate"]],
    ["Satyna", ["Satin","Satinado"]],
    ["Połysk", ["Gloss","Brillante"]],
    ["Inne", ["Other","Otro"]],
    ["Zakres oklejania / pozostałe szczegóły", ["Areas to wrap / other details","Zonas a cubrir / otros detalles"]],
    ["Elementy do zabezpieczenia / pozostałe szczegóły", ["Parts to protect / other details","Piezas a proteger / otros detalles"]],
    ["Elementy do oklejenia / pozostałe szczegóły", ["Parts to wrap / other details","Piezas a cubrir / otros detalles"]],
    ["np. wszystkie tylne", ["e.g. all rear windows","Ej. todos los traseros"]],
    ["np. czarny", ["e.g. black","Ej. negro"]],
    ["np. całe auto, dach", ["e.g. full car, roof","Ej. todo el auto, techo"]],
    ["np. przód, maska, całe auto", ["e.g. front, bonnet, full car","Ej. frente, capó, todo el auto"]],
    ["np. listwy wokół szyb", ["e.g. window trim","Ej. molduras de las ventanas"]],
    ["W WhatsApp możesz jeszcze zmienić wiadomość i dołączyć zdjęcia.", ["You can edit your message and attach photos in WhatsApp.","En WhatsApp puedes editar el mensaje y adjuntar fotos."]],
    ["Bezpłatna wycena na WhatsApp", ["Free quote on WhatsApp","Cotiza gratis por WhatsApp"]],
    ["Polityka prywatności", ["Privacy policy (in Polish)","Política de privacidad (en polaco)"]],
    ["Ustawienia statystyk", ["Analytics settings","Preferencias de estadísticas"]],
    ["Czy zgadzasz się na statystyki odwiedzin i kliknięć w Google Analytics?", ["May we use Google Analytics to measure visits and clicks?","¿Aceptas que usemos Google Analytics para medir visitas y clics?"]],
    ["Odrzucam", ["Decline","Rechazar"]],
    ["Akceptuję", ["Accept","Aceptar"]],
    ["STEGER – strona główna", ["STEGER – home","STEGER – inicio"]],
    ["Pozostałe usługi", ["Other services","Otros servicios"]],
    ["Przyciemnianie szyb", ["Window tinting","Polarizado de vidrios"]],
    ["Przyciemniamy szyby samochodowe w Jarocinie. Dobieramy folię do wyglądu auta i tego, ile prywatności chcesz uzyskać z tyłu kabiny.", ["We tint car windows in Jarocin. We’ll help you choose a film that suits your car and gives your rear passengers the privacy you want.","Polarizamos vidrios en Jarocin. Te ayudamos a elegir una película que combine con tu auto y te dé la privacidad que buscas en los asientos traseros."]],
    ["Które szyby chcesz przyciemnić?", ["Which windows would you like tinted?","¿Qué vidrios quieres polarizar?"]],
    ["W hatchbacku, kombi i SUV-ie za tylnymi drzwiami mogą być dodatkowe małe szyby. Zdjęcie boku samochodu pomoże nam policzyć wszystkie elementy i wycenić komplet razem z tylną szybą.", ["Hatchbacks, estates and SUVs may have small windows behind the rear doors. Send us a side view so we can count them all and include the rear window in your quote.","Los autos compactos, familiares y SUV pueden tener pequeños vidrios detrás de las puertas traseras. Envíanos una foto de lado para contarlos todos e incluir el vidrio trasero en la cotización."]],
    ["Co wpływa na koszt przyciemniania?", ["What affects the price?","¿De qué depende el precio?"]],
    ["Znaczenie mają liczba i kształt szyb, rodzaj folii oraz ewentualne usunięcie starej warstwy. Jeśli folia się odkleja lub ma pęcherze, dołącz zbliżenie.", ["It depends on the number and shape of the windows, the film and whether we need to remove old tint. If it’s peeling or bubbling, send a close-up.","Depende de la cantidad y la forma de los vidrios, del tipo de película y de si hay que quitar la anterior. Si se está despegando o tiene burbujas, envíanos una foto de cerca."]],
    ["Jak wybrać stopień przyciemnienia?", ["How dark should I go?","¿Cómo elijo el nivel de polarizado?"]],
    ["Napisz, czy zależy Ci głównie na prywatności, ograniczeniu słońca czy dopasowaniu do fabrycznie przyciemnionego szkła. Możesz wysłać przykład z naszej galerii.", ["Tell us whether you want more privacy, less sunlight or a match for the factory tint. You can send an example from our gallery.","Cuéntanos si buscas más privacidad, menos sol o un tono similar al de los vidrios de fábrica. Puedes enviarnos un ejemplo de nuestra galería."]],
    ["Zmiana koloru auta folią", ["Colour change wraps","Cambio de color con vinilo"]],
    ["Oklejamy samochody w Jarocinie. Możesz zmienić kolor całego nadwozia albo wyróżnić wybrane elementy, na przykład dach i lusterka.", ["We wrap cars in Jarocin. Change the colour of the entire car or highlight parts such as the roof and mirrors.","Aplicamos vinilo en Jarocin. Puedes cambiar el color de todo el auto o destacar partes como el techo y los espejos."]],
    ["Mat, satyna czy połysk?", ["Matte, satin or gloss?","¿Mate, satinado o brillante?"]],
    ["Mat rozprasza odbicia, satyna daje delikatny połysk, a błyszcząca folia mocniej odbija otoczenie. Jeśli masz na oku konkretny odcień, prześlij zdjęcie inspiracji.", ["Matte diffuses reflections, satin has a soft sheen and gloss reflects more of the surroundings. Send a reference photo if you have a shade in mind.","El mate suaviza los reflejos, el satinado da un brillo sutil y el brillante refleja más el entorno. Si tienes un tono en mente, envíanos una foto de referencia."]],
    ["Co wpływa na cenę oklejania auta?", ["What affects the price of a wrap?","¿De qué depende el precio del vinilo?"]],
    ["Liczy się wielkość nadwozia, kształt zderzaków i przetłoczeń, wybrana folia oraz zakres prac. Daj znać, czy chcesz okleić tylko zewnętrzne powierzchnie, czy także wnęki drzwi.", ["The size and contours of the car, bumper shapes, film and coverage all matter. Tell us if you want the door jambs wrapped as well as the exterior.","Influyen el tamaño y las curvas de la carrocería, la forma de los parachoques, el vinilo y la superficie que quieras cubrir. Dinos si quieres incluir los marcos interiores de las puertas."]],
    ["Jakie zdjęcia wysłać?", ["Which photos should I send?","¿Qué fotos envío?"]],
    ["Pokaż auto z przodu, z boku i z tyłu. Dołącz zdjęcia miejsc, w których odchodzi lakier albo znajduje się stara folia. Ułatwi nam to ocenę przygotowania powierzchni.", ["Show us the front, side and rear. Include any peeling paint or old vinyl so we can assess the preparation needed.","Envíanos fotos de frente, de lado y desde atrás. Incluye las zonas con pintura desprendida o vinilo viejo para que podamos evaluar la preparación necesaria."]],
    ["Ochrona lakieru folią PPF", ["Paint protection film (PPF)","Protección de pintura con PPF"]],
    ["W Jarocinie zabezpieczamy lakier przezroczystą folią PPF. Możemy okleić wybrane elementy, przód samochodu lub całe nadwozie.", ["We apply clear paint protection film in Jarocin. Choose individual parts, the front end or the entire car.","Aplicamos película transparente PPF en Jarocin. Puedes proteger piezas específicas, la parte delantera o todo el auto."]],
    ["Które elementy zabezpieczyć?", ["Which parts should I protect?","¿Qué partes conviene proteger?"]],
    ["Jeśli często jeździsz w trasie, warto zacząć od zderzaka, maski i lusterek. Przy codziennym załadunku bagażnika przydaje się ochrona górnej krawędzi tylnego zderzaka.", ["For frequent motorway trips, start with the bumper, bonnet and mirrors. If you load the boot daily, consider protecting the top edge of the rear bumper.","Si viajas mucho por carretera, empieza por el parachoques, el capó y los espejos. Si usas el maletero a diario, conviene proteger el borde superior del parachoques trasero."]],
    ["Ile kosztuje folia PPF na auto?", ["How much does PPF cost?","¿Cuánto cuesta el PPF?"]],
    ["Wycena zależy od modelu, zakresu ochrony i stanu lakieru. Możesz poprosić o porównanie dwóch wariantów, na przykład samego przodu i całego samochodu.", ["The price depends on the model, coverage and paint condition. Ask us to compare options such as the front end and the entire car.","El precio depende del modelo, la superficie a cubrir y el estado de la pintura. Podemos comparar dos opciones, por ejemplo, la parte delantera y el auto completo."]],
    ["Czym PPF różni się od folii do zmiany koloru?", ["How does PPF differ from a colour wrap?","¿En qué se diferencia del vinilo de color?"]],
    ["PPF służy przede wszystkim do ochrony lakieru przed drobnymi uszkodzeniami. Jeśli chcesz zmienić wygląd auta, napisz, czy interesuje Cię inny kolor, mat czy zachowanie obecnego połysku.", ["PPF primarily protects paint from minor damage. Tell us if you want a different colour, a matte finish or to keep the current gloss.","El PPF protege la pintura de daños menores. Cuéntanos si buscas otro color, un acabado mate o conservar el brillo actual."]],
    ["Dechroming samochodu", ["Chrome delete","Vinilo sobre cromados"]],
    ["Oklejamy chromowane detale w Jarocinie. Czarne listwy, obramowania i akcenty pozwalają zmienić wygląd auta bez zmiany koloru całej karoserii.", ["We wrap chrome trim in Jarocin. Black trim and accents can change the look of your car without changing the entire body colour.","Cubrimos detalles cromados con vinilo en Jarocin. Las molduras y los detalles negros cambian el aspecto de tu auto sin cambiar el color de toda la carrocería."]],
    ["Co można okleić?", ["What can be wrapped?","¿Qué piezas se pueden cubrir?"]],
    ["Najczęściej chodzi o listwy wokół szyb, obramowanie grilla i detale nadwozia. Przy elementach o złożonym kształcie najpierw oceniamy na zdjęciu możliwość oklejenia.", ["Common choices are window trim, grille surrounds and body accents. For complex shapes, we’ll check a photo first to see if wrapping is possible.","Solemos cubrir molduras de las ventanas, bordes de la parrilla y detalles de la carrocería. Si la forma es compleja, primero revisamos una foto para confirmar si se puede cubrir."]],
    ["Połysk czy mat?", ["Gloss or matte?","¿Brillante o mate?"]],
    ["Porównaj wykończenie słupków, lusterek i innych czarnych elementów samochodu. Prześlij zdjęcie w świetle dziennym, jeśli zależy Ci na dopasowaniu folii do tych detali.", ["Compare the pillars, mirrors and other black parts. Send a daylight photo if you want us to match their finish.","Compara los pilares, los espejos y otras piezas negras. Envíanos una foto con luz natural para que podamos igualar el acabado."]],
    ["Jak uzyskać wycenę?", ["How do I get a quote?","¿Cómo pido una cotización?"]],
    ["Zaznacz na zdjęciu elementy do oklejenia i napisz, czy chodzi o obie strony auta. Cena zależy od liczby detali i stopnia skomplikowania ich kształtu.", ["Mark the parts on a photo and tell us whether you want both sides wrapped. The price depends on how many parts there are and how complex their shapes are.","Marca las piezas en una foto y dinos si quieres cubrir ambos lados del auto. El precio depende de la cantidad de piezas y de la complejidad de sus formas."]],
    ["Przyciemnianie szyb samochodowych", ["Window tinting","Polarizado de vidrios"]],
  ]);
  let lang = 'pl';
  try { lang = localStorage.getItem('steger-language') || 'pl'; } catch {}
  if (!['pl', 'en', 'es'].includes(lang)) lang = 'pl';
  const selector = document.createElement('select');
  selector.setAttribute('aria-label', {pl:'Język', en:'Language', es:'Idioma'}[lang]);
  selector.style.cssText = 'background:#191919;color:white;padding:8px;border:1px solid #666;border-radius:4px';
  for (const code of ['pl', 'en', 'es']) selector.add(new Option(code.toUpperCase(), code));
  selector.value = lang;
  document.querySelector('header').append(selector);
  selector.onchange = () => {
    try { localStorage.setItem('steger-language', selector.value); } catch { return; }
    location.reload();
  };
  if (lang === 'pl') return;
  document.documentElement.lang = lang;
  const translate = key => messages.get(key)?.[lang === 'en' ? 0 : 1] ?? key;
  for (const element of document.querySelectorAll('header, main, footer, #stats-panel')) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const key = node.data.trim();
      if (messages.has(key)) node.data = node.data.replace(key, translate(key));
    }
  }
  for (const attr of ['aria-label', 'data-quote-label', 'placeholder']) {
    for (const el of document.querySelectorAll('[' + attr + ']')) {
      const key = el.getAttribute(attr);
      el.setAttribute(attr, translate(key).replace(/^np\. /, lang === 'es' ? 'Ej. ' : 'e.g. '));
    }
  }
  const service = document.querySelector('h1').textContent;
  document.title = service + ' – Jarocin | STEGER';
  const link = document.querySelector('[data-quote-link]');
  const url = new URL(link.href);
  url.searchParams.set('text', lang === 'es'
    ? '¡Hola! Me gustaría pedir una cotización para este servicio: ' + service
    : 'Hello! Could I get a quote for this service: ' + service);
  link.href = url.href;
  const note = document.createElement('p');
  note.className = 'quote-note';
  note.textContent = lang === 'es' ? 'Puedes escribirnos en tu idioma.' : 'Feel free to write to us in your own language.';
  link.after(note);
})();
