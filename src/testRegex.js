const content = "The moon is a silver coin.";
const metaphorRegex = /\b(is|was|were|are) (a|an|the) \b/gi;
let match;
while ((match = metaphorRegex.exec(content)) !== null) {
    console.log('Match found:', match[0]);
}

const alliterationContent = "The big bright blue ball";
const wordRegex = /\b[a-z]+\b/gi;
const wordMatches = [...alliterationContent.matchAll(wordRegex)];
console.log('Words:', wordMatches.map(m => m[0]));

for (let i = 0; i < wordMatches.length - 2; i++) {
    const w1 = wordMatches[i];
    const w2 = wordMatches[i + 1];
    const w3 = wordMatches[i + 2];

    const c1 = w1[0][0].toLowerCase();
    const c2 = w2[0][0].toLowerCase();
    const c3 = w3[0][0].toLowerCase();

    if (c1 === c2 && c2 === c3) {
        console.log('Alliteration found:', w1[0], w2[0], w3[0]);
    }
}
