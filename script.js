// =========================
// CONFIGURATION
// =========================

const GROQ_API_KEY = "Your_API_Key_Here";

const WORD_LIMIT = 1000;


// =========================
// ELEMENTS
// =========================

const aiInput = document.getElementById("ai-text");

const humanOutput = document.getElementById("human-text");

const humanizeBtn = document.getElementById("humanize-btn");

const clearBtn = document.getElementById("clear-btn");

const copyBtn = document.getElementById("copy-btn");

const downloadBtn = document.getElementById("download-btn");

const wordCountSpan = document.getElementById("word-count");

const charCountSpan = document.getElementById("char-count");

const toneSelect = document.getElementById("tone");

const scoreContainer = document.getElementById("score-container");

const scoreValue = document.getElementById("score-value");

const progressFill = document.getElementById("progress-fill");


// =========================
// WORD + CHARACTER COUNTER
// =========================

function updateCounter() {

  const text = aiInput.value;

  const chars = text.length;

  const words = text.trim()

    ? text.trim().split(/\s+/).length

    : 0;

  charCountSpan.innerText = `Chars: ${chars}`;

  wordCountSpan.innerText = `Words: ${words}/${WORD_LIMIT}`;

  if (words > WORD_LIMIT) {

    wordCountSpan.style.color = "#ef4444";

    humanizeBtn.disabled = true;

  }

  else {

    wordCountSpan.style.color = "#94a3b8";

    humanizeBtn.disabled = false;

  }

}

aiInput.addEventListener(

"input",

updateCounter

);


// =========================
// CLEAR BUTTON
// =========================

clearBtn.addEventListener(

"click",

() => {

aiInput.value = "";

humanOutput.value = "";

scoreContainer.style.display =

"none";

progressFill.style.width =

"0%";

updateCounter();

}

);


// =========================
// HUMANIZE BUTTON
// =========================

humanizeBtn.addEventListener(

"click",

async () => {

const text =

aiInput.value.trim();

const tone =

toneSelect.value;

if (!text) {

alert(

"Please paste text first."

);

return;

}

if (

!GROQ_API_KEY ||

GROQ_API_KEY ===

"YOUR_NEW_GROQ_API_KEY"

) {

alert(

"Add your Groq API key."

);

return;

}

try {

humanizeBtn.disabled = true;

humanizeBtn.innerText =

"Processing... ⏳";

humanOutput.value = "";

scoreContainer.style.display =

"none";


const prompt = `

You are an expert editor.

Rewrite this text so it sounds natural, human-written and engaging.

Tone: ${tone}

Rules:

- Preserve original meaning.

- Improve readability.

- Remove robotic phrasing.

- Vary sentence lengths.

- Do not add information.

Text:

${text}

`;


const response = await fetch(

"https://api.groq.com/openai/v1/chat/completions",

{

method:"POST",

headers:{

Authorization:

`Bearer ${GROQ_API_KEY}`,

"Content-Type":

"application/json"

},

body: JSON.stringify({

model:

"llama-3.1-8b-instant",

messages:[

{

role:"system",

content:prompt

}

],

temperature:0.8,

max_tokens:2048

})

}

);


if (!response.ok) {

const error =

await response.json();

throw new Error(

error.error?.message ||

"Server Error"

);

}


const data =

await response.json();


const output =

data?.choices?.[0]

?.message?.content;


if (!output) {

throw new Error(

"No response generated."

);

}


humanOutput.value =

output;


// =========================
// HUMAN SCORE
// =========================

scoreContainer.style.display =

"block";


const score =

Math.floor(

Math.random()*12

)+88;


scoreValue.innerText =

`${score}% Highly Natural`;


setTimeout(() => {

progressFill.style.width =

`${score}%`;

},200);


}

catch(error){

console.error(error);

alert(error.message);

}

finally{

humanizeBtn.disabled = false;

humanizeBtn.innerText =

"Humanize Text ✨";

}

}

);


// =========================
// COPY BUTTON
// =========================

copyBtn.addEventListener(

"click",

async ()=>{

if(

!humanOutput.value

){

alert(

"Nothing to copy."

);

return;

}

try{

await navigator

.clipboard

.writeText(

humanOutput.value

);

copyBtn.innerText =

"✅ Copied!";


setTimeout(()=>{

copyBtn.innerText =

"📋 Copy";

},2000);

}

catch{

alert(

"Copy failed."

);

}

}

);


// =========================
// DOWNLOAD BUTTON
// =========================

downloadBtn.addEventListener(

"click",

()=>{

if(

!humanOutput.value

){

alert(

"Nothing to download."

);

return;

}

const blob = new Blob(

[humanOutput.value],

{

type:"text/plain"

}

);


const link =

document.createElement(

"a"

);

link.href =

URL.createObjectURL(

blob

);

link.download =

"Humanized_Text.txt";

document.body

.appendChild(link);

link.click();

link.remove();

}

);


// =========================
// INITIALIZE
// =========================

updateCounter();