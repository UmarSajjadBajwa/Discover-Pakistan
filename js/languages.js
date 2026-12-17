function showLanguageFact() {
  let facts = [
    "Urdu is the national language of Pakistan.",
    "Punjabi is widely spoken in Punjab.",
    "Sindhi has a long literary history.",
    "Pashto is spoken in Pakistan and Afghanistan."
  ];
  let number = Math.floor(Math.random() * facts.length);
  document.getElementById("languageFact").textContent = facts[number];
}