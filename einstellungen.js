/* Physik-Lernkartei – Einstellungen
   Diese Datei darfst du auf GitHub direkt bearbeiten (Stift-Symbol).
   Nur den Text zwischen den Anführungszeichen bzw. die Zahlen ändern,
   Anführungszeichen und Kommas stehen lassen. */
window.EINSTELLUNGEN = {
  // Titel oben in der App
  titel: "Physik-Lernkartei",
  klasse: "2CD",

  // So nennt die App dich gegenüber den Kindern, z. B. "Frau Muster"
  lehrkraft: "Herr Prokopp",

  // Welche Kapitel die Kinder schon sehen. Buchstaben mit Komma trennen.
  // A Was ist Physik? · B Teilgebiete · C Universum und Sonnensystem · D Zeitstrahl · E Teilchenmodell · F Atome
  // Leer lassen ("") = alle Kapitel.
  freigeschaltet: "E,F",

  // Klassenziel: so viele Sterne soll die ganze Klasse gemeinsam sammeln (0 = kein Klassenziel)
  klassenziel: 400,
  // Was es gibt, wenn das Ziel erreicht ist
  klassenzielBelohnung: "",

  // Vorausgefüllter Link deines Microsoft Formulars für die Ergebnisse
  // (in Forms als Antwort XXX eintragen → „Vorausgefüllten Link abrufen“ → Link hier einfügen)
  formularLink: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=xVwlTJdKdkGD7A296794wIEkfwOtk55NrW3QY9sQpGNUMjEwNUxCNFFSNzRMRlpSSkM5UERXVERCQy4u&r242d6c18b03d4111bf962216ab99cc15=XXX",

  // Vorausgefüllter Link des zweiten Formulars für Karten-Vorschläge der Kinder
  // (leer lassen = Kinder können eigene Karten schreiben, aber nicht vorschlagen)
  vorschlagLink: "",

  // So viele neue Karten bekommt ein Kind höchstens pro Tag
  neueProTag: 10,

  // So viele Karten hat eine Lernrunde höchstens
  kartenProRunde: 15,

  // Auswahl-Hilfe bei leichten Karten (Eule): true = ja, false = nein
  hilfeEule: true,

  // Eule, Löwe, Fuchs auf den Karten zeigen: true = ja, false = nein
  niveauSymbole: true
};
